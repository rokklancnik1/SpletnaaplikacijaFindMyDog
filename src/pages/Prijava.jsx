import { useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router";
import { useAuth } from "../context/konteksti";
import PageHeader from "../components/PageHeader";
import InputField from "../components/InputField";
import Button from "../components/Button";
import FormMessage from "../components/FormMessage";
import EmptyState from "../components/EmptyState";

export default function Prijava() {
  const { uporabnik, prijava, odjava } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [podatki, setPodatki] = useState({ email: "", geslo: "", zapomni: false });
  const [napake, setNapake] = useState({});
  const [sporocilo, setSporocilo] = useState(null);
  const [posiljam, setPosiljam] = useState(false);

  const spremeni = (e) => {
    const { name, value, type, checked } = e.target;
    setPodatki({ ...podatki, [name]: type === "checkbox" ? checked : value });
  };

  const oddaj = async (e) => {
    e.preventDefault();
    const n = {};
    if (!/^\S+@\S+\.\S+$/.test(podatki.email)) n.email = "Vnesi veljaven e-poštni naslov.";
    if (!podatki.geslo) n.geslo = "Vnesi geslo.";
    setNapake(n);
    if (Object.keys(n).length) {
      document.getElementById(Object.keys(n)[0])?.focus();
      return setSporocilo({ tip: "error", besedilo: "Prijava ni uspela. Preveri vnesene podatke." });
    }

    setPosiljam(true);
    try {
      await prijava({ email: podatki.email, geslo: podatki.geslo }, podatki.zapomni);
      navigate(location.state?.nazaj ?? "/");
    } catch (err) {
      setSporocilo({ tip: "error", besedilo: err.message });
      setPosiljam(false);
    }
  };

  if (uporabnik) {
    return (
      <EmptyState naslov="Prijavljen si" naslovniNivo={1}>
        <p>Prijavljen si kot <strong>{uporabnik.ime}</strong> ({uporabnik.email}).</p>
        <div className="hero-actions center">
          <Button to="/rezultati">Moji rezultati</Button>
          <Button variant="ghost" onClick={odjava}>Odjava</Button>
        </div>
      </EmptyState>
    );
  }

  return (
    <>
      <PageHeader title="Prijava" />
      <form className="form-card form-card--narrow" onSubmit={oddaj} noValidate>
        <nav className="auth-tabs" aria-label="Prijava ali registracija">
          <NavLink to="/prijava">Prijava</NavLink>
          <NavLink to="/registracija">Registracija</NavLink>
        </nav>

        <FormMessage type={sporocilo?.tip}>{sporocilo?.besedilo}</FormMessage>

        <InputField id="email" label="E-pošta" type="email" autoComplete="email" required value={podatki.email} onChange={spremeni} error={napake.email} />
        <InputField id="geslo" label="Geslo" type="password" autoComplete="current-password" required value={podatki.geslo} onChange={spremeni} error={napake.geslo} />

        <label className="checkbox" htmlFor="zapomni">
          <input id="zapomni" name="zapomni" type="checkbox" checked={podatki.zapomni} onChange={spremeni} />
          Zapomni si me
        </label>

        <div className="form-actions">
          <Button type="submit" block disabled={posiljam}>{posiljam ? "Prijavljam..." : "Prijava"}</Button>
        </div>
        <p className="form-footer">
          Še nimaš računa? <Link to="/registracija">Registriraj se</Link>
        </p>
      </form>
    </>
  );
}
