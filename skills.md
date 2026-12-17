# skills.md — Tonhalle Poster System

**Rosa Paula · ART 3041 A.I. for Designers · Fall 2026**
Reference: Josef Müller-Brockmann, Tonhalle Zürich concert poster (Extra-Konzert, Arthur Rubinstein, 1951)
Applies to: `07-poster-generator.html`

This file tells an AI how to design in the manner of the 1951 Tonhalle poster. Every rule below is a hard constraint. Every number is a value in the code. When a request conflicts with a rule, keep the rule and say which rule blocked the request.

---

## 1. From the reference to the rules

Each row links what I observed in the 1951 poster (Session 1) to the rule the tool enforces.

| Observed in the 1951 poster | Rule in the system |
|---|---|
| The image and the text are two separate zones: geometry above, type below | The page splits at the **type-zone line** (default y = 450 pt). Type never goes above it. Geometry may cross it, but is cut away around every text block (§5 Knockout) |
| One dark disc sits off-centre, upper right, as the visual "sound source" | One **hero shape** per motif, placed on an **anchor**. The default anchor is (310, 180) pt, the disc's position in the original |
| The shards are two-toned: a light face and a dark face meet along one ridge | Every shard = 2 triangles sharing a tip-to-tail ridge. One face in **Hero** colour, the other in **Accent** |
| The shards point mostly sideways, like sound travelling | Shard directions stay near horizontal |
| The type is flush left and ragged right; nothing is centred | `text-anchor="start"` on every line. No centred or justified text, ever |
| Two text columns are divided by one thin vertical rule | **Headline column + side column**, split on the 12-column grid. A 0.8 pt rule sits in the gutter between them |
| The names (conductor, soloist) are the largest type; the role labels sit small above them | **Label above name**: label at scale step 2, name at the headline step (default 7) |
| The programme (composer, then piece) is stacked in the narrow column | Composer at step 3, piece at step 2. Three pairs at most |
| Ticket and sponsor notes are the smallest type, at the very bottom | Small print at step 0, **hanging from the bottom baseline** (756 pt) and growing *upward* |
| The ground is a cool, flat slate; the colour range is narrow | 4-colour system (§6). One ground colour, no gradients |
| The disc has a stippled, printed texture | `#brockmann-grain` noise filter on the disc only. It is a screen effect and is removed from the clean export |

> Check this table against your own Session 1 analysis. Add any observation of yours that is missing, and the rule it produced.

### Mood: a vintage, space-age feel

The 1951 poster reminds me of *The Jetsons*: the optimistic, streamlined space-age look of the 1940s and 50s. It's vintage, but it looks forward. The grid and type stay strictly Swiss; this mood lives in the shapes, the texture and the colour.

| Where the mood shows | How |
|---|---|
| The disc | A grained, printed "moon" or planet, not a flat digital circle |
| The shards | Beveled two-tone wedges that read like jet wings, rocket fins or boomerangs, moving fast |
| The arcs | Concentric rings, like radio waves from a broadcast tower |
| The cantilevers | Floating slabs on a mast, like the cantilevered roofs of 1950s diner and space-age architecture |
| The colour | Muted, printed, mid-century colours. Slate and off-white like a lithograph; **Dusk Rose / Plum** is the most openly retro-futurist preset |

**Mood rules**
- MUST keep the look printed and vintage: flat colour plus grain.
- MUST NOT use neon, glows, chrome, glossy effects or modern gradients.
- Shapes stay geometric and streamlined. Warmth comes from texture and colour, never from decorating the type.

---

## 2. Canvas & grid (all values in pt; 72 pt = 1 in)

| Parameter | Value | Notes |
|---|---|---|
| Canvas | **612 × 792** | US Letter 8.5 × 11 in, portrait, `viewBox="0 0 612 792"` |
| Margins | **36** on all sides | Content area = 540 × 720 |
| Columns | **12** | |
| Gutter | **12** | |
| Column width | **34** | = (612 − 2·36 − 11·12) / 12 |
| Module (column + gutter) | **46** | x of column *i* = 36 + 46·*i* |
| Baseline unit | **3** | Every block anchor snaps to a multiple of 3 pt |
| Last baseline | **756** | = 792 − 36 |
| Type-zone line | **450** (range 402–522, step 6) | Where the type zone and the hairline rule begin |

**Column split.** The headline column spans *k* of the 12 columns (default **k = 7**, range 5–8):

