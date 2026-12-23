import { Link } from "react-router";
import BreedImage from "./BreedImage";
import MatchRing from "./MatchRing";
import Tag from "./Tag";
import { usePodatki } from "../context/konteksti";

// Ponovno uporabna kartica pasme
export default function BreedCard({ pasma, odstotek, uvrstitev, besedilo }) {
  const { kategorije } = usePodatki();
  const kategorija = kategorije.find((k) => k.id === pasma.kategorija);

  return (
    <Link to={`/pasme/${pasma.id}`} className="card">
      <div className="card-img">
        <BreedImage src={pasma.slika} alt={`Pasma ${pasma.naziv}`} />
      </div>
      {uvrstitev && <span className="card-rank">#{uvrstitev}</span>}
      <div className="card-body">
        <div className="card-head">
          <h3>{pasma.naziv}</h3>
          {odstotek != null && <MatchRing odstotek={odstotek} size="sm" />}
        </div>
        <p className="card-text">{besedilo ?? pasma.opis}</p>
        <div className="tags">
          {kategorija && <Tag>{kategorija.naziv}</Tag>}
          <Tag>{pasma.teza}</Tag>
        </div>
      </div>
    </Link>
  );
}
