// Vse zahteve na strežnik (Express API v mapi server) gredo skozi to datoteko.
const KLJUC_ZETON = "findmydog-zeton";

export function preberiZeton() {
  return localStorage.getItem(KLJUC_ZETON) ?? sessionStorage.getItem(KLJUC_ZETON);
}

export function shraniZeton(zeton, zapomni) {
  localStorage.removeItem(KLJUC_ZETON);
  sessionStorage.removeItem(KLJUC_ZETON);
  if (zeton) (zapomni ? localStorage : sessionStorage).setItem(KLJUC_ZETON, zeton);
}

// Napaka, ki nosi še sporočila za posamezna polja obrazca
export class NapakaApi extends Error {
  constructor(sporocilo, status, napake = {}) {
    super(sporocilo);
    this.status = status;
    this.napake = napake;
  }
}

async function zahteva(pot, { metoda = "GET", podatki } = {}) {
  const glave = {};
  const zeton = preberiZeton();
  if (zeton) glave.Authorization = `Bearer ${zeton}`;
  if (podatki !== undefined) glave["Content-Type"] = "application/json";

  let odgovor;
  try {
    odgovor = await fetch(`/api${pot}`, {
      method: metoda,
      headers: glave,
      body: podatki === undefined ? undefined : JSON.stringify(podatki),
    });
  } catch {
    throw new NapakaApi("Strežnik ni dosegljiv. Preveri, ali teče (npm run dev).", 0);
  }

  if (odgovor.status === 204) return null;
  const json = await odgovor.json().catch(() => null);
  if (!odgovor.ok) {
    throw new NapakaApi(json?.napaka ?? "Prišlo je do napake na strežniku.", odgovor.status, json?.napake);
  }
  return json;
}

const iskalniNiz = (parametri) => {
  const q = new URLSearchParams(Object.entries(parametri).filter(([, v]) => v)).toString();
  return q ? `?${q}` : "";
};

export const api = {
  kategorije: () => zahteva("/kategorije"),
  pasme: (filtri = {}) => zahteva(`/pasme${iskalniNiz(filtri)}`),
  pasma: (id) => zahteva(`/pasme/${encodeURIComponent(id)}`),
  dodajPasmo: (p) => zahteva("/pasme", { metoda: "POST", podatki: p }),
  urediPasmo: (id, p) => zahteva(`/pasme/${encodeURIComponent(id)}`, { metoda: "PUT", podatki: p }),
  izbrisiPasmo: (id) => zahteva(`/pasme/${encodeURIComponent(id)}`, { metoda: "DELETE" }),

  registracija: (u) => zahteva("/registracija", { metoda: "POST", podatki: u }),
  prijava: (u) => zahteva("/prijava", { metoda: "POST", podatki: u }),
  odjava: () => zahteva("/odjava", { metoda: "POST" }),
  jaz: () => zahteva("/jaz"),

  rezultati: () => zahteva("/rezultati"),
  shraniRezultat: (r) => zahteva("/rezultati", { metoda: "POST", podatki: r }),
};
