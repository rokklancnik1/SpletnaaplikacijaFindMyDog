# FindMyDog

**FindMyDog** je spletna aplikacija, ki uporabniku pomaga najti pasmo psa, ki najbolje ustreza njegovemu načinu življenja.
Uporabnik odgovori na kratek kviz (bivanje, aktivnost, izkušnje, otroci, alergije …), aplikacija pa vsako pasmo primerja z
njegovim profilom, izračuna odstotek ujemanja in razloži, zakaj se pasma ujema ter na kaj mora biti pozoren.

Projekt je izdelan v okviru vaje 7 pri predmetu Spletne aplikacije (frontend). Podatki so zaenkrat testni in shranjeni v mapi
`src/data`, kasneje jih bo nadomestila baza.

## Ciljni uporabniki

- posamezniki in družine, ki razmišljajo o nakupu ali posvojitvi psa,
- prvi lastniki psov, ki ne vedo, katera pasma je primerna zanje,
- ljubitelji psov, ki želijo raziskovati in primerjati pasme,
- (kasneje) vzreditelji in zavetišča, ki bodo urejali podatke o pasmah.

## Načrtovane funkcionalnosti

- [x] kviz z 11 vprašanji o načinu življenja uporabnika
- [x] algoritem ujemanja, ki pasme razvrsti po odstotku ujemanja
- [x] prikaz rezultatov z razlogi (prednosti in opozorila)
- [x] atlas pasem z iskanjem, filtriranjem po kategoriji in velikosti ter razvrščanjem
- [x] stran s podrobnostmi pasme (lastnosti, podobne pasme)
- [x] obrazec za dodajanje in urejanje pasme z validacijo
- [x] obrazca za prijavo in registracijo z validacijo
- [ ] povezava z bazo podatkov (shranjevanje pasem in uporabnikov)
- [ ] prava prijava, registracija in uporabniške vloge
- [ ] shranjevanje zgodovine rezultatov kviza za prijavljene uporabnike
- [ ] priljubljene pasme in primerjava dveh pasem

## Strani

| Pot | Stran | Opis |
| --- | --- | --- |
| `/` | Domov | predstavitev aplikacije, izpostavljene pasme |
| `/pasme` | Seznam pasem | mreža kartic z iskanjem in filtri |
| `/pasme/:id` | Podrobnosti pasme | dinamična pot, podatki prek `useParams` |
| `/pasme/nova` | Dodajanje pasme | obrazec za novo pasmo |
| `/pasme/:id/uredi` | Urejanje pasme | obrazec, predizpolnjen s podatki pasme |
| `/kviz` | Kviz | vprašanja o načinu življenja |
| `/rezultati` | Rezultati | najbolj primerne pasme za uporabnika |
| `/prijava` | Prijava | obrazec za prijavo |
| `/registracija` | Registracija | obrazec za registracijo |
| `*` | 404 | stran za neobstoječe naslove |

## Struktura projekta

```
src/
├── assets/       # logotip in nadomestna slika
├── components/   # ponovno uporabne komponente (Button, BreedCard, InputField …)
├── data/         # testni podatki (pasme, kategorije, vprašanja)
├── layouts/      # skupna postavitev (Layout z glavo, nogo in Outlet)
├── pages/        # strani aplikacije
├── utils/        # algoritem ujemanja
├── App.jsx       # definicija poti (React Router)
├── main.jsx      # vstopna točka
└── index.css     # globalni slog s CSS spremenljivkami
```

## Tehnologije

- [React](https://react.dev/) + [Vite](https://vite.dev/)
- [React Router](https://reactrouter.com/) (deklarativni način)
- čisti CSS (CSS spremenljivke, mobile-first)
- [Oxlint](https://oxc.rs/) za preverjanje kode
- fotografije pasem: [Dog CEO API](https://dog.ceo/dog-api/)

## Namestitev in zagon

Potrebuješ [Node.js](https://nodejs.org/) (različica 20 ali novejša).

```bash
git clone <povezava-do-repozitorija>
cd FindMyDog-react
npm install
npm run dev
```

Aplikacija se nato odpre na naslovu, ki ga izpiše Vite (privzeto http://localhost:5173).

Ostali ukazi:

```bash
npm run lint      # preverjanje kode
npm run build     # produkcijska različica v mapi dist
npm run preview   # predogled produkcijske različice
```
