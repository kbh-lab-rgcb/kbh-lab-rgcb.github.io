---
name: KBH Lab
description: A descent through biological scale, from patient to molecule, set as a quiet academic record.
colors:
  ground: "#f3f6f7"
  ground-deep: "#dde6eb"
  plate: "#e7edf0"
  figure-plate: "#e7edf0"
  ink: "#13202c"
  ink-muted: "#4c5c68"
  ink-faint: "#5f6f7b"
  rule: "#d2dbe1"
  rule-strong: "#a8b6c1"
  rail: "#8fa3b3"
  lamp: "#c98b2b"
  lamp-ink: "#855510"
  lamp-soft: "rgba(201, 139, 43, 0.28)"
  deep: "#0f2233"
  chalk: "#eef3f6"
  chalk-muted: "#a9bccb"
  overlay: "rgba(8, 19, 29, 0.92)"
  dark-ground: "#0f2233"
  dark-ground-deep: "#08131d"
  dark-plate: "#142b40"
  dark-ink: "#e6edf2"
  dark-ink-muted: "#a9b9c6"
  dark-ink-faint: "#93a5b4"
  dark-rule: "#24394c"
  dark-rule-strong: "#3c5469"
  dark-rail: "#5e7487"
  dark-lamp: "#d49d43"
  dark-lamp-ink: "#e3b15d"
  dark-deep: "#071019"
typography:
  display:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.6rem + 1.6vw, 3rem)"
    fontWeight: 700
    lineHeight: 1.06
    letterSpacing: "-0.028em"
  headline:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(2.125rem, 1.5rem + 2.6vw, 3.25rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.025em"
  section-title:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.875rem, 1.5rem + 1.5vw, 2.5rem)"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.02em"
  block-title:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.5rem, 1.3rem + 0.8vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.15
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "clamp(1.25rem, 1.15rem + 0.4vw, 1.4375rem)"
    fontWeight: 600
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  lede:
    fontFamily: "Literata, Georgia, Times New Roman, serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.62
  brand:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "-0.015em"
  initials:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "2rem"
    fontWeight: 600
  control:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
  label:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.35
  label-sm:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.35
  measure:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 500
    fontFeature: "'tnum'"
  code:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Consolas, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.6
rounded:
  sm: "2px"
spacing:
  "1": "0.25rem"
  "2": "0.5rem"
  "3": "0.75rem"
  "4": "1rem"
  "5": "1.5rem"
  "6": "2rem"
  "7": "3rem"
  "8": "4rem"
  "9": "6rem"
components:
  button:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.55rem 1rem"
  button-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.ground}"
  text-button:
    backgroundColor: "transparent"
    textColor: "{colors.ink-muted}"
    typography: "{typography.control}"
    padding: "0.5rem 0"
  nav-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    padding: "0.5rem 0"
  nav-link-current:
    textColor: "{colors.ink}"
  rail-stop-current:
    textColor: "{colors.ink}"
  rail-scale:
    textColor: "{colors.ink-faint}"
    typography: "{typography.measure}"
  rail-scale-current:
    textColor: "{colors.lamp-ink}"
  rail-marker:
    backgroundColor: "{colors.lamp}"
    size: "0.625rem"
  block-meta-scale:
    textColor: "{colors.lamp-ink}"
    typography: "{typography.measure}"
  code-block:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.chalk}"
    typography: "{typography.code}"
    rounded: "{rounded.sm}"
  site-footer:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.chalk}"
    padding: "4rem 0 2rem"
---

# Design System: KBH Lab

## Overview

**Creative North Star: "Scale Descent"**

The site reads as a descent through biological scale, from patients and mouse models to tissue, immune cells, membrane and the S1P molecule. The page itself descends: a pale surface at the top deepens toward the foot of the content, and the footer sits at depth in deep ink. A scale rail in the left margin is a gauge and the page's table of contents at once: one scale line runs the height of the page, each section is a tick on it, and the amber lamp travels down the line to the section being read. Research stories are ordered by scale, largest first, so the page and the rail read from patient to molecule. Dark mode is the whole page at depth: ink ground, chalk text, the same amber lamp.

