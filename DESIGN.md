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
  label:
    fontFamily: "Public Sans, Segoe UI, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.35
  scale-value:
    fontFamily: "JetBrains Mono, ui-monospace, SF Mono, Consolas, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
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
    padding: "0.5rem 0"
  nav-link:
    textColor: "{colors.ink-muted}"
    typography: "{typography.label}"
    padding: "0.5rem 0"
  nav-link-current:
    textColor: "{colors.ink}"
  rail-stop-current:
    textColor: "{colors.ink}"
  code-block:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.chalk}"
    rounded: "{rounded.sm}"
  site-footer:
    backgroundColor: "{colors.deep}"
    textColor: "{colors.chalk}"
    padding: "4rem 0 2rem"
---

# Design System: KBH Lab

## Overview

**Creative North Star: "Scale Descent"**

The site reads as a descent through biological scale, from patients and mouse models to tissue, immune cells, membrane and the S1P molecule. The page itself descends: a pale surface at the top deepens toward the foot of the content, and the footer sits at depth in deep ink. A scale rail in the left margin is the page's table of contents, and each stop on it carries the scale its section works at. Dark mode is the whole page at depth: ink ground, chalk text, the same amber lamp.

The register is an academic lab record, not a product page. Structure comes from hairline rules, the rail and type; there are no cards, no shadows, no glows and no motion of any kind. Images are figures with legends. One amber accent, the lamp, marks "you are here" and underlines every link; its scarcity is what makes it legible.

The system is driven by content files lab members edit. A `scale:` line on a text section or story labels its block and its rail stop; `banner-caption:` and `banner-scale:` in the home `page.txt` caption the one still figure. Missing values draw nothing rather than a placeholder.

**Key Characteristics:**
- Surface-to-depth ground: pale blue-grey at the top, deep ink footer.
- One accent (lamp amber) for current position and link underlines only.
- Scale rail: a sticky, scroll-synced contents list with mono scale values.
- Public Sans headings, Literata reading text, JetBrains Mono for scales, years and counts.
- Hairline rules instead of containers; 2px radius where any corner shows.
- No motion: every state change is instant.

## Colors

A cool, low-chroma slate-and-paper palette with a single warm lamp; light is the surface, dark is the page at depth.

### Primary
- **Lamp Amber** (lamp): the current rail stop's dot, the current nav item's underline, the underline under every link, the focus outline, and the text selection (as Lamp Soft). Never a fill for blocks or buttons.
- **Lamp Ink** (lamp-ink): amber at text contrast, for scale values that are "current" or labelled: the active rail stop's scale, block-meta scales, the Figure 1 scale.

### Neutral
- **Surface Paper** (ground): the page at the top; also the mobile nav sheet.
- **Shallow Water** (ground-deep): where the body gradient ends at the bottom of the content.
- **Specimen Plate** (plate): placeholder behind images and portraits, background for inline code.
- **Figure Plate** (figure-plate): behind lab figures; deliberately the same light value in both themes because lab diagrams are drawn for paper.
- **Deep Ink** (ink): headings, body text, link text.
- **Slate Muted** (ink-muted) and **Slate Faint** (ink-faint): secondary text, captions, metadata; faint for list markers and hosts.
- **Hairline** (rule) and **Strong Hairline** (rule-strong): row and section dividers; strong rules open a page's first section and underline secondary links at rest.
- **Rail Slate** (rail): the scale line and stop ticks.
- **Depth** (deep): the footer in both themes, code blocks, the hero image's load background.
- **Chalk** (chalk) and **Chalk Muted** (chalk-muted): text on depth.

Dark theme values (the `dark-*` tokens) replace the same roles under `prefers-color-scheme: dark` unless the user chose light, and under an explicit dark choice. The lamp brightens slightly in dark; nothing else changes role.

### Named Rules
**The One Lamp Rule.** Amber means "you are here" or "this is a link". It is never a background, a badge, a heading colour or decoration.

**The Depth Rule.** Darkness means depth. Only the footer, code blocks and the dark theme sit on the deep ground; nothing else gets a dark panel.

