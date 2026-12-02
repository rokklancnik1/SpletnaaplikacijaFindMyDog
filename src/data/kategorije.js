// Kategorije pasem (kasneje tabela "kategorije" v bazi)
export const kategorije = [
  { id: "ovcarski", naziv: "Ovčarski in pastirski psi" },
  { id: "prinasalci", naziv: "Prinašalci, ptičarji in španjeli" },
  { id: "terierji", naziv: "Terierji" },
  { id: "druzabni", naziv: "Družabni psi" },
  { id: "lovski", naziv: "Lovski psi in hrti" },
  { id: "delovni", naziv: "Delovni psi in čuvaji" },
  { id: "spici", naziv: "Špici in nordijski psi" },
];

export const velikosti = [
  { id: "majhen", naziv: "Majhni (do ~10 kg)" },
  { id: "srednji", naziv: "Srednji (10–25 kg)" },
  { id: "velik", naziv: "Veliki (25 kg +)" },
];

// Oznake lastnosti za prikaz v stolpcih
export const oznakeLastnosti = {
  energija: "Energija",
  ucljivost: "Učljivost",
  otroci: "Z otroki",
  zivali: "Z drugimi živalmi",
  stanovanje: "Za stanovanje",
  samota: "Prenaša samoto",
  nega: "Zahtevnost nege",
  izpadanje: "Izpadanje dlake",
  lajanje: "Lajanje",
  cuvaj: "Čuvaj",
  zacetniki: "Za začetnike",
  ljubkovalnost: "Ljubkovalnost",
};