- headline column width = 46·k − 12 → **310** at k = 7
- side column width = 46·(12 − k) − 12 → **218** at k = 7
- rule x = 36 + 46·k − 6 (the middle of the gutter) → **352** at k = 7
- **Mirror** swaps the columns (headlines on the right). The rule moves with the split.

**Rules**
- MUST snap every block position to the 3 pt baseline unit.
- MUST keep all text inside its column: a line that is too long shrinks to fit (single lines) or wraps (date, pieces, small print).
- MUST NOT place any text above the type-zone line.
- The grid overlay (cyan columns, 12 pt baseline lines, magenta type-zone line) is screen-only. It never appears in an export or a print.

---

## 3. Type scale & hierarchy

One modular scale drives every size:

```
size(n) = 8 pt × textScale × ratio^n
```

Defaults: **ratio = 1.25** (Major Third; options 1.200 and 1.333), **textScale = 0.82** (range 0.50–1.60), **headline step = 7** (range 5–9).

| Role | Step | Default size | Font |
|---|---|---|---|
| Small print: sponsor, tickets | 0 | 6.56 pt | Archivo Regular 400, as typed |
| Labels (Leitung, Solist, Klavier), date, pieces | 2 | 10.25 pt | Display font, ALL CAPS |
| Venue, composers | 3 | 12.81 pt | Display font, ALL CAPS |
| Floating tag (Extra-Konzert) | 4 | 16.02 pt | Display font, ALL CAPS |
| Headlines: conductor, soloist | 7 | 31.28 pt | Display font, ALL CAPS |

**Hierarchy rules**
- Both headlines are always the **same size**: the smaller of their two fitted sizes.
- All three labels share one size.
- Headline/label spacing is based on the font's real **cap height**, so a label never touches the name below it:
  - instrument label baseline = sponsor's first line − small size − 2 × headline cap height × leading
  - name above label: label baseline − label cap height − 0.35 × headline size × leading
  - label above name: name baseline − headline cap height − 0.45 × label size × leading
- **Headline column** is built *upward* from the sponsor note. If it would hit the tag, the whole stack shrinks in 5 % steps (down to 45 %) instead of overlapping.
- **Side column** hangs 42 pt below the tag. If the programme would hit the ticket note, the column first lifts, then shrinks in 5 % steps.
- Tag baseline = type-zone line + 0.75 × tag size + 24 → **486** at the defaults.

**Leading** (multiplier *ld*, default 1.00, range 0.65–1.65)
- Small print line step = size × 1.35 × ld
- Date / piece line step = size × 1.2 × ld
- Venue → date = venue size × 1.15 × ld; date → first composer = composer size × 2.8 × ld; composer → piece = composer size × 1.15 × ld; piece → next composer = composer size × 1.4 × ld

**Tracking**: one letter-spacing value for the whole poster (default −0.30, range −2.00 to +4.00).

**Case**: display type is converted to real capitals in the text itself (`toLocaleUpperCase('de-DE')`). Never use CSS `text-transform`. A switch offers "As Typed" instead. Small print always stays as typed.

---

## 4. Fonts

| Font | Use | Weights | PostScript name (for Illustrator) |
|---|---|---|---|
| **Anton** | Display, default | 400 | Anton-Regular |
| **Barlow Condensed** | Display option | 600 / 700 / 800 / 900 | BarlowCondensed-SemiBold / -Bold / -ExtraBold / -Black |
| **Archivo** | Display option (neo-grotesque) | 800 / 900 | Archivo-ExtraBold / Archivo-Black |
| **Archivo** | Small print, always | 400 | Archivo-Regular |

- Every poster font is embedded **once**, as base64 `@font-face` inside the SVG `<style id="svg-embedded-fonts">`. Lora is used only in the app's interface, never on the poster.
- The exported `font-family` lists the PostScript name first, then the family: `'Archivo-ExtraBold', 'Archivo', sans-serif`. Illustrator matches the first name; browsers fall through to the second.
- Neo-grotesque choice: Archivo is the closest free match to the Akzidenz-Grotesk spirit of the period. Anton and Barlow are condensed display alternatives.

---

## 5. Geometry (motifs)

