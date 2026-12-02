import { useState } from "react";
import { NavLink } from "react-router";
import Logo from "./Logo";
import Button from "./Button";

const povezave = [
  { to: "/", oznaka: "Domov", end: true },
  { to: "/pasme", oznaka: "Pasme", end: true },
  { to: "/pasme/nova", oznaka: "Dodaj pasmo" },
  { to: "/rezultati", oznaka: "Moji rezultati" },
  { to: "/prijava", oznaka: "Prijava" },
];

export default function Header() {
  const [odprt, setOdprt] = useState(false);
  const zapri = () => setOdprt(false);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Logo onClick={zapri} />

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={odprt}
          aria-controls="glavni-meni"
          aria-label={odprt ? "Zapri meni" : "Odpri meni"}
          onClick={() => setOdprt((o) => !o)}
        >
          <span />
          <span />
          <span />
        </button>

        <nav
          id="glavni-meni"
          className={`main-nav${odprt ? " odprt" : ""}`}
          aria-label="Glavna navigacija"
          onKeyDown={(e) => e.key === "Escape" && zapri()}
        >
          <ul>
            {povezave.map((p) => (
              <li key={p.to}>
                <NavLink to={p.to} end={p.end} className="nav-link" onClick={zapri}>
                  {p.oznaka}
                </NavLink>
              </li>
            ))}
          </ul>
          <Button to="/kviz" size="sm" onClick={zapri}>
            Reši kviz
          </Button>
        </nav>
      </div>
    </header>
  );
}
