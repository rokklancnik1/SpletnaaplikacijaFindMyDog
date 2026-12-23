import { useState } from "react";
import placeholder from "../assets/pes-placeholder.svg";

// Slika pasme z nadomestno sliko, če se fotografija ne naloži
export default function BreedImage({ src, alt, className = "", eager = false }) {
  const [napaka, setNapaka] = useState(false);

  return (
    <img
      src={napaka || !src ? placeholder : src}
      alt={alt}
      className={className}
      loading={eager ? "eager" : "lazy"}
      onError={() => setNapaka(true)}
    />
  );
}