| Mode | Hero shape | Description |
|---|---|---|
| `original` | disc r 41 + halo r 42.2 | The 1951 composition: grained disc + 9 two-tone shards at fixed offsets from the anchor |
| `tonhalle` | disc r 42 | Flat disc with a 3 pt offset shadow + 6 rotated triangular shards |
| `lissitzky` | circle r 72 | Circle struck by one large wedge + rotated bar + small wedge + dot |
| `moholy` | core r 56 | Two translucent beams (multiply / screen blend) through a core + offset inner circle |
| `arcs` | centre dot r 21 | 6 dashed rings, r 38–153 in steps of 23, dash 135/17, rotated −40° |
| `cantilever` | accent bar 135 × 32 | A 1.5 pt vertical mast (y 58–550) with 4 horizontal bars |

**Anchors** (rule-of-thirds positions): top-left (204, 264) · **top-right (310, 180), the original** · optical centre (306, 337) · bottom-left (204, 528) · bottom-right (408, 528).

**Geometry scale**: 0.30–2.20× (default 1.00), scaled around the anchor.

**Knockout** (on by default): the geometry layer is clipped around the bounding box of every text block plus 5 pt of padding, using one even-odd clip path. Shapes never collide with type. Turning it off allows deliberate Weingart-style collisions.

---

## 6. Colour

Four roles, nothing else: **Ground** (background) · **Hero** (light form, light shard faces) · **Accent** (dark form, disc, dark shard faces) · **Type** (all text and the rule).

| Preset | Ground | Hero | Accent | Type |
|---|---|---|---|---|
| Classic Tonhalle (default) | `#777c97` | `#eae6df` | `#181a20` | `#181a20` |
| Constructivist Stark | `#111215` | `#f5f3ed` | `#d62828` | `#ffffff` |
| Bauhaus Paper | `#efe8d8` | `#2c302e` | `#d49b35` | `#202124` |
| Dusk Rose / Plum | `#b78d8f` | `#f9f6f0` | `#42202f` | `#24131b` |

- No gradients and no extra colours. Translucency only in the Moholy beams.
- Palette from an uploaded image: k-means with k = 5 on a 48 × 48 thumbnail. Ground = largest cluster; Hero = highest contrast to the ground; Accent = most saturated of the rest; Type = whichever of Hero, Accent, near-black and near-white contrasts most with the ground.

---

## 7. Generative rules (Randomize)

Randomize changes the whole system, not just the motif:

- motif mode, anchor, geometry scale 0.75–1.35
- column split 5–8, mirror (30 % chance), type-zone line 402–516
- unless **Keep type settings** is ticked: font, scale ratio, headline step (5–7 for ratio 1.333, 6–8 otherwise), leading 0.90–1.15, tracking −0.6 to +0.6
- unless **Keep colors** is ticked: palette preset
- the content text and the text scale are never randomized

Every randomized result must still obey §2–§6. The rules hold even while the system is pushed, which is what keeps the output Swiss instead of generic.

---

## 8. Export rules

**Clean SVG (Illustrator, default)**
- every style is a plain SVG attribute: `font-family`, `font-weight`, `font-size`, `letter-spacing`, `fill`, `text-anchor`. No CSS classes, no `text-transform`.
- capitals are baked into the text; multi-line blocks are one `<text>` with `<tspan>` lines
- embedded fonts and the grain filter are removed; the grid overlay is never exported
- size 612 × 792. Layer ids (Illustrator layer names): `bg-plane`, `layer-image`, `layer-geometry`, `layer-rules`, `layer-typography`
- photo treatments (duotone, litho dither, grayscale) are baked into the image pixels, never SVG filters. Images are capped at 1600 px on the long side.

**Full-fidelity SVG** (clean box unticked, and "Open in New Tab"): fonts and grain embedded, so the file looks identical anywhere.

**Print / PDF:** `@page { size: 8.5in 11in; margin: 0 }`; the sidebar and grid overlay are hidden.

**PNG / JPG:** the full-fidelity SVG drawn to a canvas at 72, 150 or 300 dpi (300 dpi = 2550 × 3300 px).

**File names:** `concert-poster-8.5x11-[font]-[mode].svg`; PNG/JPG names add `-[dpi]dpi`.

---

## 9. Never

- centre or justify text
- place type above the type-zone line, or outside its column
- use gradients, drop shadows (other than the tonhalle disc's offset), or colours outside the four roles
- use neon, glows, chrome or glossy effects; the feel is printed and mid-century, not modern-digital
- use CSS `text-transform` or class-based styling in exported SVG
- let an uploaded image cover the type (images sit behind it: hero shape, image field or full bleed)
