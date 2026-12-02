import { useState } from "react";
import { useParams } from "react-router";
import { pasme } from "../data/pasme";
import { kategorije, oznakeLastnosti } from "../data/kategorije";
import PageHeader from "../components/PageHeader";
import InputField from "../components/InputField";
import SelectField from "../components/SelectField";
import Button from "../components/Button";
import FormMessage from "../components/FormMessage";
import EmptyState from "../components/EmptyState";

const prazniPodatki = {
  naziv: "",
  kategorija: "",
  izvor: "",
  teza: "",
  zivljenjskaDoba: "",
  slika: "",
  opis: "",
  lastnosti: { velikost: 3, ...Object.fromEntries(Object.keys(oznakeLastnosti).map((k) => [k, 3])) },
};

function preveri(p) {
  const napake = {};
  if (p.naziv.trim().length < 2) napake.naziv = "Vnesi ime pasme (vsaj 2 znaka).";
  if (!p.kategorija) napake.kategorija = "Izberi kategorijo.";
  if (!p.izvor.trim()) napake.izvor = "Vnesi državo izvora.";
  if (!p.teza.trim()) napake.teza = "Vnesi okvirno težo (npr. 10–15 kg).";
  if (p.slika && !/^https?:\/\/.+/.test(p.slika)) napake.slika = "Povezava mora začeti s http:// ali https://";
  if (p.opis.trim().length < 20) napake.opis = "Opis naj ima vsaj 20 znakov.";
  return napake;
}

// Notranji obrazec – ob menjavi pasme (key) se stanje ponastavi
function Obrazec({ obstojeca }) {
  const [podatki, setPodatki] = useState(obstojeca ?? prazniPodatki);
  const [napake, setNapake] = useState({});
  const [stanje, setStanje] = useState(null);

  const spremeni = (e) => setPodatki({ ...podatki, [e.target.name]: e.target.value });
  const spremeniLastnost = (kljuc) => (e) =>
    setPodatki({ ...podatki, lastnosti: { ...podatki.lastnosti, [kljuc]: Number(e.target.value) } });

  const oddaj = (e) => {
    e.preventDefault();
    const n = preveri(podatki);
    setNapake(n);
    if (Object.keys(n).length) document.getElementById(Object.keys(n)[0])?.focus();
    setStanje(Object.keys(n).length ? "napaka" : "uspeh");
  };

  return (
    <form className="form-card" onSubmit={oddaj} noValidate>
      {stanje === "napaka" && <FormMessage type="error">Obrazec vsebuje napake. Preveri označena polja.</FormMessage>}
      {stanje === "uspeh" && (
        <FormMessage type="success">
          Podatki so pravilni. Shranjevanje bo delovalo, ko bo aplikacija povezana z bazo.
        </FormMessage>
      )}

      <div className="form-grid">
        <InputField id="naziv" label="Ime pasme" required value={podatki.naziv} onChange={spremeni} error={napake.naziv} />
        <SelectField
          id="kategorija"
          label="Kategorija"
          required
          placeholder="Izberi kategorijo"
          options={kategorije.map((k) => ({ value: k.id, label: k.naziv }))}
          value={podatki.kategorija}
          onChange={spremeni}
          error={napake.kategorija}
        />
        <InputField id="izvor" label="Država izvora" required value={podatki.izvor} onChange={spremeni} error={napake.izvor} />
        <InputField id="teza" label="Teža" required placeholder="npr. 10–15 kg" value={podatki.teza} onChange={spremeni} error={napake.teza} />
        <InputField id="zivljenjskaDoba" label="Življenjska doba" placeholder="npr. 12–14 let" value={podatki.zivljenjskaDoba} onChange={spremeni} />
        <InputField
          id="slika"
          label="Povezava do slike"
          type="url"
          placeholder="https://"
          value={typeof podatki.slika === "string" && podatki.slika.startsWith("http") ? podatki.slika : ""}
          onChange={spremeni}
          error={napake.slika}
        />
        <div className="span-2">
          <InputField
            id="opis"
            label="Opis"
            as="textarea"
            required
            hint="Kratko opiši značaj in potrebe pasme."
            value={podatki.opis}
            onChange={spremeni}
            error={napake.opis}
          />
        </div>
      </div>

      <fieldset>
        <legend>Lastnosti (1–5)</legend>
        <div className="form-grid">
          {Object.entries({ velikost: "Velikost", ...oznakeLastnosti }).map(([kljuc, oznaka]) => (
            <InputField
              key={kljuc}
              id={`lastnost-${kljuc}`}
              label={`${oznaka}: ${podatki.lastnosti[kljuc]}`}
              type="range"
              min="1"
              max="5"
              value={podatki.lastnosti[kljuc]}
              onChange={spremeniLastnost(kljuc)}
            />
          ))}
        </div>
      </fieldset>

      <div className="form-actions">
        <Button type="submit">{obstojeca ? "Shrani spremembe" : "Dodaj pasmo"}</Button>
        <Button to={obstojeca ? `/pasme/${obstojeca.id}` : "/pasme"} variant="ghost">Prekliči</Button>
      </div>
    </form>
  );
}

export default function PasmaObrazec() {
  const { id } = useParams();
  const obstojeca = id ? pasme.find((p) => p.id === id) : null;

  if (id && !obstojeca) {
    return (
      <EmptyState naslov="Pasma ne obstaja" naslovniNivo={1}>
        <p>Pasme z oznako "{id}" ni v bazi, zato je ni mogoče urediti.</p>
        <Button to="/pasme">Nazaj na seznam</Button>
      </EmptyState>
    );
  }

  return (
    <>
      <PageHeader title={obstojeca ? `Uredi: ${obstojeca.naziv}` : "Dodaj novo pasmo"}>
        <p>Polja, označena z *, so obvezna.</p>
      </PageHeader>
      <Obrazec key={id ?? "nova"} obstojeca={obstojeca} />
    </>
  );
}
