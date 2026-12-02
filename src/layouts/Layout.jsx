import { Outlet } from "react-router";
import Header from "../components/Header";
import Footer from "../components/Footer";
import ScrollToTop from "../components/ScrollToTop";

export default function Layout() {
  return (
    <div className="layout">
      <a className="skip-link" href="#vsebina">Preskoči na vsebino</a>
      <ScrollToTop />
      <Header />
      <main id="vsebina" className="container" tabIndex={-1}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
