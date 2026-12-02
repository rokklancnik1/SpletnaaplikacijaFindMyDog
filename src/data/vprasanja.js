// Vprašanja za kviz »Najdi svojega psa«
export const vprasanja = [
  { id: "dom", naslov: "Kje živiš?", opis: "Prostor močno vpliva na to, kateri pes bo srečen pri tebi.",
    moznosti: [
      { v: "stanovanje", oznaka: "Stanovanje", opis: "Blok ali mestno stanovanje brez vrta", znacka: "Stanovanje" },
      { v: "vrt", oznaka: "Hiša z manjšim vrtom", opis: "Nekaj zelenice za hitro igro", znacka: "Hiša z vrtom" },
      { v: "velik-vrt", oznaka: "Hiša z velikim vrtom", opis: "Veliko prostora za tekanje", znacka: "Velik vrt" },
      { v: "podezelje", oznaka: "Podeželje / kmetija", opis: "Polja, gozd, odprt prostor", znacka: "Podeželje" },
    ] },
  { id: "aktivnost", naslov: "Kako aktiven si?", opis: "Bodi iskren, pes bo želel slediti tvojemu ritmu.",
    moznosti: [
      { v: 1, oznaka: "Kavč je moj prijatelj", opis: "Kratki sprehodi okoli bloka", znacka: "Lagoden" },
      { v: 2, oznaka: "Zmerno aktiven", opis: "Vsakodnevni sprehodi, občasno izlet", znacka: "Zmerno aktiven" },
      { v: 3, oznaka: "Zelo aktiven", opis: "Pohodi, kolo, tek nekajkrat na teden", znacka: "Aktiven" },
      { v: 4, oznaka: "Športnik", opis: "Vsak dan tek, gore, agility", znacka: "Športnik" },
    ] },
  { id: "izkusnje", naslov: "Koliko izkušenj imaš s psi?", opis: "Nekatere pasme so zahtevnejše za vzgojo.",
    moznosti: [
      { v: "prvi", oznaka: "To bo moj prvi pes", opis: "Učim se sproti", znacka: "Prvi pes" },
      { v: "nekaj", oznaka: "Nekaj izkušenj", opis: "Pes je že bil v družini", znacka: "Nekaj izkušenj" },
      { v: "izkusen", oznaka: "Izkušen lastnik", opis: "Vzgoja in šolanje mi nista tuja", znacka: "Izkušen" },
    ] },
  { id: "otroci", naslov: "Ali so v gospodinjstvu otroci?", opis: "Ali pa pogosto prihajajo na obisk.",
    moznosti: [
      { v: "ne", oznaka: "Ne", opis: "Samo odrasli", znacka: "Brez otrok" },
      { v: "starejsi", oznaka: "Starejši otroci", opis: "Stari 7 let ali več", znacka: "Starejši otroci" },
      { v: "majhni", oznaka: "Majhni otroci", opis: "Mlajši od 7 let", znacka: "Majhni otroci" },
    ] },
  { id: "zivali", naslov: "Imaš že druge živali?", opis: "Nekateri psi radi delijo dom, drugi ne.",
    moznosti: [
      { v: "ne", oznaka: "Ne", opis: "Pes bo edini ljubljenček", znacka: null },
      { v: "pes", oznaka: "Da, psa", opis: "Iščem družbo obstoječemu psu", znacka: "Že ima psa" },
      { v: "druge", oznaka: "Mačko ali druge živali", opis: "Mačke, zajci, kokoši", znacka: "Druge živali" },
      { v: "morda", oznaka: "Morda kasneje", opis: "Ne izključujem", znacka: null },
    ] },
  { id: "samota", naslov: "Koliko časa bo pes sam doma?", opis: "V povprečnem delovnem dnevu.",
    moznosti: [
      { v: "redko", oznaka: "Skoraj nikoli", opis: "Delam od doma ali je vedno kdo doma", znacka: "Vedno kdo doma" },
      { v: "srednje", oznaka: "Do 4–6 ur", opis: "Nekaj ur na dan", znacka: "Sam do 6 ur" },
      { v: "dolgo", oznaka: "8 ur ali več", opis: "Polni delovnik izven doma", znacka: "Sam 8+ ur" },
    ] },
  { id: "velikost", naslov: "Kako velikega psa si želiš?", opis: "Od naročja do pravega medveda.",
    moznosti: [
      { v: "majhen", oznaka: "Majhnega", opis: "Do ~10 kg, prilega se v naročje", znacka: "Majhen pes" },
      { v: "srednji", oznaka: "Srednjega", opis: "Med 10 in 25 kg", znacka: "Srednji pes" },
      { v: "velik", oznaka: "Velikega", opis: "25 kg in več", znacka: "Velik pes" },
      { v: "vseeno", oznaka: "Vseeno mi je", opis: "Velikost ni pomembna", znacka: null },
    ] },
  { id: "dlaka", naslov: "Kako je z alergijami in dlako?", opis: "Nekatere pasme skoraj ne puščajo dlake.",
    moznosti: [
      { v: "alergija", oznaka: "Imam alergijo", opis: "Potrebujem pasmo, ki ne pušča dlake", znacka: "Alergija" },
      { v: "manj", oznaka: "Raje čim manj dlake", opis: "Ne maram sesanja vsak dan", znacka: "Malo dlake" },
      { v: "vseeno", oznaka: "Dlaka me ne moti", opis: "Dlaka je del paketa", znacka: null },
    ] },
  { id: "nega", naslov: "Koliko časa nameniš negi?", opis: "Česanje, kopanje, frizer",
    moznosti: [
      { v: "malo", oznaka: "Čim manj", opis: "Hitra krtača enkrat na teden", znacka: "Minimalna nega" },
      { v: "zmerno", oznaka: "Zmerno", opis: "Česanje nekajkrat na teden", znacka: null },
      { v: "rad", oznaka: "Uživam v negi", opis: "Tudi redni obiski pasjega frizerja", znacka: "Rad neguje" },
    ] },
  { id: "lajanje", naslov: "Kako pomembna je tišina?", opis: "Pomisli na sosede in tanke stene.",
    moznosti: [
      { v: "tiho", oznaka: "Zelo pomembna", opis: "Pes mora biti tih", znacka: "Tih pes" },
      { v: "malo", oznaka: "Malo lajanja je OK", opis: "Le da ne pretirava", znacka: null },
      { v: "vseeno", oznaka: "Ni važno", opis: "Naj se pes izrazi!", znacka: null },
    ] },
  { id: "namen", naslov: "Kaj ti je pri psu najpomembnejše?", opis: "Zadnje vprašanje, izberi glavno vlogo.",
    moznosti: [
      { v: "crkljanje", oznaka: "Ljubeč spremljevalec", opis: "Crkljanje in družba", znacka: "Spremljevalec" },
      { v: "druzina", oznaka: "Družinski pes", opis: "Prijatelj za vso družino", znacka: "Družinski pes" },
      { v: "sport", oznaka: "Športni partner", opis: "Tek, pohodi, šolanje, agility", znacka: "Šport" },
      { v: "cuvaj", oznaka: "Čuvaj", opis: "Varuje dom in družino", znacka: "Čuvaj" },
    ] },
];
