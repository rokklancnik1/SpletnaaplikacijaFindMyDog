// Algoritem ujemanja: odgovore iz kviza pretvori v pravila in oceni vsako pasmo.
import { pasme } from "../data/pasme";
import { vprasanja } from "../data/vprasanja";

const KLJUC = "findmydog-odgovori";

// mode: "min" = vrednost vsaj cilj, "max" = največ cilj, "blizu" = čim bližje cilju
function zgradiPravila(o) {
  const p = [];
  const dodaj = (lastnost, nacin, cilj, utez, dobro, slabo) => p.push({ lastnost, nacin, cilj, utez, dobro, slabo });

  if (o.dom === "stanovanje") {
    dodaj("stanovanje", "min", 4, 3, "Odlično se znajde v stanovanju", "Za stanovanje ni najbolj primeren");
    dodaj("velikost", "max", 3, 1.5, "Prave velikosti za manjši prostor", "Precej velik za stanovanje");
  } else if (o.dom === "vrt") {
    dodaj("stanovanje", "min", 2, 0.8, "Vrt mu bo povsem zadoščal", "Potreboval bi več prostora");
  } else {
    dodaj("energija", "min", 2, 0.6, "Velik prostor bo s pridom izkoristil", "Ves ta prostor mu ne pomeni veliko");
  }

  const ciljEnergija = { 1: 1.5, 2: 2.7, 3: 4, 4: 5 }[o.aktivnost];
  dodaj("energija", "blizu", ciljEnergija, 3, "Njegova energija se ujema s tvojo",
    o.aktivnost <= 2 ? "Ima več energije, kot mu jo lahko nudiš" : "Morda premalo energičen za tvoje dogodivščine");

  if (o.izkusnje === "prvi") dodaj("zacetniki", "min", 4, 3, "Odličen za začetnike", "Zahteven za prvega psa");
  if (o.izkusnje === "nekaj") dodaj("zacetniki", "min", 3, 1.5, "Vzgoja bo šla gladko", "Potrebuje izkušeno roko");
  if (o.izkusnje === "izkusen") dodaj("ucljivost", "min", 3, 0.5, "Bo užival v tvojem šolanju", "Trmast, tudi za izkušene");

  if (o.otroci === "majhni") dodaj("otroci", "min", 5, 3, "Potrpežljiv in nežen z malčki", "Z majhnimi otroki potrebna previdnost");
  if (o.otroci === "starejsi") dodaj("otroci", "min", 3, 1.5, "Dober s starejšimi otroki", "Ni najbolj navdušen nad otroki");

  if (o.zivali === "pes" || o.zivali === "druge") dodaj("zivali", "min", 4, 2.5, "Se dobro razume z drugimi živalmi", "Z drugimi živalmi je lahko težaven");
  if (o.zivali === "morda") dodaj("zivali", "min", 3, 1, "Odprt za nove živalske prijatelje", "Raje je edini ljubljenček");

  if (o.samota === "srednje") dodaj("samota", "min", 2, 1.5, "Nekaj ur samote zmore", "Težko prenaša samoto");
  if (o.samota === "dolgo") dodaj("samota", "min", 3, 3, "Dobro prenaša daljšo samoto", "Dolgi dnevi sam doma mu ne bodo všeč");

  if (o.velikost === "majhen") dodaj("velikost", "max", 2, 3, "Ravno prav majhen", "Večji, kot si želiš");
  if (o.velikost === "srednji") dodaj("velikost", "blizu", 3, 3, "Srednje velik, kot želiš", "Ni srednje velikosti");
  if (o.velikost === "velik") dodaj("velikost", "min", 4, 3, "Velik in mogočen, kot želiš", "Manjši, kot si želiš");

  if (o.dlaka === "alergija") dodaj("izpadanje", "max", 1, 5, "Skoraj ne pušča dlake, primeren za alergike", "Pušča dlako, ni za alergike");
  if (o.dlaka === "manj") dodaj("izpadanje", "max", 2, 2.5, "Malo dlake po stanovanju", "Precej dlake po stanovanju");

  if (o.nega === "malo") dodaj("nega", "max", 2, 2, "Nega je hitra in preprosta", "Zahteva redno in temeljito nego");
  if (o.nega === "zmerno") dodaj("nega", "max", 3, 1, "Nega v razumnih mejah", "Nega bo zahtevala več časa");

  if (o.lajanje === "tiho") dodaj("lajanje", "max", 2, 2.5, "Tih in miren", "Rad glasno laja");
  if (o.lajanje === "malo") dodaj("lajanje", "max", 3, 1, "Ne laja pretirano", "Rad glasno laja");

  if (o.namen === "crkljanje") dodaj("ljubkovalnost", "min", 5, 2, "Pravi crkljač", "Bolj samostojen kot crkljiv");
  if (o.namen === "druzina") {
    dodaj("otroci", "min", 5, 2, "Rojen družinski pes", "Ni tipičen družinski pes");
    dodaj("ljubkovalnost", "min", 4, 1, "Zelo navezan na svoje ljudi", "Precej neodvisen");
  }
  if (o.namen === "sport") {
    dodaj("energija", "min", 4, 2, "Neutruden športni partner", "Ni ustvarjen za šport");
    dodaj("ucljivost", "min", 4, 2, "Hitro se uči novih veščin", "Šolanje bo izziv");
  }
  if (o.namen === "cuvaj") dodaj("cuvaj", "min", 4, 3, "Odličen čuvaj doma", "Prej bo vsiljivca polizal kot prestrašil");

  return p;
}

