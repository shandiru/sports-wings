# Sports Wings design system

## Brand palette

The sampled source is `public/brand/original-2.jpg`. Downsampling and counting the most frequent non-black RGB pixels gives the two dominant gold samples below; the black field is the third dominant brand color.

| Token | Hex | RGB | Role |
| --- | --- | --- | --- |
| `--c-black` | `#000000` | 0, 0, 0 | Main surface, dark text on gold |
| `--c-gold` | `#CE964B` | 206, 150, 75 | Structural gold: rules, labels, secondary panels |
| `--c-yellow` | `#FEDD6C` | 254, 221, 108 | Light gold: primary text on black, highlight moments |

Use roughly 60% black, 30% warm gold, 10% light gold. Keep body text on black in `--c-yellow`. Use black text on either gold surface. Do not place `--c-gold` text on `--c-yellow` or the reverse; that pair does not meet AA. Legacy `--c1`, `--c2`, and `--c3` aliases remain for existing components. Product photography uses a consistent grayscale and gold tint.

### Contrast (WCAG 2.2)

Ratios use the unmodified source hex values. Body text requires 4.5:1; large text and controls require 3:1.

| Text | Surface | Contrast | Use |
| --- | --- | ---: | --- |
| `#FEDD6C` | `#000000` | 15.77:1 | Body and display text; passes AA/AAA |
| `#CE964B` | `#000000` | 8.09:1 | Labels, rules, text; passes AA/AAA |
| `#000000` | `#FEDD6C` | 15.77:1 | Text on light-gold panels; passes AA/AAA |
| `#000000` | `#CE964B` | 8.09:1 | Text on gold buttons/panels; passes AA/AAA |
| `#FEDD6C` | `#CE964B` | 1.95:1 | Do not use as a text pair |
| `#CE964B` | `#FEDD6C` | 1.95:1 | Do not use as a text pair |

## Typography

- Display: Barlow Condensed 700, self-hosted, Latin-subset WOFF2 font. Used for sport-led headlines and product-family labels.
- Text: Source Sans 3 400, self-hosted, Latin-subset WOFF2 font. Used for body copy, navigation, and controls.
- Type scale: display 80–200 px (`clamp` by viewport), section headings 64–128 px, card titles 30–54 px, body 16–19 px, metadata 10–12 px.
- Fonts use `font-display: swap`; the two used files are preloaded.

## Space and layout

- Content width: 1320 px maximum; 20 px mobile and 24 px tablet/desktop gutters.
- Section spacing: 76–145 px; mobile vertical rhythm may reduce to 76 px.
- Product imagery carries the category identity. Use asymmetrical compositions, index marks, seam-like rules, and restrained corner cuts. Avoid repeated rounded cards and decorative icon rows.
- Controls have a 44 px minimum target. Focus uses a visible 2 px light-gold outline with a 4 px offset.

## Motion

- `--ease-editorial`: cubic-bezier(0.22, 1, 0.36, 1) for entrance and image reveals.
- `--ease-tactile`: ease-out, 180–260 ms for hover/focus feedback.
- Scroll smoothing: Lenis is driven by the GSAP ticker once; ScrollTrigger updates on Lenis scroll. Native touch scroll remains enabled.
- The persistent scene is a lazy Three.js chunk. It uses a seeded leather texture, ball seam and stitches, and a procedural bat with a wrapped grip. DPR is capped at 1.35; inactive sections and hidden tabs pause rendering. Reduced-motion, failed WebGL, and low-capability devices keep the CSS poster.
- Reduced motion disables smooth scrolling and scroll timelines and leaves all text, imagery, and the ball poster visible.

## Content and conversion rules

- Store-specific street address, phone, WhatsApp number, opening hours, and social profiles are not present in the live HTML or verified project data. Do not publish placeholder values or link to dummy accounts. The contact page uses the existing Colombo map search and shop category links.
- Maintain the existing route paths and catalog data. Existing catalog prices/specifications remain as currently supplied by the project and are not newly asserted by this redesign.
