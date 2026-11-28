# KMŠ spletna stran – stanje in naslednji koraki

Posodobljeno: 22. 11. 2026.

## Narejene strani

| Pot | Opis | Podatki |
| --- | --- | --- |
| `/` | Domača stran (nespremenjena zasnova) | `data/*` |
| `/dogodki`, `/dogodki/[slug]` | Prihajajoči + arhiv, filter kategorij, podrobnosti | `data/events.ts` |
| `/projekti`, `/projekti/[slug]` | Asimetrična mreža, podrobnosti projekta | `data/projects.ts` |
| `/novice`, `/novice/[slug]` | Temen seznam z filtrom, članek | `data/news.ts` |
| `/clanstvo` | Pogoji, koraki, povezava na prijavnico | `data/membership.ts` |
| `/o-nas` | Zgodba, poslanstvo, sekcije, ekipa, struktura | `data/team.ts` |
| `/kontakt` | Kontaktni podatki + PROTOTIP obrazca | `data/site.ts` |

Vsi podatki so ločeni od prikaza; dostop je samo prek `src/lib/content.ts`, zato bo prehod
na Sanity omejen na to datoteko.

## Skupni gradniki (`src/components/ui`)

`PageHero`, `AnimatedHeading`, `Reveal`, `Band`, `StickerLabel`, `HandwrittenNote`,
`CTASection`, `ButtonLink`, `CategoryFilter` (+ `FilterItem`), `PolaroidFrame`.
Drugi: `EventRow`/`EventRowLink`, `NewsRow`/`NewsRowLink`, `ProjectTile`, `ProjectGrid`,
`TeamMemberCard`, `MembershipSteps`, `ContactForm`.

Žetoni barv so v `src/app/globals.css` (`--color-*`). Prehod med stranmi je CSS (`src/app/template.tsx`).

## Vsebina, ki jo je treba potrditi s KMŠ

1. **Kontakt:** telefon `040 985 088 (Urban Kavkler)` in uradne ure sta iz novejših podstrani
   (posodobljene 13. 10. 2026); starejše podstrani še kažejo `040 859 041 (Anja Hojsak)` in drugačne
   ure. Potrdi, kateri velja.
2. **Članarina in ugodnosti:** uradna stran ju ne navaja (obljublja »super ugodnosti«). Na strani
   `/clanstvo` je zato samo preverjen opis in primeri iz dogodkov. Dodaj po potrditvi.
3. **Ekipa:** imena in vloge so z uradne strani; po skupščini 26. 9. 2026 se je sestava morda
   spremenila. Fotografije so dodane za 6 od 8 oseb (Urban Kavkler in Jan Kolbič nimata slike);
   potrdi soglasje za uporabo portretov.
4. **Dogodki:** uradnih povezav (`sourceUrl`) ni; opisi dogodkov so napisani brez dodatnih trditev.
   `aFTeR`, `Furež`, `Gusar party` itd. imajo malo podatkov (ura/cena ni vpisana).
5. **Novice:** nekaj uradnih objav vsebuje tipkarske napake v letnicah (npr. rok kandidatur 2024
   v objavi iz 2026); uporabljena so samo skladna dejstva.
6. **Fotografije projektov** so z uradnih strani projektov; preveri avtorske pravice/ime avtorja.
7. **Domača stran:** razdelek »Ugodnosti članstva« še vsebuje vzorčne ugodnosti
   (`data/membership.ts`, `membershipBenefits`).

## Naslednji koraki

- **Kontaktni obrazec:** zdaj prototip (pripravi `mailto:`). Za pravo pošiljanje: strežniška akcija
  + e-poštna storitev (npr. Resend) in zaščita pred neželenimi sporočili.
- **CMS:** Sanity (glej analizo v pogovoru): shema `event`, `news`, `project`, `teamMember`;
  zamenjava `src/lib/content.ts` z GROQ poizvedbami in ISR z webhookom.
- **Samodejni dogodki:** WordPress končna točka `/wp-json/kms_events/v1/events` obstaja, a vsebuje
  samo 2017–2018; uporabna šele, če KMŠ obnovi uvoz.
- **Neuporabljene stare komponente** (lahko izbrišeš): `EventList`, `EventCard`, `NewsList`,
  `NewsCard`, `TeamList`, `PageIntro`, `MarqueeBanner`.
- **Dostopnost/preizkus:** ročni pregled s tipkovnico in bralnikom zaslona, Lighthouse.
