import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router";
import { vprasanja } from "../data/vprasanja";
import { razvrstiPasme, shraniOdgovore } from "../utils/ujemanje";
import { api } from "../api";
import { useAuth, usePodatki } from "../context/konteksti";
import ProgressBar from "../components/ProgressBar";
import QuizOption from "../components/QuizOption";
import Button from "../components/Button";

export default function Kviz() {
  const [odgovori, setOdgovori] = useState({});
  const [indeks, setIndeks] = useState(0);
  const [nalaganje, setNalaganje] = useState(false);
  const casovnik = useRef(null);
  const navigate = useNavigate();
  const { uporabnik } = useAuth();
  const { pasme } = usePodatki();

  // prijavljenemu uporabniku rezultat shranimo še v bazo (tabela rezultati)
  const shraniVBazo = (odg) => {
    if (!uporabnik) return;
    const [prva] = razvrstiPasme(odg, pasme);
    api.shraniRezultat({ odgovori: odg, pasmaId: prva?.pasma.id, odstotek: prva?.odstotek }).catch(() => {});
  };

  const vprasanje = vprasanja[indeks];

  const izberi = (i) => {
    const moznost = vprasanje.moznosti[i];
    if (!moznost || casovnik.current) return;
    const novi = { ...odgovori, [vprasanje.id]: moznost.v };
    setOdgovori(novi);

    casovnik.current = setTimeout(() => {
      casovnik.current = null;
      if (indeks < vprasanja.length - 1) {
        setIndeks(indeks + 1);
      } else {
        shraniOdgovore(novi);
        shraniVBazo(novi);
        setNalaganje(true);
        casovnik.current = setTimeout(() => navigate("/rezultati"), 700);
      }
    }, 280);
  };

  const nazaj = () => {
    if (indeks > 0 && !casovnik.current) setIndeks(indeks - 1);
  };

  // Bližnjice na tipkovnici: 1–4 za izbiro, Backspace za nazaj
  useEffect(() => {
    const ob = (e) => {
      if (e.target instanceof Element && e.target.closest("input, textarea, select")) return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (/^[1-4]$/.test(e.key)) izberi(Number(e.key) - 1);
      if (e.key === "Backspace") nazaj();
    };
    window.addEventListener("keydown", ob);
    return () => window.removeEventListener("keydown", ob);
  });

  // Počisti časovnik, če uporabnik zapusti stran
  useEffect(() => () => clearTimeout(casovnik.current), []);

  if (nalaganje) {
    return (
      <section className="loading" aria-live="polite">
        <span className="spinner" aria-hidden="true" />
        <h1>Računam rezultate...</h1>
      </section>
    );
  }

  return (
    <section className="quiz" aria-labelledby="vprasanje-naslov">
      <ProgressBar trenutno={indeks} skupaj={vprasanja.length} />
      <p className="quiz-count">
        Vprašanje {indeks + 1} od {vprasanja.length}
      </p>

      <div className="quiz-q" key={vprasanje.id}>
        <h1 id="vprasanje-naslov">
          {vprasanje.naslov}
        </h1>
        <p>{vprasanje.opis}</p>
        <div className="options" role="group" aria-labelledby="vprasanje-naslov">
          {vprasanje.moznosti.map((m, i) => (
            <QuizOption
              key={m.v}
              moznost={m}
              stevilka={i + 1}
              izbrana={odgovori[vprasanje.id] === m.v}
              onIzberi={() => izberi(i)}
            />
          ))}
        </div>
      </div>

      <div className="quiz-nav">
        <Button variant="ghost" onClick={nazaj} disabled={indeks === 0}>
          Nazaj
        </Button>
        <span className="quiz-hint">Odgovoriš lahko tudi s tipkami 1-4</span>
      </div>
    </section>
  );
}