function oceniPasmo(pasma, pravila) {
  let kazen = 0;
  let najvec = 0;
  const podrobno = pravila.map((pr) => {
    const v = pasma.lastnosti[pr.lastnost];
    let d;
    if (pr.nacin === "min") d = Math.max(0, pr.cilj - v);
    else if (pr.nacin === "max") d = Math.max(0, v - pr.cilj);
    else d = Math.abs(v - pr.cilj);
    kazen += pr.utez * d ** 1.25;
    najvec += pr.utez * 4 ** 1.25;
    return { ...pr, d };
  });
  const surovo = najvec ? 1 - kazen / najvec : 1;
  const odstotek = Math.max(1, Math.min(99, Math.round(100 * surovo ** 2.2)));
  const brezPodvojenih = (seznam, kljuc) => seznam.filter((x, i) => seznam.findIndex((y) => y[kljuc] === x[kljuc]) === i);
  const prednosti = brezPodvojenih(podrobno.filter((x) => x.d < 0.5).sort((a, b) => b.utez - a.utez), "dobro").slice(0, 4);
  const opozorila = brezPodvojenih(podrobno.filter((x) => x.d >= 1).sort((a, b) => b.utez * b.d - a.utez * a.d), "slabo").slice(0, 3);
  return { pasma, odstotek, prednosti: prednosti.map((x) => x.dobro), opozorila: opozorila.map((x) => x.slabo) };
}

export function razvrstiPasme(odgovori) {
  const pravila = zgradiPravila(odgovori);
  return pasme.map((p) => oceniPasmo(p, pravila)).sort((a, b) => b.odstotek - a.odstotek);
}

export function shraniOdgovore(odgovori) {
  localStorage.setItem(KLJUC, JSON.stringify(odgovori));
}

export function preberiOdgovore() {
  try {
    const o = JSON.parse(localStorage.getItem(KLJUC));
    return o && Object.keys(o).length === vprasanja.length ? o : null;
  } catch {
    return null;
  }
}

export function velikostPasme(pasma) {
  const v = pasma.lastnosti.velikost;
  if (v <= 2) return "majhen";
  if (v === 3) return "srednji";
  return "velik";
}
