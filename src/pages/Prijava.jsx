import { useState } from "react";
import { Link, NavLink } from "react-router";
import PageHeader from "../components/PageHeader";
import InputField from "../components/InputField";
import Button from "../components/Button";
import FormMessage from "../components/FormMessage";

export default function Prijava() {
  const [podatki, setPodatki] = useState({ email: "", geslo: "", zapomni: false });
  const [napake, setNapake] = useState({});
  const [sporocilo, setSporocilo] = useState(null);

  const spremeni = (e) => {
    const { name, value, type, checked } = e.target;
    setPodatki({ ...podatki, [name]: type === "checkbox" ? checked : value });
  };

  const oddaj = (e) => {
    e.preventDefault();
    const n = {};
    if (!/^\S+@\S+\.\S+$/.test(podatki.email)) n.email = "Vnesi veljaven e-poštni naslov.";
    if (podatki.geslo.length < 6) n.geslo = "Geslo mora imeti vsaj 6 znakov.";
    setNapake(n);
    if (Object.keys(n).length) document.getElementById(Object.keys(n)[0])?.focus();
    setSporocilo(
      Object.keys(n).length
        ? { tip: "error", besedilo: "Prijava ni uspela. Preveri vnesene podatke." }
        : { tip: "success", besedilo: "Podatki so pravilni. Prijava bo delovala po povezavi z bazo." },
    );
  };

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
          <Button type="submit" block>Prijava</Button>
        </div>
        <p className="form-footer">
          Še nimaš računa? <Link to="/registracija">Registriraj se</Link>
        </p>
      </form>
    </>
  );
}
