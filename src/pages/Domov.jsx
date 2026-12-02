import { pasme } from "../data/pasme";
import Button from "../components/Button";
import Section from "../components/Section";
import BreedCard from "../components/BreedCard";
import BreedImage from "../components/BreedImage";

const izpostavljene = ["labradorec", "francoski-buldog", "border-koli", "havanski-bison", "bernski-plansar", "kraski-ovcar"];

const koraki = [
  { naslov: "Odgovoriš na vprašanja", besedilo: "Kje živiš, koliko se gibaš, ali imaš otroke, alergije ipd." },
  { naslov: "Program primerja pasme", besedilo: "Vsaka pasma ima ocenjene lastnosti, ki jih primerjam s tvojimi odgovori." },
  { naslov: "Dobiš seznam", besedilo: "Pasme so razvrščene po ujemanju, zraven pa piše, kaj je dobro in na kaj paziti." },
];

export default function Domov() {
  const najdi = (id) => pasme.find((p) => p.id === id);
  const glavna = najdi("zlati-prinasalec");

  return (
    <>
      <section className="hero" aria-labelledby="hero-naslov">
        <div>
          <h1 id="hero-naslov">Kateri pes je pravi zate?</h1>
          <p>
            FindMyDog ti na podlagi kratkega kviza predlaga pasme psov, ki se ujemajo s tvojim načinom življenja. V bazi je
            trenutno {pasme.length} pasem.
          </p>
          <div className="hero-actions">
            <Button to="/kviz" size="lg">Začni kviz</Button>
            <Button to="/pasme" variant="ghost" size="lg">Poglej pasme</Button>
          </div>
        </div>
        <figure className="hero-img">
          <BreedImage src={glavna.slika} alt="Zlati prinašalec" eager />
          <figcaption>Zlati prinašalec, eden najbolj priljubljenih družinskih psov</figcaption>
        </figure>
      </section>

      <Section title="Kako deluje">
        <ol className="steps">
          {koraki.map((k, i) => (
            <li className="step" key={k.naslov}>
              <span className="step-st">{i + 1}</span>
              <h3>{k.naslov}</h3>
              <p>{k.besedilo}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Nekaj pasem iz baze">
        <div className="grid">
          {izpostavljene.map((id) => {
            const p = najdi(id);
            return <BreedCard key={p.id} pasma={p} />;
          })}
        </div>
        <p className="text-center mt">
          <Button to="/pasme" variant="ghost">Vse pasme</Button>
        </p>
      </Section>
    </>
  );
}
