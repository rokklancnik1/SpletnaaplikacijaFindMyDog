import { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router";
import { useAuth } from "../context/konteksti";
import PageHeader from "../components/PageHeader";
import InputField from "../components/InputField";
import Button from "../components/Button";
import FormMessage from "../components/FormMessage";

const prazno = { ime: "", email: "", geslo: "", ponoviGeslo: "", pogoji: false };

export default function Registracija() {
  const [podatki, setPodatki] = useState(prazno);
  const [napake, setNapake] = useState({});
  const [sporocilo, setSporocilo] = useState(null);
  const [posiljam, setPosiljam] = useState(false);
  const { registracija } = useAuth();
  const navigate = useNavigate();

  const spremeni = (e) => {
    const { name, value, type, checked } = e.target;
    setPodatki({ ...podatki, [name]: type === "checkbox" ? checked : value });
  };

  const oddaj = async (e) => {
    e.preventDefault();
    const n = {};
    if (podatki.ime.trim().length < 2) n.ime = "Vnesi svoje ime.";
    if (!/^\S+@\S+\.\S+$/.test(podatki.email)) n.email = "Vnesi veljaven e-poštni naslov.";
    if (podatki.geslo.length < 8) n.geslo = "Geslo mora imeti vsaj 8 znakov.";
    if (podatki.ponoviGeslo !== podatki.geslo || !podatki.ponoviGeslo) n.ponoviGeslo = "Gesli se ne ujemata.";
    if (!podatki.pogoji) n.pogoji = "Za registracijo moraš sprejeti pogoje uporabe.";
    const prikaziNapake = (napake, besedilo) => {
      setNapake(napake);
      setSporocilo({ tip: "error", besedilo });
      const prvo = Object.keys(napake)[0];
      if (prvo) document.getElementById(prvo)?.focus();
    };
    if (Object.keys(n).length) return prikaziNapake(n, "Registracija ni uspela. Popravi označena polja.");

    setNapake({});
    setPosiljam(true);
    try {
      await registracija({ ime: podatki.ime.trim(), email: podatki.email, geslo: podatki.geslo });
      navigate("/");
    } catch (err) {
      // npr. e-poštni naslov je že zaseden
      prikaziNapake(err.napake ?? {}, err.message);
      setPosiljam(false);
    }
  };

  return (
    <>
      <PageHeader title="Registracija" />
      <form className="form-card form-card--narrow" onSubmit={oddaj} noValidate>
        <nav className="auth-tabs" aria-label="Prijava ali registracija">
          <NavLink to="/prijava">Prijava</NavLink>
          <NavLink to="/registracija">Registracija</NavLink>
        </nav>

        <FormMessage type={sporocilo?.tip}>{sporocilo?.besedilo}</FormMessage>

        <InputField id="ime" label="Ime in priimek" autoComplete="name" required value={podatki.ime} onChange={spremeni} error={napake.ime} />
        <InputField id="email" label="E-pošta" type="email" autoComplete="email" required value={podatki.email} onChange={spremeni} error={napake.email} />
        <InputField id="geslo" label="Geslo" type="password" autoComplete="new-password" required hint="Vsaj 8 znakov." value={podatki.geslo} onChange={spremeni} error={napake.geslo} />
        <InputField id="ponoviGeslo" label="Ponovi geslo" type="password" autoComplete="new-password" required value={podatki.ponoviGeslo} onChange={spremeni} error={napake.ponoviGeslo} />

        <label className="checkbox" htmlFor="pogoji">
          <input
            id="pogoji"
            name="pogoji"
            type="checkbox"
            checked={podatki.pogoji}
            onChange={spremeni}
            aria-invalid={napake.pogoji ? true : undefined}
            aria-describedby="pogoji-napaka"
          />
          Strinjam se s pogoji uporabe in varstvom osebnih podatkov.
        </label>
        <span id="pogoji-napaka" className="field-error" aria-live="polite">{napake.pogoji}</span>

        <div className="form-actions">
          <Button type="submit" block disabled={posiljam}>{posiljam ? "Ustvarjam račun..." : "Ustvari račun"}</Button>
        </div>
        <p className="form-footer">
          Že imaš račun? <Link to="/prijava">Prijavi se</Link>
        </p>
      </form>
    </>
  );
}
