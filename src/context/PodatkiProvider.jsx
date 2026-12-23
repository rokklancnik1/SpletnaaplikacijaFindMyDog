import { useCallback, useEffect, useState } from "react";
import { api } from "../api";
import { PodatkiContext } from "./konteksti";

export default function PodatkiProvider({ children }) {
  const [stanje, setStanje] = useState({ pasme: [], kategorije: [], nalaganje: true, napaka: null });

  const nalozi = useCallback(async () => {
    try {
      const [pasme, kategorije] = await Promise.all([api.pasme(), api.kategorije()]);
      setStanje({ pasme, kategorije, nalaganje: false, napaka: null });
    } catch (e) {
      setStanje((s) => ({ ...s, nalaganje: false, napaka: e.message }));
    }
  }, []);

  useEffect(() => {
    // podatke naložimo ob zagonu; setState se zgodi šele po odgovoru strežnika
    nalozi();
  }, [nalozi]);

  const osvezi = useCallback(() => {
    setStanje((s) => ({ ...s, nalaganje: s.pasme.length === 0 }));
    return nalozi();
  }, [nalozi]);

  return <PodatkiContext.Provider value={{ ...stanje, osvezi }}>{children}</PodatkiContext.Provider>;
}
