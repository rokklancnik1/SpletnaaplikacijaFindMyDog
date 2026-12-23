import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";
import EmptyState from "../components/EmptyState";
import Button from "../components/Button";
import { usePodatki } from "../context/konteksti";

export default function Layout() {
  const { nalaganje, napaka, osvezi } = usePodatki();

  let vsebina = <Outlet />;
  if (nalaganje) {
    vsebina = (
      <section className="loading" aria-live="polite">
        <span className="spinner" aria-hidden="true" />
        <p>Nalagam podatke iz baze...</p>
      </section>
    );
  } else if (napaka) {
    vsebina = (
      <EmptyState naslov="Podatkov ni bilo mogoče naložiti" naslovniNivo={1}>
        <p>{napaka}</p>
        <Button onClick={osvezi}>Poskusi znova</Button>
      </EmptyState>
    );
  }

  return (
    <div className="layout">
      <a className="skip-link" href="#vsebina">Preskoči na vsebino</a>
      <ScrollToTop />
      <Header />
      <main id="vsebina" className="container" tabIndex={-1}>
        {vsebina}
      </main>
      <Footer />
    </div>
  );
}
