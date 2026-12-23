// REST API za FindMyDog (Express + SQLite)
import express from "express";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import db, { LASTNOSTI, napolni, vPasmo } from "./db.js";
import { preberiUporabnika, preveriGeslo, ustvariSejo, zahtevajPrijavo, zgosti } from "./avtentikacija.js";

// vite.config.js preusmerja /api na ta port
const PORT = Number(process.env.API_PORT ?? 3001);
const app = express();

app.use(express.json({ limit: "100kb" }));
// zahteva brez podatkov JSON naj vrne 400 (manjkajoča polja), ne napake 500
app.use((req, _res, next) => {
  req.body ??= {};
  next();
});
app.use(preberiUporabnika);

const dodanih = napolni();
if (dodanih) console.log(`Baza je bila prazna, dodanih ${dodanih} pasem.`);

// ---------- pomožne funkcije ----------

const slug = (s) =>
  s.toLowerCase()
    .replace(/[čć]/g, "c").replace(/š/g, "s").replace(/ž/g, "z").replace(/đ/g, "d")
    .normalize("NFD").replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function preveriPasmo(p) {
  const n = {};
  const besedilo = (v) => (typeof v === "string" ? v.trim() : "");
  if (besedilo(p.naziv).length < 2) n.naziv = "Vnesi ime pasme (vsaj 2 znaka).";
  if (!db.prepare("SELECT 1 FROM kategorije WHERE id = ?").get(besedilo(p.kategorija))) n.kategorija = "Izberi kategorijo.";
  if (!besedilo(p.izvor)) n.izvor = "Vnesi državo izvora.";
  if (!besedilo(p.teza)) n.teza = "Vnesi okvirno težo.";
  if (p.slika && !/^https?:\/\/.+/.test(p.slika)) n.slika = "Povezava mora začeti s http:// ali https://";
  if (besedilo(p.opis).length < 20) n.opis = "Opis naj ima vsaj 20 znakov.";
  for (const l of LASTNOSTI) {
    const v = p.lastnosti?.[l];
    if (!Number.isInteger(v) || v < 1 || v > 5) n.lastnosti = "Lastnosti morajo biti cela števila od 1 do 5.";
  }
  return n;
}

function vrednostiPasme(p) {
  return [
    p.naziv.trim(), p.kategorija, p.izvor.trim(), p.teza.trim(), String(p.zivljenjskaDoba ?? "").trim(),
    p.slika || null, p.opis.trim(), ...LASTNOSTI.map((l) => p.lastnosti[l]),
  ];
}

// ---------- kategorije ----------

app.get("/api/kategorije", (_req, res) => {
  res.json(db.prepare("SELECT id, naziv FROM kategorije ORDER BY rowid").all());
});

// ---------- pasme ----------

// GET /api/pasme?iskanje=lab&kategorija=prinasalci&velikost=velik&razvrsti=energija
app.get("/api/pasme", (req, res) => {
  const { iskanje, kategorija, velikost, razvrsti } = req.query;
  const pogoji = [];
  const param = [];

  if (iskanje) {
    pogoji.push("naziv LIKE ?");
    param.push(`%${iskanje}%`);
  }
  if (kategorija) {
    pogoji.push("kategorija_id = ?");
    param.push(kategorija);
  }
  if (velikost === "majhen") pogoji.push("velikost <= 2");
  if (velikost === "srednji") pogoji.push("velikost = 3");
  if (velikost === "velik") pogoji.push("velikost >= 4");

  const vrstni = { energija: "energija DESC, naziv", velikost: "velikost, naziv" }[razvrsti] ?? "naziv";
  const where = pogoji.length ? `WHERE ${pogoji.join(" AND ")}` : "";
  const vrstice = db.prepare(`SELECT * FROM pasme ${where} ORDER BY ${vrstni}`).all(...param);

  // SQLite ne pozna slovenske abecede, zato po imenu uredimo še v JS
  const pasme = vrstice.map(vPasmo);
  if (vrstni === "naziv") pasme.sort((a, b) => a.naziv.localeCompare(b.naziv, "sl"));
  res.json(pasme);
});

app.get("/api/pasme/:id", (req, res) => {
  const v = db.prepare("SELECT * FROM pasme WHERE id = ?").get(req.params.id);
  if (!v) return res.status(404).json({ napaka: "Pasma ne obstaja." });
  res.json(vPasmo(v));
});

app.post("/api/pasme", zahtevajPrijavo, (req, res) => {
  const napake = preveriPasmo(req.body);
  if (Object.keys(napake).length) return res.status(400).json({ napaka: "Podatki niso pravilni.", napake });

  let id = slug(req.body.naziv);
  if (!id) id = "pasma";
  const osnova = id;
  for (let i = 2; db.prepare("SELECT 1 FROM pasme WHERE id = ?").get(id); i++) id = `${osnova}-${i}`;

  db.prepare(`
    INSERT INTO pasme (id, naziv, kategorija_id, izvor, teza, zivljenjska_doba, slika, opis, ${LASTNOSTI.join(", ")})
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ${LASTNOSTI.map(() => "?").join(", ")})
  `).run(id, ...vrednostiPasme(req.body));

  res.status(201).json(vPasmo(db.prepare("SELECT * FROM pasme WHERE id = ?").get(id)));
});

