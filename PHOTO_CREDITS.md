# Photo credits — sneat.app

Every photo here is free for commercial use with **no attribution required**
(Unsplash License or Pexels License). Credited anyway, because it costs nothing
and the photographers earned it.

Sources are recorded so a future edit can tell what a photo _is_ before deciding
whether it still fits — and so nobody has to re-litigate its licence.

## Rules for adding a photo

- Unsplash free tier or Pexels only. Unsplash+ looks free in search results and is not.
- Landscape, at least 1600 px wide (2400 px for a hero). Check after downloading.
- Ordinary life, not staged stock.
- Write alt text from the actual image, never from the search description.

## Homepage, pricing, privacy and terms

These pages are illustrated, not photographed, in the same look as sneat.family. The pictures are generated, not stock, so
they have no photographer to credit. The people in them are made up, and the
homepage says so under the hero.

| File                                               | Used on                                                              |
| -------------------------------------------------- | -------------------------------------------------------------------- |
| `src/assets/illustrations/app-hero.webp`           | Homepage hero; default share card (`scripts/make-og.mjs`)            |
| `src/assets/illustrations/app-chaos.webp`          | Homepage, "your life is just full"                                   |
| `src/assets/illustrations/app-screwdriver.webp`    | Homepage scene: Borrow & lend                                        |
| `src/assets/illustrations/app-birthday.webp`       | Homepage scene: When things happen (phone shows a simplified screen) |
| `src/assets/illustrations/app-renewal.webp`        | Homepage scene: Everything you own (phone shows a simplified screen) |
| `src/assets/illustrations/app-spine-calendar.webp` | Homepage spine card: Calendar                                        |
| `src/assets/illustrations/app-spine-contacts.webp` | Homepage spine card: Contacts                                        |
| `src/assets/illustrations/app-pricing.webp`        | Pricing hero                                                         |
| `src/assets/illustrations/app-privacy.webp`        | Privacy hero                                                         |
| `src/assets/illustrations/app-terms.webp`          | Terms hero                                                           |

The phone screens in two scenes are HTML (`src/components/AppScreen.astro`)
placed over a masked screen area (`public/img/*-screen-mask.png`), and the page
says they are simplified.

`home-scene-screwdriver.jpg` (Pexels
[1249610](https://www.pexels.com/photo/person-holding-dewalt-cordless-hand-drill-1249610/),
Bidvine) is still the Yardius module page photo. See the note in
`src/data/extensions.ts`.

## Extension pages

| File                 | Source   | Photo page                                                                                                               | Photographer               |
| -------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------ | -------------------------- |
| `ext-index.jpg`      | Unsplash | [vJsj-hgOEG0](https://unsplash.com/photos/vJsj-hgOEG0)                                                                   | Spencer Davis              |
| `ext-calendar.jpg`   | Unsplash | [di0pl_Y0X3k](https://unsplash.com/photos/di0pl_Y0X3k)                                                                   | Sable Flow                 |
| `ext-contacts.jpg`   | Unsplash | [PS7SeQ-LELY](https://unsplash.com/photos/PS7SeQ-LELY)                                                                   | Karl Hedin                 |
| `ext-remindius.jpg`  | Unsplash | [jE7qUnuu-Hc](https://unsplash.com/photos/jE7qUnuu-Hc)                                                                   | dianne clifford            |
| `ext-debtus.jpg`     | Pexels   | [36729506](https://www.pexels.com/photo/friends-enjoying-coffee-at-a-cozy-cafe-36729506/)                                | Vitaly Gariev              |
| `ext-eventius.jpg`   | Pexels   | [4992830](https://www.pexels.com/photo/unrecognizable-women-preparing-banquet-in-modern-apartment-4992830/)              | Rachel Claire              |
| `ext-listus.jpg`     | Unsplash | [C4FbCe4L_pw](https://unsplash.com/photos/C4FbCe4L_pw)                                                                   | Torbjørn Helgesen          |
| `ext-assetus.jpg`    | Pexels   | [35069740](https://www.pexels.com/photo/rustic-garage-with-tools-and-motorcycle-35069740/)                               | Daniil Ustinov             |
| `ext-documentus.jpg` | Pexels   | [7735632](https://www.pexels.com/photo/person-writing-on-white-paper-beside-clear-glass-mug-and-silver-macbook-7735632/) | Mikhail Nilov              |
| `ext-budgetus.jpg`   | Pexels   | [4968389](https://www.pexels.com/photo/silver-macbook-beside-cup-of-coffee-and-eyeglasses-4968389/)                      | Karola G (kaboompics.com)  |
| `ext-sizeus.jpg`     | Unsplash | [VdB1EHqEzX0](https://unsplash.com/photos/VdB1EHqEzX0)                                                                   | Mark Owen Wilkinson Hughes |
| `ext-trackus.jpg`    | Unsplash | [qAaNemcf_W0](https://unsplash.com/photos/qAaNemcf_W0)                                                                   | Logan Gutierrez            |

Yardius has no `ext-yardius.jpg`: free-tier stock has no "handing a drill over a
fence" shot (~20 search angles, two agents). A warm but topically-silent
alternative — two people repotting a plant — was rejected and deleted, because a
pretty photo that says nothing about lending is worse than reusing the drill.

## Known weak spots

Recorded honestly rather than quietly tolerated:

- **`ext-calendar.jpg`** — good scene (a couple working out the week at a
  kitchen whiteboard), but the kitchen is a bit new-build-showroom and the
  overall cast is cooler than the palette wants.
- **`ext-remindius.jpg`** — the orange sticky note is on-palette, but the
  brushed-steel fridge behind it is cold.
- **`ext-assetus.jpg`** — a real, cluttered, amber-lit garage. Honest and
  entirely un-showroom, but leans darker and messier than "cosy".
- **`ext-trackus.jpg`** — a vintage car dashboard rather than the utility meter
  the lead story describes. Deliberate: free stock has no warm domestic meter
  (an agent checked; they're all cold industrial walls and graffiti). An
  analogue odometer is arguably the better image for "a number you keep an eye
  on" anyway, and it matches the mileage story — but it does read "classic car"
  more than "household admin".
- **`ext-documentus.jpg`** — a clipboard with a genuine "Home Insurance Policy"
  form, which is exactly the subject, but it's a tidy desk flat-lay on pale
  whitewashed wood: cooler than the palette wants and slightly
  comparison-site-ish. The drawer-of-paperwork shot the story actually describes
  does not exist in free-tier stock in landscape (dozens of queries). The hero
  scrim mutes the cool cast; worth replacing if a warmer option turns up.
