# FindMyDog

FindMyDog je spletna aplikacija, ki pomaga izbrati pasmo psa glede na način življenja. Uporabnik reši
kratek kviz (bivanje, aktivnost, izkušnje, otroci, alergije ipd.), aplikacija pa vsako pasmo primerja
z njegovimi odgovori, izračuna odstotek ujemanja in izpiše, kaj se ujema in na kaj mora biti pozoren.

Projekt je izdelan pri predmetu Spletne aplikacije. Frontend je narejen v Reactu, backend pa je
Express strežnik z bazo SQLite, v kateri je 164 pasem, uporabniki in rezultati kvizov.

![Domača stran](docs/slike/01-domov.jpg)

Podrobnejša dokumentacija (baza in tabele, REST API, prijava, komponente, algoritem, dostopnost,
testiranje, posnetki zaslona) je v **[docs/DOKUMENTACIJA.md](docs/DOKUMENTACIJA.md)**.

## Ciljni uporabniki

- posamezniki in družine, ki razmišljajo o nakupu ali posvojitvi psa,
- prvi lastniki psov, ki ne vedo, katera pasma je primerna zanje,
- ljubitelji psov, ki želijo pregledati in primerjati pasme,
- kasneje tudi vzreditelji in zavetišča, ki bodo urejali podatke o pasmah.

## Funkcionalnosti

Narejeno:

- [x] kviz z 11 vprašanji o načinu življenja
- [x] algoritem ujemanja, ki pasme razvrsti po odstotku ujemanja
- [x] rezultati s prednostmi in opozorili za vsako pasmo
- [x] seznam 164 pasem z iskanjem, filtrom po kategoriji in velikosti ter razvrščanjem (poizvedba na bazo)
- [x] stran s podrobnostmi pasme (lastnosti, podobne pasme)
- [x] baza podatkov SQLite in REST API (Express)
- [x] dodajanje, urejanje in brisanje pasem (shrani se v bazo)
- [x] registracija in prijava (zgoščena gesla, seje z žetonom)
- [x] shranjevanje rezultatov kviza in zgodovina kvizov za prijavljene uporabnike

Načrtovano:

- [ ] administratorska vloga (samo administrator ureja in briše pasme)
- [ ] priljubljene pasme in primerjava dveh pasem
- [ ] nalaganje lastnih fotografij

## Strani

| Pot | Stran | Opis |
| --- | --- | --- |
| `/` | Domov | predstavitev aplikacije, nekaj pasem iz baze |
| `/pasme` | Seznam pasem | mreža kartic z iskanjem in filtri |
| `/pasme/:id` | Podrobnosti pasme | dinamična pot, urejanje in brisanje |
| `/pasme/nova` | Dodajanje pasme | obrazec za novo pasmo (samo prijavljeni) |
| `/pasme/:id/uredi` | Urejanje pasme | obrazec, izpolnjen s podatki pasme (samo prijavljeni) |
| `/kviz` | Kviz | vprašanja o načinu življenja |
| `/rezultati` | Rezultati | najbolj in najmanj primerne pasme, zgodovina kvizov |
| `/prijava` | Prijava | obrazec za prijavo |
| `/registracija` | Registracija | obrazec za registracijo |
| `*` | 404 | stran za neobstoječe naslove |

## Struktura projekta

```
server/           backend
├── index.js      Express strežnik in REST API
├── db.js         povezava z bazo in tabele
├── avtentikacija.js  gesla in seje
└── seed/         začetni podatki za bazo (pasme, kategorije)
src/              frontend
├── api.js        zahteve na strežnik
├── context/      globalno stanje (podatki iz baze, prijavljeni uporabnik)
├── components/   komponente (Button, BreedCard, InputField, Header ...)
├── data/         vprašanja kviza in oznake za prikaz
├── layouts/      skupna postavitev (Layout z glavo, nogo in Outlet)
├── pages/        strani aplikacije
├── utils/        algoritem ujemanja
├── App.jsx       poti (React Router)
└── index.css     slog s CSS spremenljivkami
baza/             datoteka z bazo (ustvari se ob prvem zagonu)
docs/             dokumentacija in posnetki zaslona
```

## Tehnologije

- [React](https://react.dev/) in [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) (deklarativni način)
- [Express](https://expressjs.com/) in [Node.js](https://nodejs.org/)
- SQLite, vgrajen v Node.js (`node:sqlite`), brez dodatne namestitve
- CSS s spremenljivkami, pristop mobile-first
- [Oxlint](https://oxc.rs/) za preverjanje kode
- fotografije pasem: [Dog CEO API](https://dog.ceo/dog-api/)

## Namestitev in zagon

Potrebuješ [Node.js](https://nodejs.org/) različice **22.13 ali novejše** (priporočena 24), ker
ima vgrajen SQLite. Drugih programov ali baze ni treba namestiti.

```bash
git clone https://github.com/rokklancnik1/SpletnaaplikacijaFindMyDog.git
cd SpletnaaplikacijaFindMyDog
npm install
npm run dev
```

`npm run dev` hkrati zažene strežnik z API-jem (http://localhost:3001) in spletno stran
(http://localhost:5173). Odpri http://localhost:5173. Ob prvem zagonu se v mapi `baza/` ustvari
baza in se napolni s 164 pasmami.

Brez Gita: na GitHubu klikni **Code → Download ZIP**, ZIP razširi, v mapi odpri terminal in zaženi
`npm install` ter `npm run dev`.

Ostali ukazi:

```bash
npm run lint      # preverjanje kode
npm run build     # produkcijska različica v mapi dist
npm start         # samo strežnik; po npm run build postreže tudi aplikacijo na http://localhost:3001
npm run db:reset  # pasme in kategorije ponastavi na začetno stanje
```

## Avtor

[rokklancnik1](https://github.com/rokklancnik1)
