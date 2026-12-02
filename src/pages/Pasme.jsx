import { useState } from "react";
import { pasme } from "../data/pasme";
import { velikostPasme } from "../utils/ujemanje";
import PageHeader from "../components/PageHeader";
import SearchFilter from "../components/SearchFilter";
import BreedCard from "../components/BreedCard";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";

const zacetniFiltri = { iskanje: "", kategorija: "", velikost: "", razvrsti: "naziv" };

export default function Pasme() {
  const [filtri, setFiltri] = useState(zacetniFiltri);

  // Filtriranje zaenkrat poteka na testnih podatkih, kasneje bo poizvedba na bazo.
  const iskanje = filtri.iskanje.trim().toLowerCase();
  const prikazane = pasme
    .filter((p) => p.naziv.toLowerCase().includes(iskanje))
    .filter((p) => !filtri.kategorija || p.kategorija === filtri.kategorija)
    .filter((p) => !filtri.velikost || velikostPasme(p) === filtri.velikost)
    .sort((a, b) => {
      if (filtri.razvrsti === "energija") return b.lastnosti.energija - a.lastnosti.energija;
      if (filtri.razvrsti === "velikost") return a.lastnosti.velikost - b.lastnosti.velikost;
      return a.naziv.localeCompare(b.naziv, "sl");
    });

  return (
    <>
      <PageHeader title="Pasme">
        <p>Seznam vseh pasem v bazi. Za podrobnosti klikni na pasmo.</p>
      </PageHeader>

      <SearchFilter filtri={filtri} onChange={setFiltri} />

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