The register is an academic lab record, not a product page. Structure comes from hairline rules, the rail and type; there are no cards, no shadows and no glows. Motion is quiet and useful: it explains a change (a fade, the lamp travelling, a disclosure unfolding, the home figure coming into focus once) and never decorates. Images are figures with legends. One amber accent, the lamp, marks "you are here" and underlines every link; its scarcity is what makes it legible.

The system is driven by content files lab members edit. A `scale:` line on a text section or story labels its block, names its rail stop and orders the stories; `banner-caption:` and `banner-scale:` in the home `page.txt` caption the one still figure. Missing values draw nothing rather than a placeholder.

**Key Characteristics:**
- Surface-to-depth ground: pale blue-grey at the top, deep ink footer.
- One accent (lamp amber) for current position, link underlines and focus only.
- Scale rail: a full-height scale line with ticks spaced like a gauge and a single travelling lamp.
- Stories ordered by scale, largest first.
- Public Sans headings, Literata reading text, Public Sans with tabular figures for measures, JetBrains Mono for code only.
- Hairline rules instead of containers; 2px radius where any corner shows.
- Quiet motion: colour fades, one travelling lamp, one settle on the home hero; all of it reduced to opacity under reduced motion.

## Colors

A cool, low-chroma slate-and-paper palette with a single warm lamp; light is the surface, dark is the page at depth.

### Primary
- **Lamp Amber** (lamp): the rail marker on the scale line, the current nav item's underline, the underline under every link, the focus outline, form accent colour (`accent-color` on `html`), and the text selection (as Lamp Soft). Never a fill for blocks or buttons.
- **Lamp Ink** (lamp-ink): amber at text contrast, for scale values that are "current" or labelled: the current rail stop's scale, block-meta scales, the Figure 1 scale; also the text caret (`caret-color` on `html`).

### Neutral
- **Surface Paper** (ground): the page at the top; also the mobile nav sheet and the knockout ring around the rail marker.
- **Shallow Water** (ground-deep): where the body gradient ends at the bottom of the content.
- **Specimen Plate** (plate): placeholder behind images and portraits, background for inline code.
- **Figure Plate** (figure-plate): behind lab figures; deliberately the same light value in both themes because lab diagrams are drawn for paper.
- **Deep Ink** (ink): headings, body text, link text.
- **Slate Muted** (ink-muted) and **Slate Faint** (ink-faint): secondary text, captions, metadata; faint for list markers, hosts and resting rail scales.
- **Hairline** (rule) and **Strong Hairline** (rule-strong): row and section dividers; strong rules open a page's first section, underline secondary links at rest, and draw the long tick of a measured rail stop.
- **Rail Slate** (rail): the scale line and the short ticks of unmeasured stops.
- **Depth** (deep): the footer in both themes, code blocks, the hero image's load background, and the favicon tile.
- **Chalk** (chalk) and **Chalk Muted** (chalk-muted): text on depth; chalk also draws the favicon's KBH letters.

