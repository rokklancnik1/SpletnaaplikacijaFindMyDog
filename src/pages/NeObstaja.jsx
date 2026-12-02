import { useLocation } from "react-router";
import Button from "../components/Button";

export default function NeObstaja() {
  const { pathname } = useLocation();

  return (
    <section className="empty" aria-labelledby="naslov-404">
      <p className="big-404" aria-hidden="true">404</p>
      <h1 id="naslov-404">Stran ne obstaja</h1>
      <p>
        Naslov <code>{pathname}</code> ne obstaja.
      </p>
      <div className="hero-actions center">
        <Button to="/">Na domačo stran</Button>
        <Button to="/pasme" variant="ghost">Pasme</Button>
      </div>
    </section>
  );
}
