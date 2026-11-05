# TreasuryPro brand guide

The brand guide for TreasuryPro by CAPIX, for the treasury.pro website and all promotional material. The interactive version, with live colour, type and component previews in light and dark themes, is at <https://claude.ai/artifact/8duPJNGqyXLCxak6vTnqRe>.

## Files in this folder

| File | What it is |
| --- | --- |
| `README.md` | This guide. |
| `TreasuryPro-Brand-Guide.pdf` | A4 print version of this guide, with cover, logo sheet, type specimens and colour swatches. Share this with designers, agencies and printers. |
| `tokens.json` | The source of truth for every colour (light and dark), type style, spacing step, corner radius and shadow, with a usage note on each. |
| `tokens.css` | CSS custom properties generated from `tokens.json`, with dark-mode values, plus `.tp-hero`, `.tp-body` and the other type-style classes. Regenerate it when `tokens.json` changes. |
| `components.css` | Website components: buttons (`tp-btn`), the logo lockup (`tp-logo`) and financial figures (`tp-amount`, `tp-table`). Loads Open Sans and IBM Plex Mono from Google Fonts. |
| `logo/treasurypro-mark.svg` | Full-colour mark, for light backgrounds. |
| `logo/treasurypro-mark-white.svg` | White mark, for navy (`surface-deep`) and dark photos. |
| `logo/treasurypro-mark-ink.svg` | Single-colour navy mark, for one-colour print. |

On the website, load the two stylesheets in this order:

```html
<link rel="stylesheet" href="/brand/tokens.css">
<link rel="stylesheet" href="/brand/components.css">
```

Logo lockup markup:

```html
<a class="tp-logo" href="/">
  <img src="/brand/logo/treasurypro-mark.svg" alt="" width="40" height="40">
  <span class="tp-logo__word">Treasury<b>Pro</b></span>
</a>
```

On navy, add `tp-logo--on-deep` and use `treasurypro-mark-white.svg`. For the endorsed lockup, add `<span class="tp-logo__by">by CAPIX</span>` under the wordmark.

Buttons: `<a class="tp-btn tp-btn--primary" href="/demo">Book a demo</a>`, with `tp-btn--secondary`, `tp-btn--subtle`, `tp-btn--on-deep` and `tp-btn--small` as variants.

Text and colour names in `code` below are token names from `tokens.json` (CSS: `var(--name)`).

TreasuryPro is the web-based, software-as-a-service edition of CAPIX Treasury Software. It is for finance and treasury teams that already run on Microsoft: Dynamics 365 for their ledger, Microsoft 365 for their day. The brand should feel like it belongs in that workspace, as clear and dependable as the tools around it, while being plainly its own product. Use this guide for treasury.pro, product screens, slides, one-pagers, proposals, email and social posts.

## Brand at a glance

- **Name:** TreasuryPro. One word, capital T and capital P. Never "Treasury Pro", "TreasuryPRO", "Treasurypro" or "TP".
- **Endorsement:** "TreasuryPro by CAPIX" on first mention, in footers and on the back of printed material. After that, "TreasuryPro" alone.
- **Domain:** written lowercase, `treasury.pro`. In print, `www.treasury.pro`.
- **One-line description:** "TreasuryPro is treasury management software from CAPIX, delivered as a service and built to work with Microsoft Dynamics 365."
- **Personality:** precise, calm, experienced. A senior treasury analyst who also knows the Microsoft stack well.

## Voice and tone

Write the way a knowledgeable treasury professional talks to a CFO: plainly, with the right terms, and without hype.

- Use Australian English spelling (organisation, colour, licence as a noun).
- Lead with the outcome for the reader, then the feature. "See every bank balance by 9am" before "Automated bank statement import".
- Use real treasury terms correctly: cash position, FX exposure, hedge accounting, deal confirmation, counterparty limits, journal posting. Don't dumb them down; do explain acronyms on first use.
- Say "you" to the reader and "we" for CAPIX.
- Sentence case for headings and buttons ("Book a demo", not "Book A Demo").
- No exclamation marks, no emoji, no "revolutionary", "seamless", "next-generation" or "game-changing".
- Back claims with specifics. "Posts journals to Dynamics 365 Finance" beats "deep integration".

| Do | Don't |
| --- | --- |
| Know your cash position across every bank, every morning. | Revolutionise your treasury with seamless AI-powered insights! |
| Deals flow from TreasuryPro to Dynamics 365 Finance as posted journals. | Best-in-class ERP integration. |
| Hosted, backed up and updated by CAPIX. No servers to maintain. | Next-gen cloud platform. |

## Working with the Microsoft brand

