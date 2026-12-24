# Design

The single reference for how oaktek.org looks and behaves: colour, type, spacing,
alignment, components, motion, Arabic (right-to-left) rules and the checks a page
must pass. Token values live in `assets/css/style.css` `:root`; [theme.md](./theme.md)
keeps the full token table and contrast notes, [voice.md](./voice.md) covers wording.
If this file and the stylesheet disagree, the stylesheet wins and this file is wrong:
fix it in the same change.

## Principles

1. **Calm, premium, studio-grade.** Purple and gold chrome, lots of air, one idea per
   section, no decoration for its own sake.
2. **Products speak in their own colours, inside their own artwork only.** LootPick
   is neon green on near-black. Open Chord is espresso and amber. Site chrome stays
   purple and gold.
3. **Everything tappable is at least 44px**, and everything that moves respects
   `prefers-reduced-motion`.
4. **One shell, repeated exactly.** Nav, footer, head and consent snippet are
   identical on every page.
5. **Two languages, one design.** Arabic pages reuse the same CSS with `dir="rtl"`.
   Never fork a stylesheet for Arabic.

## Colour

Always the variable, never the raw value. A missing colour means add a token first.

| Token | Value | Use |
|---|---|---|
| `--purple` | `#321857` | Nav, heroes, footer. The brand colour |
| `--purple-light` | `#4a2578` | Hover and active on purple |
| `--gold` | `#D7A96B` | Primary buttons, eyebrows, focus ring, accents on purple |
| `--gold-text` | `#8A5A12` | Gold-toned text on light (5.6:1). Gold itself fails on white |
| `--gold-soft` | `rgba(215,169,107,.15)` | Soft gold fills |
| `--off-white` | `#fafaf7` | Default page background |
| `#fff` | white | Alternate section background, cards |
| `--text-dark` / `--text-muted` | `#1a1a1a` / `#5a5a5a` | Text on light |
| `--border` | `rgba(0,0,0,.08)` | Hairlines and card borders on light |
| `--lp-green`, `--lp-green-soft` | `#45FF00`, `#6ee06e` | LootPick only |
| `--lp-card-from`, `--lp-card-to` | `#0d1a0d`, `#1a2e1a` | LootPick hero card gradient |
| `--oc-espresso` | `#2C1810` | Open Chord card base, deepest brown |
| `--oc-saddle` | `#8B4513` | Open Chord gradient end, mixed into espresso |
| `--oc-amber` | `#E8A838` | Open Chord accent: CTA text, glow, borders |
| `--oc-chocolate` | `#D2691E` | Open Chord fills and strokes, never text |
| `--oc-cream` | `#FDF6EC` | Open Chord text on dark, mixed at 60 to 80 percent |

Rules:

- Text on purple is `#fff`, or `rgba(255,255,255,.7)` for secondary copy.
- Product colours are not used for nav, buttons, section backgrounds or links.
- Translucent product tints are built with `color-mix(in srgb, <token> N%, transparent)`,
  not new hex values.
- Open Chord values come from its app palette (`colors.ts`). If that changes, change
  the tokens here to match.

## Type

| Token | Family | Use |
|---|---|---|
| `--font-heading` | Space Grotesk 400/600/700 | Headings, buttons, badges, wordmark |
| `--font-body` | Inter 400/500/600 | Everything else |
| `--font-arabic` | Noto Sans Arabic 400 to 700 | Replaces both on `html[lang="ar"]` |

- Body line height 1.6, headings 1.2. Page `h1` is `clamp(1.8rem, 4vw, 2.75rem)`,
  section heading `clamp(1.6rem, 3.5vw, 2.25rem)`.
- Eyebrows: Space Grotesk, uppercase, tracked, gold (`--gold-text` on light).
- **Arabic never gets letter spacing or uppercase.** `html[lang="ar"] body *` resets
  both. The Latin wordmark (`OAK TEK`) keeps its tracking.
- Brand and product names (`OAK TEK`, `LootPick`, `Open Chord`, `Google Play`,
  `App Store`) stay in Latin letters inside Arabic text. Numbers stay Latin digits.

## Spacing and shape

