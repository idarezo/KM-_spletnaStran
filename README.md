# Klub mariborskih študentov (KMŠ) – spletna stran

Spletna stran študentske organizacije Klub mariborskih študentov iz Maribora. Projekt je v zgodnji fazi (spletna stran v pripravi).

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
├── data/           # lokalni VZORČNI podatki (placeholderji, ne prava vsebina)
├── lib/            # content.ts (dostop do vsebine), formatDate.ts
└── types/          # TypeScript tipi vsebine
```

Strani in komponente berejo vsebino samo prek `src/lib/content.ts`, zato bo
zamenjava lokalnih podatkov s Sanity CMS omejena na to datoteko.
Vsa trenutna vsebina je vzorčna in označena kot placeholder.

Za uvoze je nastavljen alias `@/*` → `src/*`.