Dark theme values (the `dark-*` tokens) replace the same roles under `prefers-color-scheme: dark` unless the user chose light, and under an explicit dark choice. The lamp brightens slightly in dark; nothing else changes role. White (#fff) appears only as the print background and is not a screen colour.

### Named Rules
**The One Lamp Rule.** Amber means "you are here" or "this is a link". It is never a background, a badge, a heading colour or decoration. The favicon's lamp dot is the same mark: the lab, located.

**The Depth Rule.** Darkness means depth. Only the footer, code blocks and the dark theme sit on the deep ground; nothing else gets a dark panel.

**The Paper Figure Rule.** Figures always sit on the light figure plate, in both themes.

## Typography

**Display Font:** Public Sans (with Segoe UI, system-ui)
**Body Font:** Literata (with Georgia, Times New Roman)
**Code Font:** JetBrains Mono (with ui-monospace, SF Mono, Consolas)

All three are self-hosted variable woff2 faces (latin and latin-ext subsets) in `public/fonts`. Measures, years and counts use `--font-measure`, which is Public Sans set with `font-variant-numeric: tabular-nums` so figures line up like a scale bar; the mono slashed zero read as a typo in "10 µm".

**Character:** A plain, civic sans for structure against a bookish serif for reading: the voice of a well-set journal, not a startup.

### Hierarchy
- **Display** (700, clamp 2.125rem to 3rem, 1.06): the home hero title only.
- **Headline** (700, clamp 2.125rem to 3.25rem, 1.1): interior page H1s, held to 22ch.
- **Section title** (700, clamp 1.875rem to 2.5rem, 1.1): section H2s.
- **Block title** (700, clamp 1.5rem to 1.875rem, 1.15): titles of prose blocks, pub-aside summaries, profile sections, lead person name.
- **Title** (600, clamp 1.25rem to 1.4375rem, 1.3): H3 and story titles; publication year labels take this size in the measure face at 700.
- **Body** (400, 1.0625rem, 1.65): Literata reading text at a 68ch measure.
- **Lede** (400, 1.1875rem, 1.62): hero paragraph, page leads (60ch).
- **Brand** (700, 1.3125rem, 1.1): the masthead lab name only.
- **Initials** (600, 2rem): a person's initials on the plate when there is no portrait.
- **Control** (400, 0.9375rem): text buttons ("Dark", "Light", "Menu", "Close").
- **Label** (Public Sans 400-600, 0.875rem): nav, captions, metadata, roles.
- **Label small** (400, 0.8125rem): the brand sub-line and rail stop names.
- **Measure** (Public Sans, tabular figures): rail scales at 0.8125rem 500; block-meta and Figure 1 scales at 0.875rem 600 in lamp-ink; counts, hosts, CV terms and languages at 0.75-0.875rem 400; year labels at the Title size, 700.
- **Code** (JetBrains Mono 400, 0.8125rem, 1.6): code blocks, inline code (0.86em), code-block file names and download file names.

### Named Rules
**The Scale Bar Rule.** Measures, years and counts are set in Public Sans with tabular figures (`--font-measure`), never in mono. JetBrains Mono is only for code and file names.

**The No Label Above Rule.** A heading has nothing stacked above it; its scale sits beneath it in the block meta or in the rail.

## Layout

A centred page of 1360px with a fluid gutter (clamp 1.125rem to 4rem). Pages with two or more stops use the stage grid: a 16rem rail column and the reading column, separated by a clamp(2rem, 4.5vw, 5rem) gap. Pages with fewer than two stops get no rail and a single column.

The rail is sticky at the top of the viewport, scrolls within itself if long, and is hidden at 960px and below (with its scale line), where sections follow one another under their own headings. Its stops are spaced like a gauge over the screen height: each stop is `clamp(2.75rem, (100vh - 11rem) / stops, 6.5rem)` tall, with the stop count written inline by the renderer. The home hero is a 1.45fr / 1fr grid of text and Figure 1, stacking at 960px; at 640px the three links move up under the title.

Sections are separated by a top hairline and 4rem vertical padding (3rem at 640px and below); a section directly after the page head or hero takes the strong rule. Prose blocks inside a section are separated the same way. Figures in prose blocks float right at min(44%, 26rem) and the text closes beneath them; at 760px they go full width.

Research stories are listed by scale, largest first, on the home page and the stories page; stories at the same scale, and stories without a measurable `scale:`, keep their filename order. On the home page each story is its own rail stop and the stories section itself is not one.

Spacing follows a 0.25rem-based scale (space 1 to 9: 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6rem). Reading measure is 68ch; lists of papers and links run to 78ch.

## Elevation & Depth

Flat. There are no elevation shadows anywhere, and no elevation other than the sticky rail and the lightbox overlay. Depth is conveyed by the ground itself: the body background is a vertical gradient from ground to ground-deep across the whole document, so a long page descends further than a short one, and the footer sits below it on the deep ground. Separation between things is always a 1px rule, never a lifted surface. The one `box-shadow` in the system is a flat 3px ground-coloured ring around the rail marker, which cuts the dot cleanly out of the scale line; it is a knockout, not a shadow.

### Named Rules
**The Hairline Rule.** If two things need separating, draw a 1px rule (rule or rule-strong) between them. Never a box, a fill or a shadow.

**The Quiet Motion Rule.** Motion only explains a change, never decorates. Colour and underline colour fade in 160ms ease-out; things that appear fade or unfold once; the lamp travels to where you are. One curve, `cubic-bezier(0.16, 1, 0.3, 1)`, for everything that travels. No hover lifts, sliding arrows, bounces, loops or scroll reveals. Under `prefers-reduced-motion: reduce` every keyframe is redefined as opacity only, the marker jumps, scrolling is instant and the theme swaps without a crossfade.

### Motion
- **Controls:** links, nav links, text buttons, rail names and scales, gallery captions, profile links and the Copy word fade colour and underline colour (160ms ease-out; rail 200ms). The ruled button fades its fill (160ms).
- **Rail lamp:** one `.rail__marker` travels along the scale line to the current stop (transform, 520ms). It is placed without a transition on load and only then switched live, so a page never opens with the lamp sliding down.
- **In-page links:** smooth scrolling, only under `prefers-reduced-motion: no-preference`.
- **Theme:** a root view-transition crossfade (320ms); a `data-theme-switching` guard suspends every colour transition during the swap so nothing fades twice.
- **Lightbox:** dialog and backdrop fade in (220ms), the image comes into focus (focus-pull, 360ms), next and previous images fade (220ms).
- **Disclosures:** opened bodies of the pub aside, rosters and albums unfold (260ms); the mobile nav sheet unfolds (200ms).
- **Home hero, once on load:** title, lede and links settle (600ms, staggered 0, 90, 180ms), Figure 1 comes into focus (focus-pull, 650ms after 120ms), its caption settles after 220ms.
- **Keyframes** (base.css): `settle` (fade up 0.375rem), `focus-pull` (fade from 10px blur and 1.02 scale), `unfold` (fade down from -0.25rem), `appear` (fade).

## Shapes

Square and rectilinear. The only radius is 2px, used on buttons, inline code and code blocks; images, portraits and figures are square-cornered. The one round form is the lamp: the 0.625rem rail marker. The rail is a 1px vertical scale line with a tick per stop: a long 1rem rule-strong tick for a measured stop, a short 0.5rem rail tick for the rest. Album covers are a still stack of three offset prints (6px and 12px offsets), the one layered silhouette in the system.

The favicon is the platform exception: a KBH monogram with chalk letters drawn as paths on a deep rounded square (12 of 64 units), with the amber lamp dot in its lower right corner (`public/favicon.svg`, plus square `favicon-32.png` and `apple-touch-icon.png` rendered from it, linked with `?v=2`).

## Components

### Buttons
Rare; most actions are plain underlined links.
- **Shape:** gently squared (2px).
- **Default:** transparent, 1px ink border, ink label in Public Sans 600 at 0.875rem, 0.55rem by 1rem padding.
- **Hover:** fades to an ink fill with ground-coloured text (160ms). Nothing moves.
- **Small:** 0.35rem by 0.75rem, 0.75rem text.
- **Text button:** a plain word ("Dark", "Light", "Menu", "Close") in muted Public Sans at 0.9375rem with a transparent 2px underline that fades to rule-strong on hover. Never an icon tile. The theme toggle stacks both words in one grid cell and swaps their visibility, so its width never changes.

### Links
Ink text with a 2px lamp underline at 0.22em offset; hover fades the underline to the text colour. Secondary links (story titles, person names, profile links, album titles) rest with a rule-strong underline and take the lamp on hover. Focus is a 2px lamp outline at 3px offset everywhere.

### Navigation
Masthead: brand name and sub-line left, Public Sans text nav right, then a ruled-off actions group with the theme toggle. Nav links are muted at 0.875rem; the current page is ink, 600, with a 2px lamp underline at 0.45em offset. At 1340px and below the nav collapses behind a "Menu" text button into a full-width sheet on the ground colour with ruled rows, which unfolds as it opens.

### Scale Rail (signature)
A gauge that is also the page's contents (labelled "On this page" for assistive technology, with no visible title). One 1px scale line runs the full height of the stage at the rail axis (5rem into the rail column), fading in and out at its ends. Each stop is a grid of a right-aligned measure (Public Sans 500, 0.8125rem, tabular figures, ink-faint) and the stop name, with a tick across the axis. A measured stop (its section has a `scale:` line) gets the long rule-strong tick and is named by the subject after "·", capitalised ("10 µm" and "Cells"); its full section title goes into the link's `aria-label`. An unmeasured stop gets the short tick and keeps its title. The current stop has an ink 600 name and lamp-ink measure, and the single lamp marker travels to it. Current is set by scroll position (a line one third down the viewport, last stop at page end). Stops come from renderer-emitted `id` / `data-stop` / `data-scale` attributes; without the script the first stop is marked and every link works.

### Block meta
Under a block title: a lamp-ink measure (Public Sans 600, tabular figures) followed by a muted Public Sans subject line. Drawn only when a `scale:` or tag exists.

### Figure
An image on the figure plate with a Public Sans muted caption beneath. The home hero's figure is always labelled "Figure 1" in ink 600, followed by its lamp-ink measure (600) and caption.

### Rows (stories, publications, links, CV, downloads)
Open rows between hairlines, never cards: a top rule on the list, a bottom rule per row, 0.75 to 1.5rem vertical padding. Story rows pair a 9.5rem 4:3 thumbnail with title, block meta and muted summary. CV rows pair a 9rem term in the measure face with detail. Publication years are headings in the measure face at 700. Download rows name the file in JetBrains Mono.

### Disclosures
Folded lists (the PI's other work, rosters, albums) are a ruled summary line with a lamp-underlined "Show"/"Hide" word, the title and a count in the measure face pushed right. The opened body unfolds.

### People
Square portraits (or 2rem initials on the plate) above name, role, focus and bio in a 14.5rem auto-fill grid; the principal investigator gets a 13rem portrait beside a full reading column. Profile links are a quiet row of muted words, each with a small inline line icon.

### Lightbox
A full-viewport dialog on the overlay colour with chalk text: the dialog and backdrop fade in, the image comes into focus, and stepping between images fades.

### Code block
Deep ground, chalk text, 2px radius, a head row with a mono file name, language and an underlined "Copy" word; code in JetBrains Mono at 0.8125rem.

### Footer
Deep ground in both themes, chalk text, three columns (address, pages in two columns, contact) collapsing at 860px, bottom line ruled in translucent chalk.

## Do's and Don'ts

### Do:
- **Do** separate content with 1px rules (rule, rule-strong) and whitespace from the 0.25rem scale.
- **Do** reserve the lamp for the current position, link underlines and focus.
- **Do** set measures, years and counts in Public Sans with tabular figures (`--font-measure`).
- **Do** mark every section a renderer emits with `stop()` so it appears on the rail, and drive its scale from a `scale:` line in the content file.
- **Do** order research stories by scale, largest first.
- **Do** let absent content draw nothing: no rail under two stops, no block meta without a scale, no hero figure without a banner image.
- **Do** keep figures on the light figure plate in both themes.
- **Do** keep the home page to one still figure ("Figure 1") and interior pages without banners.
- **Do** give every animation a reduced-motion form that keeps the fade and drops the travel.

### Don't:
- **Don't** use cards, shadows, glows or filled panels; only the footer and code blocks sit on depth.
- **Don't** add decorative motion: no hover lifts or transforms, sliding arrows, bounces, loops, slideshows or scroll reveals. The home hero settles once; nothing else animates on load.
- **Don't** use JetBrains Mono for numbers a reader reads as a measure; it is for code and file names.
- **Don't** use a radius other than 2px, or pill shapes, on the page.
- **Don't** add a second accent colour, or use amber as a fill or heading colour.
- **Don't** put a label or kicker above a heading.
- **Don't** use arrow buttons or icon tiles for actions; actions are underlined words or the ruled button.
- **Don't** add a design feature that a lab member cannot drive by editing a file in `content/`.
