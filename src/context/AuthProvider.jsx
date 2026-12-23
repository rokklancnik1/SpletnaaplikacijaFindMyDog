import { useCallback, useEffect, useState } from "react";
import { api, preberiZeton, shraniZeton } from "../api";
import { AuthContext } from "./konteksti";

export default function AuthProvider({ children }) {
  const [uporabnik, setUporabnik] = useState(null);
  // če je žeton shranjen, najprej preverimo, ali je še veljaven
  const [preverjanje, setPreverjanje] = useState(() => Boolean(preberiZeton()));

  useEffect(() => {
    if (!preberiZeton()) return;
    api.jaz()
      .then(setUporabnik)
      .catch(() => shraniZeton(null))
      .finally(() => setPreverjanje(false));
  }, []);

  const prijava = useCallback(async (podatki, zapomni) => {
    const r = await api.prijava(podatki);
    shraniZeton(r.zeton, zapomni);
    setUporabnik(r.uporabnik);
    return r.uporabnik;
  }, []);

  const registracija = useCallback(async (podatki) => {
    const r = await api.registracija(podatki);
    shraniZeton(r.zeton, true);
    setUporabnik(r.uporabnik);
    return r.uporabnik;
  }, []);

  const odjava = useCallback(async () => {
    await api.odjava().catch(() => {});
    shraniZeton(null);
    setUporabnik(null);
  }, []);

  return (
    <AuthContext.Provider value={{ uporabnik, preverjanje, prijava, registracija, odjava }}>
      {children}
    </AuthContext.Provider>
  );
}
