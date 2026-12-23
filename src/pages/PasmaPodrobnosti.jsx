import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import { api } from "../api";
import { useAuth, usePodatki } from "../context/konteksti";
import { oznakeLastnosti } from "../data/kategorije";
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
  const navigate = useNavigate();
  const { pasme, kategorije, osvezi } = usePodatki();
  const { uporabnik } = useAuth();
  // stanje brisanja si zapomni, za katero pasmo velja, da ne ostane ob prehodu na drugo pasmo
  const [brisanje, setBrisanje] = useState({ id: null, korak: null, napaka: "" });
  const pasma = pasme.find((p) => p.id === id);

  if (!pasma) {
    return (
      <EmptyState naslov="Pasma ne obstaja" naslovniNivo={1}>
        <p>Pasme z oznako "{id}" ni v bazi.</p>
        <Button to="/pasme">Nazaj na seznam pasem</Button>
      </EmptyState>
    );
  }

  const b = brisanje.id === id ? brisanje : { korak: null, napaka: "" };
  const kategorija = kategorije.find((k) => k.id === pasma.kategorija);
  const odgovori = preberiOdgovore();
  const ujemanje = odgovori ? razvrstiPasme(odgovori, pasme).find((r) => r.pasma.id === pasma.id) : null;
  const podobne = pasme.filter((p) => p.kategorija === pasma.kategorija && p.id !== pasma.id).slice(0, 3);

  const izbrisi = async () => {
    setBrisanje({ id, korak: "poteka", napaka: "" });
    try {
      await api.izbrisiPasmo(id);
      await osvezi();
      navigate("/pasme", { replace: true });
    } catch (e) {
      setBrisanje({ id, korak: null, napaka: e.message });
    }
  };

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
          <BreedImage key={pasma.id} src={pasma.slika} alt={`Fotografija pasme ${pasma.naziv}`} eager />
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
            <div className="fact"><dt>Življenjska doba</dt><dd>{pasma.zivljenjskaDoba || "ni podatka"}</dd></div>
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

          {b.korak === "potrdi" ? (
            <div className="panel mt-sm" role="alertdialog" aria-labelledby="potrdi-brisanje">
              <p id="potrdi-brisanje"><strong>Res želiš izbrisati pasmo {pasma.naziv}?</strong> Tega ni mogoče razveljaviti.</p>
              <div className="detail-actions">
                <Button variant="danger" onClick={izbrisi}>Da, izbriši</Button>
                <Button variant="ghost" onClick={() => setBrisanje({ id, korak: null, napaka: "" })}>Prekliči</Button>
              </div>
            </div>
          ) : (
            <div className="detail-actions">
              <Button to={`/pasme/${pasma.id}/uredi`}>Uredi</Button>
              <Button
                variant="danger"
                disabled={b.korak === "poteka"}
                onClick={() =>
                  uporabnik
                    ? setBrisanje({ id, korak: "potrdi", napaka: "" })
                    : setBrisanje({ id, korak: null, napaka: "Za brisanje pasme se moraš prijaviti." })
                }
              >
                {b.korak === "poteka" ? "Brišem..." : "Izbriši"}
              </Button>
              <Button to="/pasme" variant="ghost">Nazaj</Button>
            </div>
          )}
          <div className="mt-sm">
            <FormMessage type="error">{b.napaka}</FormMessage>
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