app.put("/api/pasme/:id", zahtevajPrijavo, (req, res) => {
  if (!db.prepare("SELECT 1 FROM pasme WHERE id = ?").get(req.params.id)) {
    return res.status(404).json({ napaka: "Pasma ne obstaja." });
  }
  const napake = preveriPasmo(req.body);
  if (Object.keys(napake).length) return res.status(400).json({ napaka: "Podatki niso pravilni.", napake });

  db.prepare(`
    UPDATE pasme SET naziv = ?, kategorija_id = ?, izvor = ?, teza = ?, zivljenjska_doba = ?, slika = ?, opis = ?,
      ${LASTNOSTI.map((l) => `${l} = ?`).join(", ")}
    WHERE id = ?
  `).run(...vrednostiPasme(req.body), req.params.id);

  res.json(vPasmo(db.prepare("SELECT * FROM pasme WHERE id = ?").get(req.params.id)));
});

app.delete("/api/pasme/:id", zahtevajPrijavo, (req, res) => {
  const r = db.prepare("DELETE FROM pasme WHERE id = ?").run(req.params.id);
  if (!r.changes) return res.status(404).json({ napaka: "Pasma ne obstaja." });
  res.status(204).end();
});

// ---------- uporabniki ----------

app.post("/api/registracija", (req, res) => {
  const besedilo = (v) => (typeof v === "string" ? v : "");
  const ime = besedilo(req.body.ime);
  const email = besedilo(req.body.email);
  const geslo = besedilo(req.body.geslo);
  const napake = {};
  if (ime.trim().length < 2) napake.ime = "Vnesi svoje ime.";
  if (!/^\S+@\S+\.\S+$/.test(email)) napake.email = "Vnesi veljaven e-poštni naslov.";
  if (geslo.length < 8) napake.geslo = "Geslo mora imeti vsaj 8 znakov.";
  if (!napake.email && db.prepare("SELECT 1 FROM uporabniki WHERE email = ?").get(email.toLowerCase())) {
    napake.email = "Uporabnik s tem e-poštnim naslovom že obstaja.";
  }
  if (Object.keys(napake).length) return res.status(400).json({ napaka: "Registracija ni uspela.", napake });

  const r = db.prepare("INSERT INTO uporabniki (ime, email, geslo_hash) VALUES (?, ?, ?)")
    .run(ime.trim(), email.toLowerCase(), zgosti(geslo));
  const id = Number(r.lastInsertRowid);
  res.status(201).json({
    zeton: ustvariSejo(id),
    uporabnik: { id, ime: ime.trim(), email: email.toLowerCase(), vloga: "uporabnik" },
  });
});

app.post("/api/prijava", (req, res) => {
  const { email = "", geslo = "" } = req.body ?? {};
  const u = db.prepare("SELECT * FROM uporabniki WHERE email = ?").get(String(email).toLowerCase());
  if (!u || !preveriGeslo(String(geslo), u.geslo_hash)) {
    return res.status(401).json({ napaka: "Napačen e-poštni naslov ali geslo." });
  }
  res.json({
    zeton: ustvariSejo(u.id),
    uporabnik: { id: u.id, ime: u.ime, email: u.email, vloga: u.vloga },
  });
});

app.post("/api/odjava", (req, res) => {
  if (req.zeton) db.prepare("DELETE FROM seje WHERE zeton = ?").run(req.zeton);
  res.status(204).end();
});

app.get("/api/jaz", zahtevajPrijavo, (req, res) => {
  res.json(req.uporabnik);
});

// ---------- rezultati kviza ----------

app.get("/api/rezultati", zahtevajPrijavo, (req, res) => {
  const vrstice = db.prepare(`
    SELECT r.id, r.odgovori, r.odstotek, r.datum, r.pasma_id, p.naziv AS pasma_naziv
    FROM rezultati r LEFT JOIN pasme p ON p.id = r.pasma_id
    WHERE r.uporabnik_id = ?
    ORDER BY r.datum DESC, r.id DESC
    LIMIT 20
  `).all(req.uporabnik.id);
  res.json(vrstice.map((v) => ({ ...v, odgovori: JSON.parse(v.odgovori) })));
});

app.post("/api/rezultati", zahtevajPrijavo, (req, res) => {
  const { odgovori, pasmaId = null, odstotek = null } = req.body ?? {};
  if (!odgovori || typeof odgovori !== "object") return res.status(400).json({ napaka: "Manjkajo odgovori." });
  const pasma = pasmaId && db.prepare("SELECT 1 FROM pasme WHERE id = ?").get(pasmaId) ? pasmaId : null;
  const r = db.prepare("INSERT INTO rezultati (uporabnik_id, odgovori, pasma_id, odstotek) VALUES (?, ?, ?, ?)")
    .run(req.uporabnik.id, JSON.stringify(odgovori), pasma, Number.isInteger(odstotek) ? odstotek : null);
  res.status(201).json({ id: Number(r.lastInsertRowid) });
});

// neznana pot API-ja
app.use("/api", (_req, res) => res.status(404).json({ napaka: "Pot ne obstaja." }));

// ---------- produkcija: strežnik postreže še zgrajeno aplikacijo (npm run build) ----------

const dist = fileURLToPath(new URL("../dist", import.meta.url));
if (existsSync(dist)) {
  app.use(express.static(dist));
  app.get("/{*pot}", (_req, res) => res.sendFile(`${dist}/index.html`));
}

// napake, ki jih nismo predvideli
app.use((err, _req, res, _next) => {
  if (err.type === "entity.parse.failed") return res.status(400).json({ napaka: "Neveljaven JSON." });
  console.error(err);
  res.status(500).json({ napaka: "Napaka na strežniku." });
});

app.listen(PORT, () => console.log(`API teče na http://localhost:${PORT}`));
