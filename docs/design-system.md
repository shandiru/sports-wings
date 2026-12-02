# Sports Wings design system

## Brand palette

The sampled source is `public/brand/original-2.jpg`. Downsampling and counting the most frequent non-black RGB pixels gives the two dominant gold samples below; the black field is the third dominant brand color.

| Token | Hex | RGB | Role |
| --- | --- | --- | --- |
| `--c1` | `#000000` | 0, 0, 0 | Main surface, dark text on gold |
| `--c2` | `#CE964B` | 206, 150, 75 | Structural gold: rules, labels, secondary panels |
| `--c3` | `#FEDD6C` | 254, 221, 108 | Light gold: primary text on black, highlight moments |

Use roughly 60% black, 30% warm gold, 10% light gold. Keep body text on black in `--c3`. Use black text on either gold surface. Do not place `--c2` text on `--c3` or the reverse; that pair does not meet AA. Product photography remains photographic and is subdued with a grayscale/sepia treatment.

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
- The ball is a single lazy Three.js chunk. It uses analytic lights, a seeded procedural leather texture, a tube seam, and raised stitch geometry. DPR is capped at 1.5; offscreen and hidden-tab renders pause. Reduced-motion, failed WebGL, and low-capability devices keep the CSS poster.
- Reduced motion disables smooth scrolling and scroll timelines and leaves all text, imagery, and the ball poster visible.

## Content and conversion rules

- Store-specific street address, phone, WhatsApp number, opening hours, and social profiles are not present in the live HTML or verified project data. Do not publish placeholder values or link to dummy accounts. The contact page uses the existing Colombo map search and shop category links.
- Maintain the existing route paths and catalog data. Existing catalog prices/specifications remain as currently supplied by the project and are not newly asserted by this redesign.
