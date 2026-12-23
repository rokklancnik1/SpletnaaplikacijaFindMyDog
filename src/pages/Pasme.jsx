import { useEffect, useState } from "react";
import { api } from "../api";
import { usePodatki } from "../context/konteksti";
import PageHeader from "../components/PageHeader";
import SearchFilter from "../components/SearchFilter";
import BreedCard from "../components/BreedCard";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import FormMessage from "../components/FormMessage";

const zacetniFiltri = { iskanje: "", kategorija: "", velikost: "", razvrsti: "naziv" };

export default function Pasme() {
  const { pasme: vsePasme } = usePodatki();
  const [filtri, setFiltri] = useState(zacetniFiltri);
  // dokler ne pride odgovor z iskanjem, prikazujemo vse pasme, ki so že naložene
  const [rezultat, setRezultat] = useState({ pasme: vsePasme, napaka: null });

  // Filtriranje in razvrščanje opravi baza (GET /api/pasme?iskanje=...&kategorija=...)
  useEffect(() => {
    let preklicano = false;
    // pri tipkanju počakamo 250 ms, da ne pošiljamo zahteve ob vsaki črki
    const casovnik = setTimeout(() => {
      api.pasme({ ...filtri, iskanje: filtri.iskanje.trim() })
        .then((pasme) => !preklicano && setRezultat({ pasme, napaka: null }))
        .catch((e) => !preklicano && setRezultat((r) => ({ ...r, napaka: e.message })));
    }, 250);
    return () => {
      preklicano = true;
      clearTimeout(casovnik);
    };
  }, [filtri, vsePasme]);

  const prikazane = rezultat.pasme;

  return (
    <>
      <PageHeader title="Pasme">
        <p>Seznam vseh pasem v bazi. Za podrobnosti klikni na pasmo.</p>
      </PageHeader>

      <SearchFilter filtri={filtri} onChange={setFiltri} />

      <FormMessage type="error">{rezultat.napaka}</FormMessage>

      <div className="list-top">
        <p className="results-count" aria-live="polite">
          Najdenih pasem: {prikazane.length}
        </p>
        <Button to="/pasme/nova" size="sm">+ Dodaj pasmo</Button>
      </div>

      {prikazane.length > 0 ? (
        <div className="grid grid--4">
          {prikazane.map((p) => (
            <BreedCard key={p.id} pasma={p} />
          ))}
        </div>
      ) : (
        <EmptyState naslov="Ni zadetkov">
          <p>Nobena pasma ne ustreza izbranim filtrom.</p>
          <Button variant="ghost" onClick={() => setFiltri(zacetniFiltri)}>Počisti filtre</Button>
        </EmptyState>
      )}
    </>
  );
}
