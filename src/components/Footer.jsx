import { Link } from "react-router";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <Logo />
          <p className="footer-text">
            Šolski projekt pri predmetu Spletne aplikacije. Ocene pasem so okvirne, vsak pes je drugačen.
          </p>
        </div>
        <nav aria-label="Povezave v nogi">
          <h2>Strani</h2>
          <ul>
            <li><Link to="/kviz">Kviz</Link></li>
            <li><Link to="/pasme">Pasme</Link></li>
            <li><Link to="/pasme/nova">Dodaj pasmo</Link></li>
          </ul>
        </nav>
        <nav aria-label="Račun">
          <h2>Račun</h2>
          <ul>
            <li><Link to="/prijava">Prijava</Link></li>
            <li><Link to="/registracija">Registracija</Link></li>
            <li><Link to="/rezultati">Moji rezultati</Link></li>
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        <p>FindMyDog, 2026</p>
      </div>
    </footer>
  );
}
