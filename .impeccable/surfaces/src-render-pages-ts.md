---
version: 1
slug: "src-render-pages-ts"
primary_target: "src/render/pages.ts"
related_targets: ["src/render/layout.ts","src/styles"]
---

# KBH Lab site: Scale Descent

Scope: the whole public site (home first, then every page through the shared shell). Visitor mode: Read. Audience, job and constraints live in PRODUCT.md.

Confirmed with the user (2026-12-06): replace the current "AI-looking" world (navy + cyan neon, gradient logo tile, sliding arrows, hover lifts, scroll reveals, slideshow). Academic lab register. Keep a light/dark toggle (light default). One still hero image on home, no slideshow; interior pages carry no banner. No reference site; craft bar is the chosen world's board.

## Direction contract

THESIS: The site reads as a descent through biological scale, from patients and mouse models to tissue, immune cells, membrane and the S1P molecule. A scale rail in the margin says where each section sits. It refuses the category default of hero slideshow, card grid and arrow buttons.

OWN-WORLD: Surface ground #F3F6F7 deepening toward a deep-ink #0F2233 footer; chalk-white text at depth. One lamp-amber #C98B2B marker for "you are here" and link underlines. Rail slate #8FA3B3. Public Sans headings, Literata reading text; measures, years and counts in Public Sans with tabular figures (revised 2026-12-06: the mono slashed zero read as a typo); JetBrains Mono only for code and file names. No cards, shadows, gradients-on-chrome, glows or hover motion: rules, the rail and type do the structuring. Dark mode is the page at depth: ink ground, chalk text, the same amber.

STORY: A visitor learns in one screen what the lab studies (resolution of inflammation; S1P) and at what scales, trusts the record through real stories, papers and people, and finds Research, Publications and "Join the lab" as plain underlined links.

FIRST VIEWPORT: Standard header, with the brand left and a text nav right (current page underlined amber) plus a "Dark" text toggle. A left scale rail (about 240px) lists the page's sections as stops, each with a mono scale value, title and amber dot on the current stop; it is the page's contents. Main column: H1 (no label above it; its scale lives in the rail) "Cellular dynamics of resolving inflammation" about 54px, the welcome paragraph at about 18px, then three underlined links. Right: the home banner image as a still "Figure 1" tagged with its scale. The next section's opener shows below the fold line.

FORM: Chosen challenger "Scale Descent" (catalog rivers-tides-ocean-depths-mesophotic-deep-dive, won in the bolder re-roll, round 1); seed:b845051dddc95af4. Signature interaction: the rail is a gauge, one scale line down the full page with a tick per section, and its single amber lamp travels down the line to the section being read. Motion grammar (revised with the user 2026-12-06, "Quiet and useful"): motion only where it explains a change. The lamp's travel is the focal moment; links and controls fade their colour; the theme crossfades; the photo viewer, disclosures and the phone menu fade in; the home opening settles once on load with the figure coming into focus. No hover lifts, sliding arrows, bounces or scroll reveals; reduced motion keeps fades and drops travel.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Unresolved

- Each section's scale comes from an optional `scale:` line in its content file. Values added to existing files are first guesses for the lab to correct.