| Thing | Value |
|---|---|
| Nav | `72px` tall, `0 2rem` side padding (`0 1.15rem` under 768px) |
| Home hero | `4rem 2rem 3.5rem`, two columns, `3rem` gap, vertically centred |
| Page hero | `3.5rem 2rem 3rem` |
| Section | `4.5rem 2rem` (tighter on phones) |
| Content width | `1100px` max (`.section__inner`), `780px` narrow, `760px` legal |
| Reading column | blog posts and legal text use the narrow width, left aligned |
| Card padding | `1.75rem` to `2rem` |
| Radius | `8px` buttons and inner panels, `10px` to `12px` cards and icon buttons, `16px` large cards, `100px` pills |
| Gaps | `0.25rem` nav links, `0.7rem` icon rows, `0.85rem` badge rows, `1.25rem` inside cards |

Spacing is built from `0.25rem` multiples. Do not invent one-off margins: reuse the
section, card and gap values above. Inline elements ignore margin and `text-align`,
so any element that needs either must be `display: block` or `flex` (the hero tagline
was once a `span` and sat flush against its button).

## Alignment

- Left aligned in LTR, right aligned in RTL, by using logical properties
  (`margin-inline-start`, `padding-inline-start`, `border-inline-start`,
  `text-align: start`). Physical `left` and `right` only where an RTL override sits
  next to them.
- Headings, body copy and cards share one left edge per section. Centred layouts
  are reserved for the closing call to action, the "how we work" intro on the home
  page and the footer on phones.
- Icon plus label rows centre vertically (`align-items: center`).
- Buttons in a row share one height and wrap rather than shrink.
- Directional arrows flip with language: `→` in English, `←` in Arabic. The back
  link arrow points the other way.

## Components

| Class | What it is |
|---|---|
| `.btn`, `--primary`, `--outline-light`, `--outline-dark` | Buttons. Primary is gold on purple. Hover lifts 1px with a soft gold glow, press scales to `0.97` |
| `.store-cta`, `--soon` | Store badge (see below). Hover lifts 2px, press scales |
| `.store-row` | Row of badges, wraps on phones |
| `.product-card` | App card: icon, name, line, status badge, badges, link |
| `.spotlight`, `.hero-card`, `--oc` | Rotating app cards in the home hero (see below) |
| `.screens`, `.screen` | Horizontal screenshot rail with captions |
| `.pillars`, `.pillar` | Three-up feature list |
| `.faq` | Question and answer list, mirrored as FAQ markup |
| `.inline-cta` | Closing call to action on app pages |
| `.social-icons`, `.social-icon`, `.footer__social` | 44px icon buttons, each with `aria-label` and `title` |
| `.nav__lang` | Language switcher (see below) |
| `.post`, `.post__shot`, `.post-footer` | Blog article, screenshot, back link |
| `.legal`, `.legal__meta`, `.legal__back`, `.tbl` | Legal wrapper, metadata, back link, scrolling table wrapper |
| `.consent` | Cookie banner built by `consent.js` |

### Store badges

One pattern for every store, never mixed with text-only buttons in one row. Outlined
card, icon at the start, small line over a big line. Google Play reads `Get it on /
Google Play`, the App Store `Download on the / App Store`. A store that is not live
is a non-link `<span class="store-cta store-cta--soon">` reading `Coming soon on the`,
with no dates. Icons are inline SVG.

### Hero spotlight (home, both languages)

Two cards rotate in one slot: LootPick (dark green) then Open Chord (espresso and
amber). Same height, same structure: label, mark, tagline, call to action.

- **Content rules:** no rank badges or scores. Label states availability, tagline is
  one short line from the product voice, call to action is one verb phrase and links
  to the product page.
- **Open Chord card:** `--oc-*` tokens only. Background is espresso into a saddle mix,
  border and glow are amber at low opacity, label is cream at 60 percent, call to
  action is amber text on an amber tint. The logo is the 3:2 pick-and-wordmark image
  at `177 x 118`, matching the LootPick mark's `118px` height.
- **Behaviour:** rotates every 6 seconds with a 0.5s cross-fade. Pauses while the
  pointer is over it or focus is inside. Starts paused under `prefers-reduced-motion`.
- **Controls:** a pause or play button and one dot per card, all `44 x 44`, centred
  under the card. Active dot is a gold pill. They are hidden until JavaScript runs,
  and without JavaScript the first card simply shows.
- **Markup:** `role="group"` with `aria-roledescription="carousel"`, buttons carry
  `aria-label` and `aria-current`, inactive cards have `tabindex="-1"` and
  `visibility: hidden`.
- A third app means a third `.spotlight__slide` and a third dot, nothing else.

### Language switcher

- Position: last item in `.nav__links`, as `li.nav__lang`. On desktop it is a
  bordered pill with a globe icon, separated from the links by a hairline. On
  phones it is the last row of the open menu: a small uppercase `Language` label at
  one end, globe and language name at the other, under a hairline.
