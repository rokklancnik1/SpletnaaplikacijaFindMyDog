import { useEffect } from "react";
import { useLocation } from "react-router";

// Ob menjavi strani se pomakne na vrh
export default function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
