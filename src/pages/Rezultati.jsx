import { useMemo, useState } from "react";
import { vprasanja } from "../data/vprasanja";
import { oznakeLastnosti } from "../data/kategorije";
import { preberiOdgovore, razvrstiPasme } from "../utils/ujemanje";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import BreedCard from "../components/BreedCard";
import BreedImage from "../components/BreedImage";
import MatchRing from "../components/MatchRing";
import StatBar from "../components/StatBar";
import Tag from "../components/Tag";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";

const prikazaneLastnosti = ["energija", "ucljivost", "otroci", "stanovanje", "nega", "izpadanje"];

export default function Rezultati() {
  const [odgovori] = useState(preberiOdgovore);
  const lestvica = useMemo(() => (odgovori ? razvrstiPasme(odgovori) : []), [odgovori]);

  if (!odgovori) {
    return (
      <EmptyState naslov="Ni še rezultatov" naslovniNivo={1}>
        <p>Rezultati se prikažejo, ko rešiš kviz.</p>
        <Button to="/kviz" size="lg">Začni kviz</Button>
      </EmptyState>
    );
  }

  const [zmagovalec, ...ostali] = lestvica;
  const p = zmagovalec.pasma;
  const znacke = vprasanja
    .map((v) => v.moznosti.find((m) => m.v === odgovori[v.id])?.znacka)
    .filter(Boolean);

  return (
    <>
      <PageHeader title="Rezultati kviza">
        <p>Tvoji odgovori:</p>
        <div className="tags tags--center" aria-label="Tvoj profil">
          {znacke.map((z) => (
            <Tag key={z}>{z}</Tag>
          ))}
        </div>
      </PageHeader>

      <article className="winner" aria-labelledby="zmagovalec">
        <div className="winner-img">
          <BreedImage src={p.slika} alt={`Fotografija pasme ${p.naziv}`} eager />
          <span className="crown">Najboljše ujemanje</span>
        </div>
        <div className="winner-body">
          <div className="winner-title">
            <div>
              <h2 id="zmagovalec">{p.naziv}</h2>
              <p className="muted">{p.teza} · {p.zivljenjskaDoba}</p>
            </div>
            <MatchRing odstotek={zmagovalec.odstotek} />
          </div>
          <p>{p.opis}</p>
          <div className="stat-bars stat-bars--2">
            {prikazaneLastnosti.map((k) => (
              <StatBar key={k} oznaka={oznakeLastnosti[k]} vrednost={p.lastnosti[k]} />
            ))}
          </div>
          <div className="reasons">
            <div>
              <h3>Prednosti</h3>
              <ul className="seznam seznam--plus">{zmagovalec.prednosti.map((r) => <li key={r}>{r}</li>)}</ul>
            </div>
            <div>
              <h3>Na kaj paziti</h3>
              <ul className="seznam seznam--minus">
                {zmagovalec.opozorila.length ? zmagovalec.opozorila.map((r) => <li key={r}>{r}</li>) : <li>Nič posebnega</li>}
              </ul>
            </div>
          </div>
          <div>
            <Button to={`/pasme/${p.id}`}>Več o pasmi</Button>
          </div>
        </div>
      </article>

      <Section title="Ostale primerne pasme">
        <div className="grid grid--4">
          {ostali.slice(0, 8).map((r, i) => (
            <BreedCard key={r.pasma.id} pasma={r.pasma} odstotek={r.odstotek} uvrstitev={i + 2} besedilo={r.prednosti[0]} />
          ))}
        </div>
      </Section>

      <Section title="Najmanj primerne">
        <div className="grid">
          {lestvica.slice(-3).reverse().map((r) => (
            <BreedCard key={r.pasma.id} pasma={r.pasma} odstotek={r.odstotek} besedilo={r.opozorila[0]} />
          ))}
        </div>
      </Section>

      <div className="hero-actions center mt-lg">
        <Button to="/kviz">Ponovi kviz</Button>
        <Button to="/pasme" variant="ghost">Vse pasme</Button>
      </div>
    </>
  );
}
