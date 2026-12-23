import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router";
import { vprasanja } from "../data/vprasanja";
import { oznakeLastnosti } from "../data/kategorije";
import { preberiOdgovore, razvrstiPasme, shraniOdgovore } from "../utils/ujemanje";
import { api } from "../api";
import { useAuth, usePodatki } from "../context/konteksti";
import PageHeader from "../components/PageHeader";
import Section from "../components/Section";
import BreedCard from "../components/BreedCard";
import BreedImage from "../components/BreedImage";
import MatchRing from "../components/MatchRing";
import StatBar from "../components/StatBar";
import Tag from "../components/Tag";
import Button from "../components/Button";
import EmptyState from "../components/EmptyState";
import FormMessage from "../components/FormMessage";

const prikazaneLastnosti = ["energija", "ucljivost", "otroci", "stanovanje", "nega", "izpadanje"];

const datum = (d) =>
  new Date(d.replace(" ", "T") + "Z").toLocaleString("sl-SI", { dateStyle: "medium", timeStyle: "short" });

// Zgodovina kvizov prijavljenega uporabnika (iz tabele rezultati)
function Zgodovina({ onPrikazi }) {
  const [zgodovina, setZgodovina] = useState(null);
  const [napaka, setNapaka] = useState("");

  useEffect(() => {
    api.rezultati().then(setZgodovina).catch((e) => setNapaka(e.message));
  }, []);

  if (napaka) return <FormMessage type="error">{napaka}</FormMessage>;
  if (!zgodovina) return <p className="muted">Nalagam zgodovino...</p>;
  if (!zgodovina.length) return <p className="muted">V bazi še ni shranjenih kvizov.</p>;

  return (
    <ul className="zgodovina">
      {zgodovina.map((r) => (
        <li key={r.id}>
          <span className="muted">{datum(r.datum)}</span>
          <span>
            {r.pasma_id ? <Link to={`/pasme/${r.pasma_id}`}>{r.pasma_naziv}</Link> : "izbrisana pasma"}
            {r.odstotek != null && ` (${r.odstotek} %)`}
          </span>
          <Button size="sm" variant="ghost" onClick={() => onPrikazi(r.odgovori)}>Prikaži</Button>
        </li>
      ))}
    </ul>
  );
}

export default function Rezultati() {
  const { pasme } = usePodatki();
  const { uporabnik } = useAuth();
  const [odgovori, setOdgovori] = useState(preberiOdgovore);
  const lestvica = useMemo(() => (odgovori && pasme.length ? razvrstiPasme(odgovori, pasme) : []), [odgovori, pasme]);

  const prikazi = (o) => {
    shraniOdgovore(o);
    setOdgovori(o);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const zgodovina = uporabnik ? (
    <Section title="Moji prejšnji kvizi">
      <Zgodovina onPrikazi={prikazi} />
    </Section>
  ) : (
    <p className="text-center muted mt-lg">
      <Link to="/prijava" state={{ nazaj: "/rezultati" }}>Prijavi se</Link>, da se rezultati kvizov shranijo v bazo.
    </p>
  );

  if (!lestvica.length) {
    return (
      <>
        <EmptyState naslov="Ni še rezultatov" naslovniNivo={1}>
          <p>Rezultati se prikažejo, ko rešiš kviz.</p>
          <Button to="/kviz" size="lg">Začni kviz</Button>
        </EmptyState>
        {zgodovina}
      </>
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
          <BreedImage key={p.id} src={p.slika} alt={`Fotografija pasme ${p.naziv}`} eager />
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

      {zgodovina}
    </>
  );
}
