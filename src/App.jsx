import { Routes, Route } from "react-router";
import Layout from "./layouts/Layout";
import Domov from "./pages/Domov";
import Pasme from "./pages/Pasme";
import PasmaPodrobnosti from "./pages/PasmaPodrobnosti";
import PasmaObrazec from "./pages/PasmaObrazec";
import Kviz from "./pages/Kviz";
import Rezultati from "./pages/Rezultati";
import Prijava from "./pages/Prijava";
import Registracija from "./pages/Registracija";
import NeObstaja from "./pages/NeObstaja";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Domov />} />
        <Route path="pasme" element={<Pasme />} />
        <Route path="pasme/nova" element={<PasmaObrazec />} />
        <Route path="pasme/:id" element={<PasmaPodrobnosti />} />
        <Route path="pasme/:id/uredi" element={<PasmaObrazec />} />
        <Route path="kviz" element={<Kviz />} />
        <Route path="rezultati" element={<Rezultati />} />
        <Route path="prijava" element={<Prijava />} />
        <Route path="registracija" element={<Registracija />} />
        <Route path="*" element={<NeObstaja />} />
      </Route>
    </Routes>
  );
}