**The Paper Figure Rule.** Figures always sit on the light figure plate, in both themes.

## Typography

**Display Font:** Public Sans (with Segoe UI, system-ui)
**Body Font:** Literata (with Georgia, Times New Roman)
**Label/Mono Font:** JetBrains Mono (with ui-monospace, SF Mono, Consolas)

All three are self-hosted variable woff2 faces (latin and latin-ext subsets) in `public/fonts`.

**Character:** A plain, civic sans for structure against a bookish serif for reading: the voice of a well-set journal, not a startup.

### Hierarchy
- **Display** (700, clamp 2.125rem to 3rem, 1.06): the home hero title only.
- **Headline** (700, clamp 2.125rem to 3.25rem, 1.1): interior page H1s, held to 22ch.
- **Section title** (700, clamp 1.875rem to 2.5rem, 1.1): section H2s.
- **Block title** (700, clamp 1.5rem to 1.875rem, 1.15): titles of prose blocks, pub-aside summaries, profile sections, lead person name.
- **Title** (600, clamp 1.25rem to 1.4375rem, 1.3): H3, story titles, year labels (in mono).
- **Body** (400, 1.0625rem, 1.65): Literata reading text at a 68ch measure.
- **Lede** (400, 1.1875rem, 1.62): hero paragraph, page leads (60ch).
- **Label** (Public Sans 400-600, 0.75-0.875rem): nav, captions, metadata, roles, rail names.
- **Scale value** (JetBrains Mono 400, 0.75rem): scale values, years, counts, hosts, file names.

### Named Rules
**The Mono Means Measure Rule.** JetBrains Mono is used only for measurements and records: scale values, years, counts, hosts, code and file names. Never for headings or prose.

**The No Label Above Rule.** A heading has nothing stacked above it; its scale sits beneath it in the block meta or in the rail.

## Layout

A centred page of 1360px with a fluid gutter (clamp 1.125rem to 4rem). Pages with two or more stops use the stage grid: a 16rem rail column and the reading column, separated by a clamp(2rem, 4.5vw, 5rem) gap. Pages with fewer than two stops get no rail and a single column.

The rail is sticky at the top of the viewport, scrolls within itself if long, and is hidden at 960px and below, where sections follow one another under their own headings. The home hero is a 1.45fr / 1fr grid of text and Figure 1, stacking at 960px; at 640px the three links move up under the title.

Sections are separated by a top hairline and 4rem vertical padding (3rem at 640px and below); a section directly after the page head or hero takes the strong rule. Prose blocks inside a section are separated the same way. Figures in prose blocks float right at min(44%, 26rem) and the text closes beneath them; at 760px they go full width.

Spacing follows a 0.25rem-based scale (space 1 to 9: 0.25, 0.5, 0.75, 1, 1.5, 2, 3, 4, 6rem). Reading measure is 68ch; lists of papers and links run to 78ch.

## Elevation & Depth

Flat. There are no shadows anywhere, and no elevation other than the sticky rail and the lightbox overlay. Depth is conveyed by the ground itself: the body background is a vertical gradient from ground to ground-deep across the whole document, so a long page descends further than a short one, and the footer sits below it on the deep ground. Separation between things is always a 1px rule, never a lifted surface.

### Named Rules
**The Hairline Rule.** If two things need separating, draw a 1px rule (rule or rule-strong) between them. Never a box, a fill or a shadow.

**The Still Page Rule.** Nothing moves. No transitions, scroll reveals, hover lifts or sliding arrows; hover changes only colour or underline colour, instantly.

## Shapes

Square and rectilinear. The only radius is 2px, used on buttons, inline code and code blocks; images, portraits and figures are square-cornered. The one round form is the lamp dot on the current rail stop. The rail itself is a 1px vertical line with a short tick at each stop. Album covers are a still stack of three offset prints (6px and 12px offsets), the one layered silhouette in the system.

## Components