TreasuryPro is designed to sit comfortably next to Microsoft Dynamics 365 and Microsoft 365, and borrows Microsoft's Fluent 2 design language: the Segoe UI typeface, the 4px spacing grid, small corner radii, layered soft shadows, and a blue primary colour. This makes the product and the website feel familiar to people who spend their day in Outlook, Teams, Excel and Dynamics. TreasuryPro has its own palette, mark and name, and must never look like a Microsoft product.

- **Product names:** first mention uses the full name, "Microsoft Dynamics 365" or "Microsoft 365"; after that, "Dynamics 365" or "Dynamics 365 Finance". Never abbreviate to "D365", "MS" or "O365" in public material.
- **Office 365:** Microsoft now sells most Office 365 plans as Microsoft 365. Say "Microsoft 365" unless you are naming a specific plan that still carries the Office 365 name.
- **Relationship wording:** use "for Microsoft Dynamics 365", "works with Microsoft 365" or "integrates with Dynamics 365 Finance". Do not say or imply that Microsoft makes, endorses or certifies TreasuryPro unless CAPIX holds that status in writing.
- **Logos and icons:** never use the Microsoft logo, the four-square symbol, or the Dynamics 365 and Microsoft 365 app icons on our material. If CAPIX holds a Microsoft partner designation, use only the official partner badge Microsoft supplies, unaltered, under Microsoft's partner badge rules.
- **Trademark line:** any page or document that names Microsoft products ends with: "Microsoft, Dynamics 365 and Microsoft 365 are trademarks of the Microsoft group of companies."
- **Visual borrowing stops at the language.** Don't copy Dynamics 365 screens, the Fluent app-launcher waffle, or Microsoft product gradients into marketing images.

## Logo

The mark is a rounded tile in `brand` holding a white T, with two rising `teal` bars beside its stem: the T is for Treasury, the bars are a balance that grows. The tile follows the shape of a Fluent app icon so it sits naturally in a taskbar, a Teams app list or a browser tab. The wordmark is "TreasuryPro" set in the `display` family at weight 600 with "Pro" in `brand`.

- **Files:** use the SVGs in `logo/`. Use `treasurypro-mark.svg` (full colour) on `surface`, `surface-alt` and photos with a light, quiet area; `treasurypro-mark-white.svg` on `surface-deep` and on dark photos; `treasurypro-mark-ink.svg` for single-colour print, fax and engraving.
- **Lockup:** mark to the left of the wordmark, the mark as tall as the wordmark's cap height times 1.6, separated by half the mark's width. See the lockup markup above.
- **Clear space:** keep a margin of one quarter of the mark's width on all sides, clear of text and edges.
- **Minimum size:** 24px on screen, 8mm in print for the mark. Below 120px wide, use the mark alone.
- **Don't** recolour the tile, rotate it, add effects or outlines, place the full-colour mark on `brand` or `surface-deep`, rebuild the wordmark in another typeface, or put the mark beside Microsoft logos as if it were one of their apps.
- The wordmark is set in live type in this system. Before printing, have a designer convert a final wordmark to outlines so it renders the same everywhere.

## Colour

The palette is navy, white and blue first, with teal and violet as accents. Every colour is a token with a light and a dark value.

- **Proportions:** about 60% `surface` and `surface-alt`, 25% `surface-deep` and `ink`, 10% `brand`, 5% `teal` and `violet` combined.
- `surface-deep` (treasury navy) is the signature ground: the website hero, footers, slide title pages, the front of one-pagers. Text on it is `on-deep` or `on-deep-muted`, and logos on it are white.
- `brand` is for action and emphasis: primary buttons, links, the selected state and the first chart series. Text on a `brand` fill is `on-brand`.
- `teal` marks data moving between systems (integration with Dynamics 365, bank feeds, payments) and is chart series 2. `violet` marks the platform itself (hosting, security, uptime) and is chart series 3. Use either as an accent stripe, icon colour or chart colour; never for buttons or links.
- `positive`, `negative` and `warning` mean financial state only. Never use them as decoration, and never rely on colour alone (see Financial figures).
- Keep text at 4.5:1 or better against its ground in both themes. Every text token's note says which grounds it is checked on.
- Keyboard focus uses `focus-ring`: a 2px solid ring offset by 2px.

## Typography

