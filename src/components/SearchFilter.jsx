import InputField from "./InputField";
import SelectField from "./SelectField";
import { velikosti } from "../data/kategorije";
import { usePodatki } from "../context/konteksti";

// Iskanje in filtriranje seznama pasem
export default function SearchFilter({ filtri, onChange }) {
  const { kategorije } = usePodatki();
  const nastavi = (polje) => (e) => onChange({ ...filtri, [polje]: e.target.value });

  return (
    <div className="filters" role="search" aria-label="Iskanje in filtriranje pasem">
      <InputField
        id="iskanje"
        label="Išči pasmo"
        type="search"
        placeholder="npr. labradorec"
        value={filtri.iskanje}
        onChange={nastavi("iskanje")}
      />
      <SelectField
        id="kategorija"
        label="Kategorija"
        placeholder="Vse kategorije"
        options={kategorije.map((k) => ({ value: k.id, label: k.naziv }))}
        value={filtri.kategorija}
        onChange={nastavi("kategorija")}
      />
      <SelectField
        id="velikost"
        label="Velikost"
        placeholder="Vse velikosti"
        options={velikosti.map((v) => ({ value: v.id, label: v.naziv }))}
        value={filtri.velikost}
        onChange={nastavi("velikost")}
      />
      <SelectField
        id="razvrsti"
        label="Razvrsti po"
        options={[
          { value: "naziv", label: "Imenu (A–Ž)" },
          { value: "energija", label: "Energiji" },
          { value: "velikost", label: "Velikosti" },
        ]}
        value={filtri.razvrsti}
        onChange={nastavi("razvrsti")}
      />
    </div>
  );
}
