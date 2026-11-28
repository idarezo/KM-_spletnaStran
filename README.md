# Klub mariborskih študentov (KMŠ) – spletna stran

Spletna stran študentske organizacije Klub mariborskih študentov iz Maribora. Vse strani so narejene
(domov, dogodki, projekti, novice, članstvo, o nas, kontakt); stanje, vsebina za potrditev in
naslednji koraki so v [docs/NEXT_STEPS.md](docs/NEXT_STEPS.md).

## Tehnologije

- [Next.js](https://nextjs.org/) (App Router)
- React
- TypeScript
- CSS Modules (+ minimalen globalni CSS za reset)
- ESLint
- npm

## Zahteve

- Node.js 20.9 ali novejši
- npm

## Zagon

```bash
npm install     # namestitev odvisnosti
npm run dev     # razvojni strežnik na http://localhost:3000
```

## Skripte

| Ukaz            | Opis                          |
| --------------- | ----------------------------- |
| `npm run dev`   | razvojni strežnik             |
| `npm run build` | produkcijska izgradnja        |
| `npm run start` | zagon produkcijske izgradnje  |
| `npm run lint`  | preverjanje kode z ESLint     |

## Struktura

```
src/
├── app/            # poti (App Router): /, /dogodki, /projekti, /novice,
│                   #   /clanstvo, /o-nas, /kontakt + [slug] za dogodke, projekte, novice
├── components/     # ponovno uporabne komponente (layout, ui, home, events, projects, news, team, membership)
├── data/           # lokalni podatki (dogodki, projekti, novice, ekipa …); kar še ni preverjeno, je označeno
├── lib/            # content.ts (dostop do vsebine), formatDate.ts, eventStatus.ts
└── types/          # TypeScript tipi vsebine
```

Strani in komponente berejo vsebino samo prek `src/lib/content.ts`, zato bo
zamenjava lokalnih podatkov s Sanity CMS omejena na to datoteko.
Vsebina je povzeta po uradni strani https://www.klub-kms.si/ (viri so v komentarjih podatkovnih datotek).
Domača stran ima nekaj vzorčnih ugodnosti članstva (glej docs/NEXT_STEPS.md).

Za uvoze je nastavljen alias `@/*` → `src/*`.
