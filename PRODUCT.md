# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
No single audience leads; the site must serve each of these equally:

- **Prospective students and postdocs** deciding whether to apply to the lab.
- **Fellow scientists and possible collaborators** checking the lab's work and publications.
- **Funders, grant panels and institute reviewers** checking the lab's track record.
- **Current lab members** using it for shared resources, code and links.

## Product Purpose
The website of the KBH Lab (Cancer Research Programme 7, CRP7), led by Dr. K.B. Harikumar at BRIC-Rajiv Gandhi Centre for Biotechnology, Thiruvananthapuram. The lab studies the cellular dynamics of resolving inflammation, with special reference to sphingolipids, especially sphingosine 1-phosphate (S1P) and how it shapes immunity and cancer.

A visit succeeds when the visitor, whoever they are, understands what the lab studies and why it matters, trusts the people and record behind it, and knows how to get in touch to join or collaborate. These goals carry equal weight.

## Positioning
The lab's own research focus: resolution of inflammation as an active, controlled process, and the sphingolipid (S1P) signals that govern it, followed from autoimmunity to pancreatic, colorectal and liver cancer.

## Operating Context
- Lab members with no coding knowledge keep the site current by editing files in `content/` (often from GitHub's web editor). Each push rebuilds and republishes the site in about two minutes via GitHub Actions.
- One folder under `content/pages/` is one page and one navigation item; a photo and its text file share a filename.
- Content changes often and is uneven: missing photos, empty files and new pages must still render sensibly.

## Capabilities and Constraints
- Small custom TypeScript static site generator (no framework, no server); output is built into `docs/` and served from GitHub Pages.
- Pages: home, research, stories, team (with per-person profile pages), alumni, publications (lab papers and the PI's other work, by year), gallery with albums, contact, links, resources (repositories and code blocks).
- **Binding constraint:** design work must keep the "edit a file in `content/`, no code" workflow intact. New design features must be driven by content files lab members can edit, and must degrade gracefully when content is missing.

## Evidence on Hand
- Real lab copy in `content/pages/*/text/`, lab details in `content/site.json`.
- Team and alumni photos and bios, publication lists by year, research funding and completed grants, stories, gallery photos, resources.
- Do not invent publications, grants, members, testimonials, or claims about the lab's results.

## Product Principles
1. Serve every visitor equally: students, scientists, reviewers and lab members each find what they came for without one audience crowding out another.
2. The science leads; design makes it clear and credible, never louder than the work.
3. Anyone in the lab can update anything by editing a file; design never adds a step that needs a developer.
4. Real record only: show the lab's actual people, papers and grants, never placeholders presented as fact.