### Buttons
Rare; most actions are plain underlined links.
- **Shape:** gently squared (2px).
- **Default:** transparent, 1px ink border, ink label in Public Sans 600 at 0.875rem, 0.55rem by 1rem padding.
- **Hover:** inverts to an ink fill with ground-coloured text. No motion.
- **Small:** 0.35rem by 0.75rem, 0.75rem text.
- **Text button:** a plain word ("Dark", "Light", "Menu", "Close") in muted Public Sans with a transparent 2px underline that shows rule-strong on hover. Never an icon tile.

### Links
Ink text with a 2px lamp underline at 0.22em offset; hover turns the underline to the text colour. Secondary links (story titles, person names, profile links, album titles) rest with a rule-strong underline and take the lamp on hover. Focus is a 2px lamp outline at 3px offset everywhere.

### Navigation
Masthead: brand name and sub-line left, Public Sans text nav right, then a ruled-off actions group with the theme toggle. Nav links are muted at 0.875rem; the current page is ink, 600, with a 2px lamp underline at 0.45em offset. At 1340px and below the nav collapses behind a "Menu" text button into a full-width sheet on the ground colour with ruled rows.

### Scale Rail (signature)
The page's contents, titled "On this page". Each stop is a grid of a 4rem right-aligned mono scale value and the section name, hung on a 1px rail-slate line with a tick per stop. The current stop gets a 0.6rem lamp dot on the line, ink 600 name and lamp-ink scale; it is set by scroll position (a line one third down the viewport, last stop at page end) as an instant state change. Stops come from renderer-emitted `id` / `data-stop` / `data-scale` attributes; only the measure before "·" shows in the rail.

### Block meta
Under a block title: a mono lamp-ink scale value followed by a muted Public Sans subject line. Drawn only when a `scale:` or tag exists.

### Figure
An image on the figure plate with a Public Sans muted caption beneath. The home hero's figure is labelled "Figure 1" in ink 600, followed by its mono lamp-ink scale and caption.

### Rows (stories, publications, links, CV, downloads)
Open rows between hairlines, never cards: a top rule on the list, a bottom rule per row, 0.75 to 1.5rem vertical padding. Story rows pair a 9.5rem 4:3 thumbnail with title, block meta and muted summary. CV rows pair a 9rem mono term with detail. Publication years are mono headings.

### Disclosures
Folded lists (the PI's other work, rosters) are a ruled summary line with a lamp-underlined "Show"/"Hide" word, the title and a mono count pushed right.

### People
Square portraits (or initials on the plate) above name, role, focus and bio in a 14.5rem auto-fill grid; the principal investigator gets a 13rem portrait beside a full reading column. Profile links are a quiet row of muted words, each with a small inline line icon.

### Code block
Deep ground, chalk text, 2px radius, a head row with mono file name, language and an underlined "Copy" word.

### Footer
Deep ground in both themes, chalk text, three columns (address, pages in two columns, contact) collapsing at 860px, bottom line ruled in translucent chalk.

## Do's and Don'ts

### Do:
- **Do** separate content with 1px rules (rule, rule-strong) and whitespace from the 0.25rem scale.
- **Do** reserve the lamp for the current position, link underlines and focus.
- **Do** set scale values, years and counts in JetBrains Mono at 0.75 to 0.875rem.
- **Do** mark every section a renderer emits with `stop()` so it appears on the rail, and drive its scale from a `scale:` line in the content file.
- **Do** let absent content draw nothing: no rail under two stops, no block meta without a scale, no hero figure without a banner image.
- **Do** keep figures on the light figure plate in both themes.
- **Do** keep the home page to one still figure ("Figure 1") and interior pages without banners.

### Don't:
- **Don't** use cards, shadows, glows or filled panels; only the footer and code blocks sit on depth.
- **Don't** add motion: no transitions, scroll reveals, hover transforms, slideshows or view-transition slides.
- **Don't** use a radius other than 2px, or pill shapes.
- **Don't** add a second accent colour, or use amber as a fill or heading colour.
- **Don't** put a label or kicker above a heading.
- **Don't** use arrow buttons or icon tiles for actions; actions are underlined words or the ruled button.
- **Don't** add a design feature that a lab member cannot drive by editing a file in `content/`.
