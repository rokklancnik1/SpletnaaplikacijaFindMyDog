// Zgoščevanje gesel in preverjanje prijave z žetonom
import { randomBytes, scryptSync, timingSafeEqual } from "node:crypto";
import db from "./db.js";

export function zgosti(geslo) {
  const sol = randomBytes(16).toString("hex");
  const hash = scryptSync(geslo, sol, 64).toString("hex");
  return `${sol}:${hash}`;
}

export function preveriGeslo(geslo, shranjeno) {
  const [sol, hash] = shranjeno.split(":");
  const nov = scryptSync(geslo, sol, 64);
  return timingSafeEqual(nov, Buffer.from(hash, "hex"));
}

export function ustvariSejo(uporabnikId) {
  const zeton = randomBytes(32).toString("hex");
  db.prepare("INSERT INTO seje (zeton, uporabnik_id) VALUES (?, ?)").run(zeton, uporabnikId);
  return zeton;
}

// Middleware: če je v glavi Authorization veljaven žeton, nastavi req.uporabnik
export function preberiUporabnika(req, _res, next) {
  const glava = req.get("Authorization") ?? "";
  const zeton = glava.startsWith("Bearer ") ? glava.slice(7) : null;
  req.zeton = zeton;
  req.uporabnik = zeton
    ? db.prepare(`
        SELECT u.id, u.ime, u.email, u.vloga
        FROM seje s JOIN uporabniki u ON u.id = s.uporabnik_id
        WHERE s.zeton = ?
      `).get(zeton) ?? null
    : null;
  next();
}

// Middleware: pot je dostopna samo prijavljenim
export function zahtevajPrijavo(req, res, next) {
  if (!req.uporabnik) return res.status(401).json({ napaka: "Za to dejanje se moraš prijaviti." });
  next();
}