- Label: the other language written in its own script (`العربية` on English pages,
  `English` on Arabic pages), with `lang` and `hreflang` set.
- Target: the page's translated twin where there is one, otherwise `/ar/` or `/`.
- No automatic redirect by browser language, and no stored choice.

## Motion and feedback

- Hover: lift `1px` to `2px`, shadows grow, `0.15s` to `0.2s`.
- Press: `transform: scale(0.97)` on buttons, badges and the language pill.
- Fades `0.5s`. Nothing bounces, nothing loops except the live-dot pulse.
- Reduced motion: transitions collapse to near zero, press scaling is off, auto
  rotation starts paused.
- Disabled controls (none today): `opacity: .4`, `cursor: not-allowed`.
- Focus ring: `2px solid var(--gold)`, `2px` offset, on every interactive element.

## Arabic and right-to-left

- Arabic pages live under `/ar/`, with `<html lang="ar" dir="rtl">`, canonical and
  `og:url` on the `/ar/` URL, `og:locale` `ar_AR` and `en_US` as alternate.
- The stylesheet is shared. RTL overrides sit in the `[dir="rtl"]` block at the end
  of `style.css`. Prefer logical properties so new components need no override.
- Inline code, emails, cookie names and URLs stay left to right
  (`[dir="rtl"] code { direction: ltr; unicode-bidi: isolate }`).
- Do not write that Arabic reads right to left, or explain it. Readers know.
- Legal documents for the apps stay English and their links carry `(بالإنجليزية)`.
  The website privacy notice is translated and says the English version governs.
- A new page means: the English page, its `/ar/` twin, `hreflang` on both, both
  switcher links, both sitemap entries with alternates, and `llms.txt` if public.

## Page anatomy

1. `skip-link` to `#main`
2. `nav.nav`: wordmark left, four links, language pill, menu button under 768px
3. `main#main`: home is `.hero` then `.section` blocks; inner pages are `.page-hero`
   (eyebrow, one `h1`, optional intro) then sections; legal is `.page-hero` then
   `.legal > .legal__inner` with `.legal__meta`
4. `footer.footer`: brand, links, studio email, LinkedIn, copyright, `Legal & Privacy`,
   `Cookie settings` (same size and tone as the privacy link)
5. `assets/js/main.js`; `consent.js` in the head

Sections alternate `--white` and `--offwhite`, with `--purple` for emphasis. Adjacent
sections never share a background.

## Breakpoints

| Rule | Purpose |
|---|---|
| `min-width: 1000px` | Screenshot rail centres |
| `max-width: 900px` | Two-column layouts collapse |
| `max-width: 768px` | Mobile nav, stacked footer, language row |
| `max-width: 380px` | Smallest phones, tighter headings |

Always test 1280px and 390px, in English and Arabic.

## Accessibility

- Skip link first. One `h1`, headings never skip a level.
- Tap targets 44px minimum, 48px preferred. Text links that look smaller get a 44px
  hit area (`.link-arrow::after`, `.legal__back a`).
- Icon-only controls carry `aria-label`. Decorative images use `alt=""`.
- Gold text on light uses `--gold-text`.
- No horizontal page scroll at 390px. Wide tables sit in `.tbl`.
- Contact form fields have visible labels, status text is `aria-live`.
- The consent banner offers Reject and Accept with equal weight and reopens from
  the footer on every page.

## Assets (`assets/img/`)

`oak-tek-logo-purple` and `-white` (png and jpg), `favicon.jpg`, `og-image.jpg`,
`lootpick-icon.png` (square), `openchord-logo.png` (3:2, pick and wordmark, hero card),
`openchord-icon.png` (square pick, every small slot), `screens/` (WebP, width and height set). Every image has `width`,
`height` and `alt`; below the fold add `loading="lazy"`.

## Checks before merging

Run all of these and show the renders to ATK before opening a PR.

1. Render every changed page at 1280px and 390px, English and Arabic, and look at it.
2. No horizontal scroll, no console errors, no failed requests.
3. No tap target under 44px (text links with a 44px hit area count).
4. Spacing, alignment and font sizes match the neighbouring components. Compare
   with an existing page, not from memory.
5. Titles under about 65 characters, descriptions under 160, one `h1`, canonical,
   `hreflang` both ways, sitemap entry, JSON-LD parses.
6. No em dashes, entity written `OAK TEK - FZCO`, no raw hex values in HTML or new CSS.
7. Nav, footer and consent snippet identical to other pages.
8. Test the language switcher both ways on the changed page.