- The brand typeface is **Segoe UI**, the typeface of Windows, Microsoft 365 and Dynamics 365. It comes with Windows and Office, but its licence does not allow it to be served as a web font. On the website, use the `display` and `sans` font stacks: Windows visitors see Segoe UI, and everyone else sees Open Sans, loaded from Google Fonts.
- In Word and PowerPoint, use Segoe UI Semibold for headings and Segoe UI for body. When a file goes to a Mac user or a printer, embed the fonts or export a PDF.
- Set headlines in `hero`, `title`, `heading` and `subheading`; running text in `body`; the intro paragraph under a heading in `lead`; footnotes and sources in `caption`; eyebrows and column headers in `label`, in capitals.
- Amounts, rates and reference codes in tables use `figure`, set in the `mono` stack (Cascadia Mono, Microsoft's open-source code face, falling back to IBM Plex Mono). Headline figures use `figure-lg`.
- Keep lines of running text to about 65–75 characters. Headings are sentence case and left-aligned.

## Financial figures

Numbers are the product, so they are formatted the same everywhere: website copy, screenshots, slides and sample data.

- **Currency:** ISO 4217 code before the amount, separated by a space: `AUD 12,450,000.00`, `USD 3,200,000.00`. Use the currency's minor units (`JPY 125,000,000`, no decimals). Use `A$` only in casual marketing headlines.
- **Negatives:** wrap them in parentheses and colour them `negative`: `(1,250,000.00)`. In running text, use a minus sign: −1.25 million.
- **Gains and losses:** colour plus a sign or arrow, never colour alone: `▲ 0.42%` in `positive`, `▼ 0.18%` in `negative`.
- **FX rates:** currency pair with a slash, four decimal places (two for JPY pairs): `AUD/USD 0.6542`, `USD/JPY 151.37`.
- **Interest rates and spreads:** percentages to two decimals (`4.35%`), spreads in basis points (`+85 bps`).
- **Dates:** `05 Nov 2026` in tables and screenshots; `5 November 2026` in prose. Value dates and times state the time zone: `10:00 AEDT`.
- **Alignment:** amounts right-aligned on the decimal point, with tabular figures, in `figure`.
- **Sample data:** use invented company and bank names (Harbourline Group, Southgate Bank) in screenshots. Never show a real customer's data.

## Layout and spacing

- All spacing is a multiple of 4px (the Fluent grid). Use `space-4` as the minimum page gutter, `space-6` for card padding, `space-16` between website sections on desktop and `space-12` on mobile.
- The website uses a 12-column grid, 1200px wide at most, with 24px gutters. Text columns span at most 7 columns.
- Corners are small and consistent: `radius-sm` for buttons, inputs and badges; `radius-md` for cards and screenshots; `radius-lg` only for the hero product frame.
- Separate content with `surface-alt` bands and `line` hairlines first; use shadows only for things that float. `shadow-2` for resting cards, `shadow-8` for hover and menus, `shadow-28` for the hero screenshot.
- Alternate section bands: `surface-deep` hero, `surface` and `surface-alt` sections, `surface-deep` footer.

## Imagery

- The product is the hero image. Show real TreasuryPro screens with invented sample data, in a plain browser frame with `radius-lg` corners and `shadow-28`, on a `surface-deep` or `surface-alt` ground.
- When a screen sits next to Microsoft software in an image (TreasuryPro open beside Dynamics 365 or Excel), show it as a genuine screenshot of a real workflow, not a mock-up of Microsoft's interface.
- Photography, when used, shows real finance work: people at desks with multiple screens, city financial districts, natural light. Avoid handshakes, piggy banks, stacks of coins, dollar signs and glowing globes.
- Diagrams use flat shapes in the palette, `line` hairlines, `radius-sm` corners and the `label` style for annotations. Show data flows in `teal`.

## Iconography

- Use **Fluent UI System Icons** (Microsoft's open-source icon set, MIT licence) so TreasuryPro icons match Dynamics 365 and Microsoft 365. Use the Regular style at 20px or 24px, and Filled only for a selected state.
- Icons take the colour of the text beside them (`ink`, `ink-muted`) or an accent (`brand`, `teal`, `violet`) when they mark a feature group. Status icons use `positive`, `negative` or `warning` and always sit next to a word.
- No emoji in any brand material.

## Promotional material

- **Slides:** 16:9. Title slide on `surface-deep` with the white mark top-left and the title in `hero`. Content slides on `surface`, title in `title`, at most one idea and one figure per slide. Footer: "TreasuryPro by CAPIX · treasury.pro" in `caption`.
- **One-pagers and brochures:** A4. Front third on `surface-deep` with the white mark, headline and one product screen; the rest on `surface` in two columns. Back panel ends with the CAPIX endorsement, the URL and the Microsoft trademark line.
- **Email signatures:** name, title, "TreasuryPro by CAPIX", `www.treasury.pro`. Text only; no image banners.
- **Social and events:** the mark on `surface-deep` for avatars; post images use one headline in `title`, one figure or screen, and the URL. Banners at events use `surface-deep` with the wordmark large and the one-line description.

## Accessibility

- Every text and colour pairing in this system meets WCAG 2.2 AA (4.5:1 for text, 3:1 for large text, icons and control borders) in both light and dark themes.
- Financial state is always shown with a sign, parentheses, an arrow or a word as well as colour, for readers with red–green colour blindness.
- Every interactive element shows `focus-ring` on keyboard focus. Respect reduced-motion settings; the brand uses little motion anyway (fades and short slides of 150–250ms).
