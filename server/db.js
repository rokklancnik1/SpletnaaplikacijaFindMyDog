// Povezava z bazo SQLite (vgrajena v Node.js) in ustvarjanje tabel.
import { DatabaseSync } from "node:sqlite";
import { mkdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const pot = (p) => fileURLToPath(new URL(p, import.meta.url));

export const LASTNOSTI = [
  "velikost", "energija", "nega", "izpadanje", "ucljivost", "otroci", "zivali",
  "lajanje", "stanovanje", "samota", "cuvaj", "zacetniki", "ljubkovalnost",
];

// Baza je v mapi baza/ (izven mape server, da je node --watch ne spremlja).
// Pot lahko spremeniš s spremenljivko DB_POT (npr. ":memory:" za teste).
if (!process.env.DB_POT) mkdirSync(pot("../baza"), { recursive: true });
const db = new DatabaseSync(process.env.DB_POT ?? pot("../baza/findmydog.db"));
db.exec("PRAGMA foreign_keys = ON");

db.exec(`
  CREATE TABLE IF NOT EXISTS kategorije (
    id     TEXT PRIMARY KEY,
    naziv  TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS pasme (
    id               TEXT PRIMARY KEY,
    naziv            TEXT NOT NULL,
    kategorija_id    TEXT NOT NULL REFERENCES kategorije(id),
    izvor            TEXT NOT NULL,
    teza             TEXT NOT NULL,
    zivljenjska_doba TEXT,
    slika            TEXT,
    opis             TEXT NOT NULL,
    ${LASTNOSTI.map((l) => `${l} INTEGER NOT NULL CHECK (${l} BETWEEN 1 AND 5)`).join(",\n    ")},
    ustvarjeno       TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS uporabniki (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    ime         TEXT NOT NULL,
    email       TEXT NOT NULL UNIQUE,
    geslo_hash  TEXT NOT NULL,
    vloga       TEXT NOT NULL DEFAULT 'uporabnik',
    ustvarjen   TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS seje (
    zeton         TEXT PRIMARY KEY,
    uporabnik_id  INTEGER NOT NULL REFERENCES uporabniki(id) ON DELETE CASCADE,
    ustvarjena    TEXT NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS rezultati (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    uporabnik_id  INTEGER NOT NULL REFERENCES uporabniki(id) ON DELETE CASCADE,
    odgovori      TEXT NOT NULL,
    pasma_id      TEXT REFERENCES pasme(id) ON DELETE SET NULL,
    odstotek      INTEGER,
    datum         TEXT NOT NULL DEFAULT (datetime('now'))
  );
`);

// Ob prvem zagonu bazo napolni z začetnimi podatki iz mape seed
export function napolni({ prisilno = false } = {}) {
  const st = db.prepare("SELECT COUNT(*) AS n FROM pasme").get().n;
  if (st > 0 && !prisilno) return 0;

  const kategorije = JSON.parse(readFileSync(pot("./seed/kategorije.json"), "utf8"));
  const pasme = JSON.parse(readFileSync(pot("./seed/pasme.json"), "utf8"));

  db.exec("BEGIN");
  try {
    if (prisilno) db.exec("DELETE FROM rezultati; DELETE FROM pasme; DELETE FROM kategorije;");
    const vKat = db.prepare("INSERT INTO kategorije (id, naziv) VALUES (?, ?)");
    for (const k of kategorije) vKat.run(k.id, k.naziv);

    const vPas = db.prepare(`
      INSERT INTO pasme (id, naziv, kategorija_id, izvor, teza, zivljenjska_doba, slika, opis, ${LASTNOSTI.join(", ")})
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ${LASTNOSTI.map(() => "?").join(", ")})
    `);
    for (const p of pasme) {
      vPas.run(p.id, p.naziv, p.kategorija, p.izvor, p.teza, p.zivljenjskaDoba, p.slika, p.opis,
        ...LASTNOSTI.map((l) => p.lastnosti[l]));
    }
    db.exec("COMMIT");
  } catch (e) {
    db.exec("ROLLBACK");
    throw e;
  }
  return pasme.length;
}

// Vrstico iz tabele pasme pretvori v obliko, ki jo uporablja frontend
export function vPasmo(v) {
  return {
    id: v.id,
    naziv: v.naziv,
    kategorija: v.kategorija_id,
    izvor: v.izvor,
    teza: v.teza,
    zivljenjskaDoba: v.zivljenjska_doba ?? "",
    slika: v.slika,
    opis: v.opis,
    lastnosti: Object.fromEntries(LASTNOSTI.map((l) => [l, v[l]])),
  };
}

export default db;
