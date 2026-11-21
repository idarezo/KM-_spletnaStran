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
└── app/
    ├── layout.tsx        # korenski layout
    ├── page.tsx          # domača stran
    ├── page.module.css   # slogi domače strani
    └── globals.css       # reset in skupni slogi
```

Za uvoze je nastavljen alias `@/*` → `src/*`.
