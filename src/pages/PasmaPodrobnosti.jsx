import { useState } from "react";
import { Link, useParams } from "react-router";
import { pasme } from "../data/pasme";
import { kategorije, oznakeLastnosti } from "../data/kategorije";
import { preberiOdgovore, razvrstiPasme } from "../utils/ujemanje";
import BreedImage from "../components/BreedImage";
import StatBar from "../components/StatBar";
import MatchRing from "../components/MatchRing";
import Button from "../components/Button";
import BreedCard from "../components/BreedCard";
import Section from "../components/Section";
import EmptyState from "../components/EmptyState";
import FormMessage from "../components/FormMessage";

export default function PasmaPodrobnosti() {
  const { id } = useParams();
  const [sporocilo, setSporocilo] = useState("");
  const pasma = pasme.find((p) => p.id === id);

  if (!pasma) {
    return (
      <EmptyState naslov="Pasma ne obstaja" naslovniNivo={1}>
        <p>Pasme z oznako "{id}" ni v bazi.</p>
        <Button to="/pasme">Nazaj na seznam pasem</Button>
      </EmptyState>
    );
  }

  const kategorija = kategorije.find((k) => k.id === pasma.kategorija);
  const odgovori = preberiOdgovore();
  const ujemanje = odgovori ? razvrstiPasme(odgovori).find((r) => r.pasma.id === pasma.id) : null;
  const podobne = pasme.filter((p) => p.kategorija === pasma.kategorija && p.id !== pasma.id).slice(0, 3);

  return (
    <>
      <nav className="breadcrumbs" aria-label="Drobtinice">
        <ol>
          <li><Link to="/">Domov</Link></li>
          <li><Link to="/pasme">Pasme</Link></li>
          <li aria-current="page">{pasma.naziv}</li>
        </ol>
      </nav>

      <article className="detail">
        <div className="detail-img">
          <BreedImage src={pasma.slika} alt={`Fotografija pasme ${pasma.naziv}`} eager />
        </div>

        <div>
          <div className="winner-title">
            <div>
              <span className="tag">{kategorija?.naziv}</span>
              <h1>{pasma.naziv}</h1>
            </div>
            {ujemanje && <MatchRing odstotek={ujemanje.odstotek} />}
          </div>
          <p className="detail-lead">{pasma.opis}</p>

          <dl className="facts">
            <div className="fact"><dt>Izvor</dt><dd>{pasma.izvor}</dd></div>
            <div className="fact"><dt>Teža</dt><dd>{pasma.teza}</dd></div>
            <div className="fact"><dt>Življenjska doba</dt><dd>{pasma.zivljenjskaDoba}</dd></div>
            <div className="fact"><dt>Velikost</dt><dd>{pasma.lastnosti.velikost}/5</dd></div>
          </dl>

          {ujemanje && (
            <div className="panel mb">
              <h2>Glede na tvoj kviz</h2>
              <div className="reasons">
                <div>
                  <h3>Prednosti</h3>
                  <ul className="seznam seznam--plus">{ujemanje.prednosti.map((r) => <li key={r}>{r}</li>)}</ul>
                </div>
                <div>
                  <h3>Na kaj paziti</h3>
                  <ul className="seznam seznam--minus">
                    {ujemanje.opozorila.length ? ujemanje.opozorila.map((r) => <li key={r}>{r}</li>) : <li>Nič posebnega</li>}
                  </ul>
                </div>
              </div>
            </div>
          )}

          <div className="panel">
            <h2>Lastnosti</h2>
            <div className="stat-bars stat-bars--2">
              {Object.entries(oznakeLastnosti).map(([kljuc, oznaka]) => (
                <StatBar key={kljuc} oznaka={oznaka} vrednost={pasma.lastnosti[kljuc]} />
              ))}
            </div>
          </div>

          <div className="detail-actions">
            <Button to={`/pasme/${pasma.id}/uredi`}>Uredi</Button>
            <Button variant="danger" onClick={() => setSporocilo("Brisanje še ne deluje, ker aplikacija še ni povezana z bazo.")}>
              Izbriši
            </Button>
            <Button to="/pasme" variant="ghost">Nazaj</Button>
          </div>
          <div className="mt-sm">
            <FormMessage type="info">{sporocilo}</FormMessage>
          </div>
        </div>
      </article>

      {podobne.length > 0 && (
        <Section title="Podobne pasme">
          <div className="grid">
            {podobne.map((p) => (
              <BreedCard key={p.id} pasma={p} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
