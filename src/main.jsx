import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.jsx";
import PodatkiProvider from "./context/PodatkiProvider.jsx";
import AuthProvider from "./context/AuthProvider.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <PodatkiProvider>
          <App />
        </PodatkiProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
