# FindMyDog – dokumentacija

Ta dokument opisuje, kako je aplikacija zgrajena. Kratek opis in navodila za zagon so v [README.md](../README.md).

## Vsebina

1. [Namen aplikacije](#1-namen-aplikacije)
2. [Tehnologije](#2-tehnologije)
3. [Arhitektura in struktura projekta](#3-arhitektura-in-struktura-projekta)
4. [Baza podatkov](#4-baza-podatkov)
5. [REST API](#5-rest-api)
6. [Prijava in varnost](#6-prijava-in-varnost)
7. [Usmerjanje (React Router)](#7-usmerjanje-react-router)
8. [Komponente in stanje](#8-komponente-in-stanje)
9. [Algoritem ujemanja](#9-algoritem-ujemanja)
10. [Obrazci in preverjanje vnosov](#10-obrazci-in-preverjanje-vnosov)
11. [Oblikovanje in odzivnost](#11-oblikovanje-in-odzivnost)
12. [Dostopnost](#12-dostopnost)
13. [Testiranje](#13-testiranje)
14. [Omejitve in nadaljnje delo](#14-omejitve-in-nadaljnje-delo)
15. [Posnetki zaslona](#15-posnetki-zaslona)

---

## 1. Namen aplikacije

Pri izbiri psa se ljudje pogosto odločajo po videzu, ne pa po tem, ali pasma ustreza njihovemu
načinu življenja. FindMyDog uporabniku zastavi 11 vprašanj (bivanje, aktivnost, izkušnje, otroci,
druge živali, čas brez nadzora, velikost, alergije, nega, lajanje, namen) in na podlagi odgovorov
razvrsti pasme po ujemanju. Pri vsaki pasmi izpiše, kaj se ujema in na kaj mora biti uporabnik pozoren.

Poleg kviza aplikacija vsebuje seznam vseh pasem z iskanjem in filtri, stran s podrobnostmi
pasme, dodajanje, urejanje in brisanje pasem, registracijo in prijavo ter zgodovino rešenih kvizov
za prijavljene uporabnike. Vsi podatki so shranjeni v bazi.

## 2. Tehnologije

| Tehnologija | Uporaba |
| --- | --- |
| React 19 | uporabniški vmesnik, komponente, stanje (`useState`, `useEffect`, `useMemo`, `useContext`) |
| Vite | razvojni strežnik, preusmeritev `/api` na Express, izdelava produkcijske različice |
| React Router | usmerjanje med stranmi (deklarativni način: `BrowserRouter`, `Routes`, `Route`) |
| Node.js + Express 5 | strežnik z REST API-jem (mapa `server/`) |
| SQLite (`node:sqlite`) | baza podatkov, vgrajena v Node.js, shranjena v datoteki `baza/findmydog.db` |
| `node:crypto` | zgoščevanje gesel (scrypt) in naključni žetoni za prijavo |
| concurrently | `npm run dev` hkrati zažene strežnik in Vite |
| CSS | en globalni slog (`src/index.css`) s CSS spremenljivkami |
| Oxlint | preverjanje kode (`npm run lint`) |
| Dog CEO API | vir seznama pasem in fotografij (povezave so shranjene v bazi) |

## 3. Arhitektura in struktura projekta

```
 brskalnik (React)          Vite (5173)                Express (3001)             SQLite
 ─────────────────          ───────────                ──────────────             ──────
 fetch("/api/pasme")  ───►  proxy /api  ───────────►  app.get("/api/pasme")  ───► SELECT ... FROM pasme
                      ◄───                ◄───────────  res.json(pasme)        ◄───
```

V razvoju Vite postreže React aplikacijo in vse zahteve na `/api` preusmeri na Express strežnik
(`vite.config.js`, nastavitev `server.proxy`). V produkciji (`npm run build` in `npm start`) Express
postreže tudi zgrajeno aplikacijo iz mape `dist`, zato zadošča en sam strežnik.

```
SpletnaaplikacijaFindMyDog/
├── baza/                   datoteka z bazo (ustvari se sama, ni v Gitu)
├── docs/                   dokumentacija in posnetki zaslona
├── public/
│   └── favicon.svg
├── server/
│   ├── index.js            Express strežnik in vse poti API-ja
│   ├── db.js               povezava z bazo, ustvarjanje tabel, polnjenje z začetnimi podatki
│   ├── avtentikacija.js    zgoščevanje gesel, seje, middleware za prijavo
│   ├── ponastavi.js        npm run db:reset
│   └── seed/               začetni podatki (pasme.json, kategorije.json)
├── src/
│   ├── api.js              vse fetch zahteve na strežnik
│   ├── context/            PodatkiProvider (pasme, kategorije), AuthProvider (prijava)
│   ├── assets/             logo.svg, pes-placeholder.svg
│   ├── components/         19 komponent
│   ├── data/               vprašanja kviza in oznake za prikaz (ne spreminjajo se)
│   ├── layouts/            Layout.jsx (glava, Outlet, noga, nalaganje)
│   ├── pages/              10 strani
│   ├── utils/              ujemanje.js (algoritem ujemanja)
│   ├── App.jsx             definicija poti
│   ├── main.jsx            vstopna točka
│   └── index.css           globalni slog
├── index.html
├── package.json
└── vite.config.js
```

## 4. Baza podatkov

Baza je SQLite, ki je vgrajena v Node.js (od različice 22.13 naprej), zato ni treba namestiti
nobenega dodatnega programa. Celotna baza je ena datoteka, `baza/findmydog.db`.

Ob prvem zagonu strežnik ustvari tabele (`CREATE TABLE IF NOT EXISTS`). Če je tabela `pasme`
prazna, jo napolni z začetnimi podatki iz `server/seed/` (164 pasem, 8 kategorij). Ukaz
`npm run db:reset` pasme in kategorije ponastavi na začetno stanje. Uporabniški računi ostanejo,
rezultati kvizov se izbrišejo.

### Tabele

```
kategorije 1 ──── * pasme 1 ──── * rezultati * ──── 1 uporabniki 1 ──── * seje
```

**kategorije**

| Stolpec | Tip | Opis |
| --- | --- | --- |
| `id` | TEXT, PK | npr. `ovcarski` |
| `naziv` | TEXT | npr. `Ovčarski in pastirski psi` |

**pasme**

| Stolpec | Tip | Opis |
| --- | --- | --- |
| `id` | TEXT, PK | iz imena, npr. `labradorec` |
| `naziv` | TEXT | ime pasme |
| `kategorija_id` | TEXT, FK → kategorije | |
| `izvor`, `teza`, `zivljenjska_doba` | TEXT | |
| `slika` | TEXT | URL fotografije ali `NULL` (prikaže se nadomestna slika) |
| `opis` | TEXT | |
| `velikost`, `energija`, `nega`, `izpadanje`, `ucljivost`, `otroci`, `zivali`, `lajanje`, `stanovanje`, `samota`, `cuvaj`, `zacetniki`, `ljubkovalnost` | INTEGER, `CHECK 1–5` | ocene lastnosti |
| `ustvarjeno` | TEXT | datum vnosa |

Višja ocena pomeni več te lastnosti (npr. `lajanje = 5` pomeni, da pes veliko laja).

**uporabniki**

| Stolpec | Tip | Opis |
| --- | --- | --- |
| `id` | INTEGER, PK | |
| `ime` | TEXT | |
| `email` | TEXT, UNIQUE | shranjen z malimi črkami |
| `geslo_hash` | TEXT | `sol:hash` (scrypt), geslo se nikoli ne shrani |
| `vloga` | TEXT | `uporabnik` (pripravljeno za `administrator`) |
| `ustvarjen` | TEXT | |

**seje**

| Stolpec | Tip | Opis |
| --- | --- | --- |
| `zeton` | TEXT, PK | 64 naključnih šestnajstiških znakov |
| `uporabnik_id` | INTEGER, FK → uporabniki | `ON DELETE CASCADE` |
| `ustvarjena` | TEXT | |

**rezultati**

| Stolpec | Tip | Opis |
| --- | --- | --- |
| `id` | INTEGER, PK | |
| `uporabnik_id` | INTEGER, FK → uporabniki | `ON DELETE CASCADE` |
| `odgovori` | TEXT (JSON) | odgovori kviza |
| `pasma_id` | TEXT, FK → pasme | najboljše ujemanje, `ON DELETE SET NULL` |
| `odstotek` | INTEGER | odstotek ujemanja najboljše pasme |
| `datum` | TEXT | |

### Izvor podatkov

V začetnih podatkih so vse pasme, za katere ima Dog CEO fotografije. Izpuščeni so le divji psi
(dingo, afriški divji pes, dhol) in mešanci. Dodan je kraški ovčar, ki ga Dog CEO nima.
Ocene lastnosti so okvirne in določene po splošno znanih značilnostih pasem.

## 5. REST API

Vse poti se začnejo z `/api`. Podatki se pošiljajo in vračajo v obliki JSON. Napake imajo obliko
`{ "napaka": "sporočilo", "napake": { "polje": "sporočilo" } }`.

| Metoda | Pot | Prijava | Opis | Odgovor |
| --- | --- | --- | --- | --- |
| GET | `/api/kategorije` | | vse kategorije | 200 |
| GET | `/api/pasme` | | pasme, neobvezni parametri `iskanje`, `kategorija`, `velikost` (`majhen`, `srednji`, `velik`), `razvrsti` (`naziv`, `energija`, `velikost`) | 200 |
| GET | `/api/pasme/:id` | | ena pasma | 200, 404 |
| POST | `/api/pasme` | da | dodaj pasmo | 201, 400, 401 |
| PUT | `/api/pasme/:id` | da | uredi pasmo | 200, 400, 401, 404 |
| DELETE | `/api/pasme/:id` | da | izbriši pasmo | 204, 401, 404 |
| POST | `/api/registracija` | | nov račun, vrne žeton in uporabnika | 201, 400 |
| POST | `/api/prijava` | | vrne žeton in uporabnika | 200, 401 |
| POST | `/api/odjava` | | izbriše sejo | 204 |
| GET | `/api/jaz` | da | trenutno prijavljeni uporabnik | 200, 401 |
| GET | `/api/rezultati` | da | zadnjih 20 kvizov uporabnika | 200, 401 |
| POST | `/api/rezultati` | da | shrani rezultat kviza | 201, 400, 401 |

Primer: `GET /api/pasme?iskanje=terier&velikost=majhen&razvrsti=energija` se na strežniku pretvori v

```sql
SELECT * FROM pasme WHERE naziv LIKE ? AND velikost <= 2 ORDER BY energija DESC, naziv
```

Vse poizvedbe uporabljajo parametre (`?`), zato vnos uporabnika ne more spremeniti poizvedbe
(zaščita pred SQL injection). Pri pasmah strežnik ponovno preveri vse podatke, tudi če jih je
preveril že obrazec.

Na strani React so vse zahteve v datoteki `src/api.js`. Funkcija `zahteva()` doda žeton v glavo
`Authorization: Bearer ...` in ob napaki vrže `NapakaApi` s sporočilom in napakami polj.

## 6. Prijava in varnost

1. Ob registraciji strežnik geslo zgosti s funkcijo `scrypt` in naključno soljo ter shrani `sol:hash`.
2. Ob prijavi zgosti vneseno geslo z isto soljo in rezultata primerja s `timingSafeEqual`.
3. Ob uspešni prijavi ustvari naključen žeton (`randomBytes(32)`), ga shrani v tabelo `seje` in
   vrne brskalniku.
4. Brskalnik žeton hrani v `localStorage` (če je označeno »Zapomni si me«) ali v `sessionStorage`
   in ga pošilja v glavi `Authorization`.
5. Middleware `preberiUporabnika` za vsako zahtevo poišče uporabnika po žetonu. Middleware
   `zahtevajPrijavo` zavrne zahteve brez veljavnega žetona s statusom 401.
6. Ob odjavi se seja izbriše iz baze in žeton iz brskalnika.

Ob zagonu aplikacije `AuthProvider` s klicem `GET /api/jaz` preveri, ali je shranjeni žeton še veljaven.

Brez prijave lahko uporabnik brska po pasmah in rešuje kviz. Za dodajanje, urejanje in brisanje
pasem ter za shranjevanje rezultatov v bazo mora biti prijavljen.

## 7. Usmerjanje (React Router)

Vse poti so definirane v `src/App.jsx` in gnezdene v skupno postavitev `Layout` (glava, `Outlet`, noga).

| Pot | Komponenta | Opis |
| --- | --- | --- |
| `/` | `Domov` | naslovna stran |
| `/pasme` | `Pasme` | seznam pasem z iskanjem in filtri (poizvedba na bazo) |
| `/pasme/nova` | `PasmaObrazec` | dodajanje pasme (samo prijavljeni) |
| `/pasme/:id` | `PasmaPodrobnosti` | podrobnosti pasme, urejanje in brisanje (dinamična pot) |
| `/pasme/:id/uredi` | `PasmaObrazec` | urejanje pasme (dinamična pot, samo prijavljeni) |
| `/kviz` | `Kviz` | vprašanja |
| `/rezultati` | `Rezultati` | rezultati zadnjega kviza in zgodovina kvizov |
| `/prijava` | `Prijava` | prijava |
| `/registracija` | `Registracija` | registracija |
| `*` | `NeObstaja` | stran 404 |

`PasmaPodrobnosti` s hookom `useParams` prebere `id` (npr. `/pasme/border-koli`) in pasmo poišče
med podatki iz baze. Če pasme ni, prikaže »Pasma ne obstaja«.

Po uspešnem dodajanju ali urejanju obrazec preusmeri na stran pasme (`useNavigate`), po brisanju
pa na seznam. Če neprijavljen uporabnik odpre obrazec, se mu prikaže povezava na prijavo, ki si
zapomni, kam se vrniti (`state.nazaj`).

## 8. Komponente in stanje

### Globalno stanje (Context)

| Provider | Hook | Vsebina |
| --- | --- | --- |
| `PodatkiProvider` | `usePodatki()` | `pasme`, `kategorije`, `nalaganje`, `napaka`, `osvezi()` |
| `AuthProvider` | `useAuth()` | `uporabnik`, `preverjanje`, `prijava()`, `registracija()`, `odjava()` |

`PodatkiProvider` ob zagonu naloži vse pasme in kategorije (kviz potrebuje vse pasme naenkrat).
Po vsaki spremembi (dodajanje, urejanje, brisanje) se pokliče `osvezi()`. Med nalaganjem `Layout`
prikaže »Nalagam podatke iz baze...«, če strežnik ne odgovori, pa sporočilo z gumbom »Poskusi znova«.

### Ponovno uporabne komponente (podatke dobijo prek props)

| Komponenta | Props | Opis |
| --- | --- | --- |
| `Button` | `children`, `to`, `variant` (`primary`, `ghost`, `danger`, `link`), `size` (`sm`, `lg`), `block`, `type` | Gumb. Če dobi `to`, se izriše kot povezava (`Link`). |
| `BreedCard` | `pasma`, `odstotek`, `uvrstitev`, `besedilo` | Kartica pasme v mreži. |
| `BreedImage` | `src`, `alt`, `className`, `eager` | Slika pasme. Če slike ni ali se ne naloži, prikaže nadomestno. |
| `InputField` | `id`, `label`, `error`, `hint`, `required`, `as` | Vnosno polje z oznako, namigom in prostorom za napako. |
| `SelectField` | `id`, `label`, `options`, `placeholder`, `error`, `required` | Spustni seznam z oznako. |
| `FormMessage` | `type` (`error`, `success`, `info`), `children` | Sporočilo nad obrazcem. |
| `PageHeader` | `title`, `eyebrow`, `children` | Naslov strani. |
| `Section` | `title`, `className`, `children` | Razdelek strani z naslovom. |
| `EmptyState` | `naslov`, `naslovniNivo`, `children` | Prikaz, ko ni podatkov. |
| `MatchRing` | `odstotek`, `size` | Krog z odstotkom ujemanja. |
| `StatBar` | `oznaka`, `vrednost`, `najvec` | Stolpec za lastnost na lestvici 1–5. |
| `Tag` | `children` | Majhna oznaka. |
| `SearchFilter` | `filtri`, `onChange` | Iskalno polje in filtri. |
| `QuizOption` | `moznost`, `stevilka`, `izbrana`, `onIzberi` | En odgovor pri vprašanju. |
| `ProgressBar` | `trenutno`, `skupaj` | Napredek kviza. |

### Ostale komponente

| Komponenta | Opis |
| --- | --- |
| `Header` | Logotip, navigacija (`NavLink`), hamburger meni, »Prijava« ali »Odjava (ime)«. |
| `Footer` | Noga s povezavami. |
| `Logo` | Logotip, ki vodi na domačo stran. |
| `ScrollToTop` | Ob menjavi strani pomakne okno na vrh. |

## 9. Algoritem ujemanja

Algoritem je v `src/utils/ujemanje.js` in se izvaja v brskalniku nad pasmami iz baze.

1. **Pravila.** `zgradiPravila(odgovori)` iz odgovorov sestavi seznam pravil z lastnostjo, načinom
   primerjave, ciljno vrednostjo in utežjo. Primeri:
   - stanovanje → `stanovanje` mora biti **vsaj** 4 (utež 3)
   - alergija → `izpadanje` je lahko **največ** 1 (utež 5)
   - aktivnost »zmerno aktiven« → `energija` naj bo **čim bližje** 2,7 (utež 3)
2. **Odstopanje.** Za vsako pravilo se izračuna, za koliko pasma odstopa od cilja (`d`). Pri »vsaj«
   in »največ« šteje samo odstopanje v napačno smer.
3. **Kazen.** Kazen pravila je `utež · d^1,25`. Eksponent poskrbi, da eno veliko odstopanje šteje
   več kot več majhnih.
4. **Odstotek.** `surovo = 1 − (vsota kazni / največja možna kazen)`, nato
   `odstotek = round(100 · surovo^2,2)`, omejeno na 1–99 %.
5. **Razlogi.** Pravila brez odstopanja se izpišejo kot prednosti (največ 4), pravila z odstopanjem
   vsaj 1 pa kot opozorila (največ 3).

Odgovori zadnjega kviza se shranijo v `localStorage`, da rezultati ostanejo po osvežitvi. Če je
uporabnik prijavljen, se ob koncu kviza v tabelo `rezultati` shranijo še odgovori, najboljša pasma
in odstotek. Na strani »Moji rezultati« lahko s klikom na »Prikaži« ponovno odpre kateri koli
prejšnji kviz.

## 10. Obrazci in preverjanje vnosov

Obrazci imajo `noValidate`. Podatki se najprej preverijo v Reactu, nato še na strežniku. Napake s
strežnika (npr. »Uporabnik s tem e-poštnim naslovom že obstaja«) se prikažejo pod ustreznim poljem.
Fokus se premakne na prvo napačno polje, gumb za oddajo je med pošiljanjem onemogočen.

| Obrazec | Polje | Pravilo |
| --- | --- | --- |
| Pasma | Ime pasme | vsaj 2 znaka |
| | Kategorija | obstoječa kategorija |
| | Država izvora, Teža | obvezno |
| | Povezava do slike | neobvezno, začne se s `http://` ali `https://` |
| | Opis | vsaj 20 znakov |
| | Lastnosti | cela števila 1–5 |
| Prijava | E-pošta | veljaven naslov |
| | Geslo | obvezno, mora se ujemati z bazo |
| Registracija | Ime in priimek | vsaj 2 znaka |
| | E-pošta | veljaven naslov, še ni v bazi |
| | Geslo | vsaj 8 znakov |
| | Ponovi geslo | enako kot geslo |
| | Pogoji uporabe | morajo biti potrjeni |

Brisanje pasme zahteva potrditev (»Res želiš izbrisati pasmo ...?«).

## 11. Oblikovanje in odzivnost

Barve, pisave in razmiki so določeni s CSS spremenljivkami na začetku `src/index.css`:

| Skupina | Spremenljivke |
| --- | --- |
| Barve | `--c-bg`, `--c-surface`, `--c-text`, `--c-primary`, `--c-primary-dark`, `--c-accent`, `--c-danger`, `--c-success`, `--c-border`, `--c-focus` |
| Pisave | `--font-head` (Fredoka), `--font-body` (Nunito), `--fs-sm` … `--fs-3xl` |
| Razmiki | `--sp-1` (0,25 rem) … `--sp-8` (4 rem) |
| Ostalo | `--radius`, `--shadow`, `--transition`, `--container` |

Slog je napisan po pristopu **mobile-first**:

| Širina | Spremembe |
| --- | --- |
| do 767 px | en stolpec, hamburger meni, obrazci v enem stolpcu |
| od 768 px | mreža kartic v 2 stolpcih, obrazci in odgovori kviza v 2 stolpcih |
| od 1024 px | vidna navigacija, mreža v 3 stolpcih, naslovna stran in podrobnosti v 2 stolpcih |
| od 1280 px | seznam pasem v 4 stolpcih |

## 12. Dostopnost

- Semantični elementi: `header`, `nav`, `main`, `footer`, `section`, `article`, `figure`, `dl`.
- Povezava »Preskoči na vsebino« (vidna ob pritisku na Tab).
- Vse slike imajo `alt`.
- Vsako polje ima `label`. Napake so povezane s poljem prek `aria-describedby`, napačna polja imajo `aria-invalid`.
- Sporočila obrazcev imajo `role="alert"` oziroma `role="status"`, število zadetkov pri iskanju `aria-live`.
- Potrditev brisanja ima `role="alertdialog"`.
- Odgovori v kvizu so gumbi z `aria-pressed`, kviz se rešuje tudi s tipkami 1–4.
- Vidni okvir ob fokusu (`:focus-visible`), upoštevan `prefers-reduced-motion`.

## 13. Testiranje

| Preverjanje | Rezultat |
| --- | --- |
| `npm run lint` | 0 opozoril, 0 napak |
| `npm run build` | uspešno |
| API (PowerShell `Invoke-RestMethod` na začasni bazi v pomnilniku) | vse poti iz tabele v poglavju 5 vrnejo pričakovane statuse |
| Registracija v brskalniku | račun ustvarjen, uporabnik prijavljen, v glavi »Odjava (ime)« |
| Dodajanje pasme | shranjena v bazo, preusmeritev na `/pasme/testni-pes-sarko` |
| Urejanje pasme | sprememba vidna na strani in prek `GET /api/pasme/:id` |
| Brisanje pasme | potrditev, nato `GET /api/pasme/:id` vrne 404 |
| Iskanje »ovčar« | 10 zadetkov iz baze |
| Kviz kot prijavljen uporabnik | rezultat shranjen, viden pod »Moji prejšnji kvizi« |
| Odjava | žeton izbrisan, v glavi spet »Prijava« |
| Neprijavljen uporabnik na `/pasme/nova` | prikaže se poziv k prijavi |
| Napačno geslo | »Napačen e-poštni naslov ali geslo.« |
| Širine 375, 768, 1280 px | postavitev pravilna |
| Slike | vseh 164 slik se naloži |

## 14. Omejitve in nadaljnje delo

- Vsak prijavljen uporabnik lahko ureja in briše vse pasme. Vloga `administrator` je v bazi
  pripravljena, vendar še ni uporabljena.
- Seje ne potečejo same od sebe, izbrišejo se ob odjavi.
- Fotografije se nalagajo z zunanjega strežnika (Dog CEO), za nove pasme se vnese povezava do slike.
- Ocene lastnosti pasem so okvirne in ne nadomeščajo nasveta vzreditelja ali veterinarja.

Načrtovano:

- administratorska vloga (samo administrator ureja in briše pasme),
- potek seje po določenem času,
- priljubljene pasme in primerjava dveh pasem,
- nalaganje lastnih fotografij.

## 15. Posnetki zaslona

**Domača stran**

![Domača stran](slike/01-domov.jpg)

**Seznam pasem z iskanjem in filtri**

![Seznam pasem](slike/02-pasme.jpg)

**Podrobnosti pasme (`/pasme/labradorec`)**

![Podrobnosti pasme](slike/03-podrobnosti.jpg)

**Kviz**

![Kviz](slike/04-kviz.jpg)

**Rezultati kviza**

![Rezultati](slike/05-rezultati.jpg)

**Obrazec za dodajanje pasme z napakami**

![Obrazec](slike/06-obrazec.jpg)

**Prijava**

![Prijava](slike/07-prijava.jpg)

**Telefon (375 px) in odprt hamburger meni**

<img src="slike/08-mobilno-domov.jpg" alt="Domača stran na telefonu" width="280"> <img src="slike/09-mobilno-meni.jpg" alt="Odprt meni na telefonu" width="280">
