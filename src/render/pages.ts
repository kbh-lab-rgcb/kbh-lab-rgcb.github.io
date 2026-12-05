/**
 * One renderer per page kind, dispatched from `renderPageBody`.
 *
 * Each renderer degrades to a helpful note when its folder is empty, telling
 * the editor which path to add files to rather than showing a blank page.
 */

import { esc, join } from "../html.ts";
import type {
  Album,
  GalleryItem,
  Member,
  Page,
  PublicationYear,
  ResourceGroup,
  ResourceItem,
  Site,
} from "../content/types.ts";
import {
  alumnusCard,
  emptyNote,
  image,
  leadPersonCard,
  linkList,
  personCard,
  rosterList,
  sectionBlock,
  sectionHead,
  stop,
  storyBlock,
  storyRow,
} from "./components.ts";
import { excerpt, field } from "../content/text.ts";
import { hrefTo, rel } from "./url.ts";

/** Find a page by kind, so the home page can borrow from the others. */
function pageOf(site: Site, kind: Page["kind"]): Page | undefined {
  return site.pages.find((page) => page.kind === kind);
}

function isLead(member: Member): boolean {
  return (
    /principal investigator|^pi$|group leader|scientist [a-z]$|professor/i.test(member.role) ||
    /^(yes|true)$/i.test(member.fields.lead ?? "")
  );
}

/* ------------------------------------------------------------ Team groups */

/**
 * How the team page is divided, in the order the sections appear.
 *
 * Membership is read from each person's `role:` line, so nobody has to maintain
 * a second list that can drift out of step with the cards themselves. Somebody
 * whose role does not match anything here still appears — under `Team` at the
 * end — because a person quietly vanishing from the page is far worse than a
 * person filed under a vague heading.
 *
 * The patterns are ordered and first match wins, which is what keeps
 * "Project Assistant" and "Project Associate" apart: they read almost the same
 * and belong in different sections.
 */
type TeamGroup = {
  id: string;
  title: string;
  /** Shown under the heading. Empty means no subtitle. */
  lead: string;
  match: RegExp;
};

const TEAM_GROUPS: TeamGroup[] = [
  {
    id: "scholars",
    title: "Research scholars",
    lead: "Doctoral students and research fellows.",
    match:
      /ph\.?\s?d|doctoral|research scholar|\bjrf\b|\bsrf\b|junior research fellow|senior research fellow|project associate|research fellow|postdoc|post-doctoral/i,
  },
  {
    id: "technical",
    title: "Laboratory management",
    lead: "Day-to-day running of the laboratory, consultancy services, and the animal house.",
    // "Lab Manager" has to be caught here rather than falling through to the
    // support group below, which matches lab *assistant* and nothing else.
    match:
      /technical manager|technical officer|technical assistant|technician|lab(oratory)?\s*manager|facility manager/i,
  },
  {
    id: "project",
    title: "Project staff",
    lead: "",
    match: /project assistant|project staff/i,
  },
  {
    id: "support",
    title: "Laboratory support",
    lead: "",
    match: /lab(oratory)?\s*(assistant|attendant|helper)|support staff/i,
  },
];

const UNGROUPED: TeamGroup = { id: "other", title: "Team", lead: "", match: /(?:)/ };

/**
 * The alumni page, in the order the sections appear.
 *
 * Post-doctoral fellows sit above doctoral students, and the MSc students who
 * did their final project here are given a section of their own at the same
 * weight rather than a footnote — that project is, for most of them, the whole
 * of their research training.
 */
const ALUMNI_GROUPS: TeamGroup[] = [
  {
    id: "postdoc",
    title: "Post-doctoral alumni",
    lead: "",
    match: /post-?\s?doc|research associate|\bpda\b/i,
  },
  {
    id: "phd",
    title: "PhD alumni",
    lead: "",
    match: /ph\.?\s?d|doctoral|research scholar/i,
  },
  {
    id: "msc",
    title: "BRIC-RGCB MSc alumni",
    lead: "MSc Biotechnology students who carried out their final project in the laboratory.",
    match: /m\.?\s?sc|masters?|dissertation student/i,
  },
  {
    id: "project",
    title: "Project associates and fellows",
    lead: "People who worked on funded projects in the laboratory before moving on.",
    match:
      /project associate|project assistant|project fellow|project staff|\bsrf\b|\bjrf\b|senior research fellow|junior research fellow|research fellow/i,
  },
];

const ALUMNI_UNGROUPED: TeamGroup = { id: "other", title: "Alumni", lead: "", match: /(?:)/ };

/** Alumni by group, in `ALUMNI_GROUPS` order, skipping groups nobody is in. */
function groupAlumni(members: Member[]): { group: TeamGroup; people: Member[] }[] {
  const resolve = (member: Member): TeamGroup => {
    const explicit = member.fields.group?.trim().toLowerCase();
    const named = explicit
      ? ALUMNI_GROUPS.find(
          (group) => group.id === explicit || group.title.toLowerCase() === explicit,
        )
      : undefined;
    return named ?? ALUMNI_GROUPS.find((g) => g.match.test(member.role)) ?? ALUMNI_UNGROUPED;
  };

  return [...ALUMNI_GROUPS, ALUMNI_UNGROUPED]
    .map((group) => ({ group, people: members.filter((member) => resolve(member) === group) }))
    .filter((section) => section.people.length > 0);
}

function groupFor(member: Member): TeamGroup {
  // An explicit `group:` line always wins, for the roles no pattern can guess.
  const explicit = member.fields.group?.trim().toLowerCase();
  if (explicit) {
    const named = TEAM_GROUPS.find(
      (group) => group.id === explicit || group.title.toLowerCase() === explicit,
    );
    if (named) return named;
  }
  return TEAM_GROUPS.find((group) => group.match.test(member.role)) ?? UNGROUPED;
}

/** Members by group, in `TEAM_GROUPS` order, skipping groups nobody is in. */
function groupTeam(members: Member[]): { group: TeamGroup; people: Member[] }[] {
  return [...TEAM_GROUPS, UNGROUPED]
    .map((group) => ({
      group,
      people: members.filter((member) => groupFor(member) === group),
    }))
    .filter((section) => section.people.length > 0);
}

/**
 * The people the home page previews.
 *
 * Laboratory management comes first — they are who a visitor, a collaborator or
 * a consultancy client actually deals with — and then the doctoral students and
 * fellows. Project and support staff appear in full on the team page.
 *
 * `sort` is stable, so within each of the two ranks people keep the order their
 * filenames give them.
 */
const HOME_GROUPS = ["technical", "scholars"];

function homePeople(members: Member[]): Member[] {
  return members
    .filter((member) => !isLead(member) && HOME_GROUPS.includes(groupFor(member).id))
    .sort((a, b) => HOME_GROUPS.indexOf(groupFor(a).id) - HOME_GROUPS.indexOf(groupFor(b).id));
}

/**
 * The page's prose blocks, in filename order.
 *
 * Sections and stories arrive from two different folders but share one
 * numbering: the `NN-` prefix decides where each one sits. Moving a story above
 * the overview is therefore a rename, which is the only ordering rule anybody
 * editing this site has to know.
 */
function sectionsBlock(page: Page, depth: number): string {
  const blocks = [
    // On a tie the section goes first: prose framing tends to introduce the
    // stories beneath it rather than follow them.
    ...page.sections.map((section) => ({
      order: section.order,
      tie: 0,
      render: () => sectionBlock(section, depth, true),
    })),
    ...page.stories.map((story) => ({
      order: story.order,
      tie: 1,
      render: () => storyBlock(story, depth),
    })),
  ].sort((a, b) => a.order - b.order || a.tie - b.tie);

  // Stories descend by scale within the places their numbers give them, so a
  // section numbered between two stories still sits between them.
  const descent = byScale(page.stories, (story) => field(story.fields, "scale"));
  let next = 0;
  return blocks
    .map((block) => (block.tie === 1 ? storyBlock(descent[next++]!, depth) : block.render()))
    .join("");
}

/**
 * The page's opening prose: the body of `page.txt` followed by any `text/`
 * sections. Renders nothing at all when the page has neither.
 */
function introBlock(page: Page, depth: number): string {
  const parts = [
    page.introHtml ? `<div class="prose">${page.introHtml}</div>` : "",
    sectionsBlock(page, depth),
  ].filter(Boolean);
  if (parts.length === 0) return "";
  return `<section class="section"><div class="container">${parts.join("")}</div></section>`;
}

/* ------------------------------------------------------------------- Home */

const UNIT_METRES: Record<string, number> = { km: 1e3, m: 1, cm: 1e-2, mm: 1e-3, "µm": 1e-6, um: 1e-6, nm: 1e-9, "å": 1e-10, pm: 1e-12 };

/** "10 µm · cells" → metres, or null when the line is not a measure. */
function metres(scale: string): number | null {
  const match = /^\s*([\d.]+)\s*(km|m|cm|mm|µm|um|nm|å|pm)(?![a-zµå])/i.exec(scale.split("·")[0] ?? "");
  if (!match) return null;
  const unit = UNIT_METRES[match[2]!.toLowerCase()];
  return unit === undefined ? null : Number(match[1]) * unit;
}

/**
 * A descent: items with a `scale:` line ordered from the largest scale to the
 * smallest, so a list reads from patient to molecule. Items with the same
 * scale, and items with none (which go last), keep their filename order.
 */
function byScale<T>(items: T[], scaleOf: (item: T) => string): T[] {
  return items
    .map((item, index) => ({ item, index, value: metres(scaleOf(item)) }))
    .sort((a, b) => {
      if (a.value === null || b.value === null) {
        return a.value === b.value ? a.index - b.index : a.value === null ? 1 : -1;
      }
      return b.value - a.value || a.index - b.index;
    })
    .map((entry) => entry.item);
}

/**
 * The home page's opening: the research line as the page's one heading, the
 * first `text/` section's words under it, the three ways on, and the first
 * banner image beside it as a still figure.
 *
 * Only the first image in `banner/` is used. The home page used to turn every
 * image there into a slideshow; it now holds one picture still, which is what a
 * figure is. Its legend and scale are optional `banner-caption:` and
 * `banner-scale:` lines in `page.txt`.
 */
function homeHero(site: Site, page: Page, depth: number): string {
  const welcome = page.sections[0];
  const picture = page.banners[0];
  const heading = page.tagline || site.config.tagline || site.config.labName || site.config.name;
  const caption = field(page.fields, "banner-caption", "bannercaption");
  const scale = field(page.fields, "banner-scale", "bannerscale");

  const ways = [
    pageOf(site, "research") && { label: "Our research", page: pageOf(site, "research")! },
    pageOf(site, "publications") && {
      label: "Publications",
      page: pageOf(site, "publications")!,
    },
    pageOf(site, "contact") && { label: "Join the lab", page: pageOf(site, "contact")! },
  ].filter(Boolean) as { label: string; page: Page }[];

  return join([
    `<section class="hero${picture ? "" : " hero--text"}"${stop(welcome?.slug || "introduction", welcome?.title || "Introduction", field(welcome?.fields ?? {}, "scale"))}>`,
    '<div class="hero__text">',
    `<h1 class="hero__title">${esc(heading)}</h1>`,
    welcome ? `<div class="prose hero__lede">${welcome.html}</div>` : "",
    ways.length > 0
      ? `<p class="hero__ways">${ways.map((way) => `<a href="${esc(hrefTo(depth, way.page))}">${esc(way.label)}</a>`).join("")}</p>`
      : "",
    "</div>",
    picture
      ? join([
          '<figure class="hero__figure">',
          image(picture, depth, {
            alt: caption || "Microscopy image from the laboratory",
            sizes: "(max-width: 900px) 100vw, 34rem",
            eager: true,
          }),
          join([
            "<figcaption>",
            '<span class="hero__label">Figure 1</span>',
            scale ? `<span class="hero__scale">${esc(scale)}</span>` : "",
            caption ? `<span class="hero__caption">${esc(caption)}</span>` : "",
            "</figcaption>",
          ]),
          "</figure>",
        ])
      : "",
    "</section>",
  ]);
}

/** A heading with a plain text link to the page that holds the rest. */
function moreLink(depth: number, target: Page | undefined, label: string): string {
  if (!target) return "";
  return `<p class="more-link"><a href="${esc(hrefTo(depth, target))}">${esc(label)}</a></p>`;
}

function renderHome(site: Site, page: Page, depth: number): string {
  const teamPage = pageOf(site, "team");
  const publicationsPage = pageOf(site, "publications");
  const linksPage = pageOf(site, "links");

  /*
   * The page the research stories live on, found by the fact that it has them
   * rather than by its name. Moving the stories into a folder of their own, or
   * back in beside the research overview, is then a matter of moving files —
   * which is the only kind of change the people editing this site can make.
   */
  const storiesPage = site.pages.find((page) => page.stories.length > 0);

  /*
   * Every one of them, rather than the first few. Research stories are written
   * a few a year, and one silently missing from the front page is a far worse
   * surprise than a longer list. A story that should not be here says
   * `home: no` for itself.
   */
  const stories = byScale(
    (storiesPage?.stories ?? []).filter((story) => story.onHome),
    (story) => field(story.fields, "scale"),
  );

  const members = teamPage?.members ?? [];
  const preview = homePeople(members).slice(0, 8);
  const lead = members.find(isLead);
  const recent = publicationsPage?.publicationYears[0];
  const featured = (linksPage?.links ?? []).filter((link) => link.featured);
  const paperTotal = (publicationsPage?.publicationYears ?? []).reduce(
    (total, year) => total + year.items.length,
    0,
  );

  // The first section opens the hero; the rest follow it as ordinary blocks.
  const rest = { ...page, sections: page.sections.slice(1), introHtml: "" };

  return join([
    homeHero(site, page, depth),

    page.sections.length === 0
      ? `<section class="section">${emptyNote(
          "Add an introduction by creating a text file in",
          "content/pages/01-home/text/01-welcome.txt",
        )}</section>`
      : "",

    introBlock(rest, depth),

    stories.length > 0 && storiesPage
      ? join([
          // Each story is its own stop, so the rail descends through them.
          '<section class="section">',
          sectionHead({ title: "What we are working on" }),
          '<ol class="story-list">',
          stories
            .map((story) =>
              storyRow(
                {
                  title: story.title,
                  // Each fallback is a shorter thing the editor has already
                  // written, so a story that only got as far as a title and a
                  // paragraph still reads properly in the list.
                  body: story.excerpt || story.lead || excerpt(story.text, 160),
                  href: `${hrefTo(depth, storiesPage)}#${story.slug}`,
                  figure: story.figure,
                  tag: story.tag,
                  scale: field(story.fields, "scale"),
                  id: `story-${story.slug}`,
                },
                depth,
              ),
            )
            .join(""),
          "</ol>",
          moreLink(depth, storiesPage, `All ${storiesPage.title.toLowerCase()}`),
          "</section>",
        ])
      : "",

    lead
      ? join([
          `<section class="section"${stop("principal-investigator", "Principal investigator")}>`,
          sectionHead({ title: "Principal investigator" }),
          leadPersonCard(lead, depth),
          "</section>",
        ])
      : "",

    recent && publicationsPage
      ? join([
          `<section class="section"${stop("publications", `Papers from ${recent.year}`)}>`,
          sectionHead({
            title: `Publications from ${recent.year}`,
            lead:
              paperTotal > 0
                ? `${paperTotal} paper${paperTotal === 1 ? "" : "s"} from the laboratory in all.`
                : "",
          }),
          '<ul class="pub-list">',
          recent.items
            .slice(0, 4)
            .map(
              (item) =>
                `<li class="pub"><p class="pub__citation">${item.html}</p>${linkList(item.links, "pub__links")}</li>`,
            )
            .join(""),
          "</ul>",
          moreLink(depth, publicationsPage, "All publications"),
          "</section>",
        ])
      : "",

    // Laboratory management and the research scholars. Project and support
    // staff are listed in full on the team page rather than here.
    preview.length > 0 && teamPage
      ? join([
          `<section class="section"${stop("people", "Who you will work with")}>`,
          sectionHead({
            title: "Who you will work with",
            lead: `${members.length} people in the laboratory.`,
          }),
          '<div class="people">',
          preview.map((member) => personCard(member, depth)).join(""),
          "</div>",
          moreLink(depth, teamPage, "The full team"),
          "</section>",
        ])
      : "",

    featured.length > 0
      ? join([
          `<section class="section"${stop("elsewhere", "Institute resources")}>`,
          sectionHead({ title: "Institute resources" }),
          `<ul class="link-list">${featured.map((link) => linkRow(link)).join("")}</ul>`,
          "</section>",
        ])
      : "",
  ]);
}

/* --------------------------------------------------------------- Research */

function renderSectionsPage(page: Page, depth: number, folder: string): string {
  return (
    introBlock(page, depth) ||
    `<section class="section"><div class="container">${emptyNote(
      "Add content by creating a text file in",
      `${folder}/text/01-overview.txt`,
    )}</div></section>`
  );
}

/* ------------------------------------------------------------------- Team */

function renderTeam(page: Page, depth: number, folder: string): string {
  const lead = page.members.find(isLead);
  const rest = page.members.filter((member) => member !== lead);
  const sections = groupTeam(rest);

  return join([
    introBlock(page, depth),

    lead
      ? join([
          `<section class="section"${stop("principal-investigator", "Principal investigator")}>`,
          sectionHead({ title: "Principal investigator" }),
          leadPersonCard(lead, depth),
          "</section>",
        ])
      : "",

    // One section per group, each a stop on the rail with its head count.
    sections
      .map((section) =>
        join([
          `<section class="section"${stop(section.group.id, section.group.title, String(section.people.length))}>`,
          sectionHead({ title: section.group.title, lead: section.group.lead }),
          '<div class="people">',
          section.people.map((member) => personCard(member, depth)).join(""),
          "</div>",
          "</section>",
        ]),
      )
      .join(""),

    page.members.length === 0
      ? join([
          '<section class="section"><div class="container">',
          emptyNote(
            "Add a person by putting a photo and a matching text file in",
            `${folder}/photos/ and ${folder}/text/`,
          ),
          "</div></section>",
        ])
      : "",
  ]);
}

/* ----------------------------------------------------------------- Alumni */

function renderAlumni(page: Page, depth: number, folder: string): string {
  const sections = groupAlumni(page.members);

  return join([
    introBlock(page, depth),

    sections
      .map((section) =>
        join([
          `<section class="section"${stop(section.group.id, section.group.title, String(section.people.length))}>`,
          sectionHead({ title: section.group.title, lead: section.group.lead }),
          '<div class="people">',
          section.people.map((member) => alumnusCard(member, depth)).join(""),
          "</div>",
          "</section>",
        ]),
      )
      .join(""),

    // Short-term visitors close the page as a collapsed list. Everyone who did
    // an MSc project or held a project post here gets a card in a section
    // above — only people passing through briefly are folded away.
    page.rosters.length > 0
      ? join([
          `<section class="section"${stop("trainees", "Short-term trainees")}>`,
          sectionHead({
            title: "Short-term trainees",
            lead: "Open a list to see names and the college each person came from.",
          }),
          '<div class="roster-grid">',
          page.rosters.map((roster, index) => rosterList(roster, index)).join(""),
          "</div>",
          "</section>",
        ])
      : "",

    page.members.length === 0 && page.rosters.length === 0
      ? join([
          '<section class="section"><div class="container">',
          emptyNote("Add an alumnus by putting a text file in", `${folder}/text/`),
          "</div></section>",
        ])
      : "",
  ]);
}

/* ----------------------------------------------------------- Publications */

/** One year of papers: the heading and the list under it. */
function pubYearBlock(group: PublicationYear, level: 2 | 3 = 2): string {
  const count = `${group.items.length} paper${group.items.length === 1 ? "" : "s"}`;
  // The laboratory's own years are stops on the rail; the PI's other work sits
  // folded away below them and is one stop as a whole.
  const marker = level === 2 && group.year ? stop(`year-${group.year}`, count, group.year) : "";
  return join([
    `<div class="pub-year"${marker}>`,
    `<h${level} class="pub-year__label">${esc(group.year)}</h${level}>`,
    '<ul class="pub-list">',
    group.items
      .map(
        (item) =>
          `<li class="pub"><p class="pub__citation">${item.html}</p>${linkList(item.links, "pub__links")}</li>`,
      )
      .join(""),
    "</ul>",
    "</div>",
  ]);
}

/**
 * The lab's own papers, then the PI's other work below them.
 *
 * The two lists come from two folders and are counted separately, because
 * "how much has this lab published" and "what has the PI put his name to" are
 * different questions and one number cannot answer both. The second list is
 * collapsed: it is longer than the first and it is not what most readers came
 * for, but it is one click away rather than missing.
 */
function renderPublications(page: Page, depth: number, folder: string): string {
  const total = page.publicationYears.reduce((count, year) => count + year.items.length, 0);
  const piTotal = page.piPublicationYears.reduce((count, year) => count + year.items.length, 0);

  if (total === 0 && piTotal === 0) {
    return `<section class="section"><div class="container">${emptyNote(
      "Add papers by creating one file per year in",
      `${folder}/years/2026.txt`,
    )}</div></section>`;
  }

  const piTitle =
    page.fields.pititle || "Other publications from the principal investigator";
  const piLead =
    page.fields.pilead ||
    "Work from before the laboratory was established, and studies guided or " +
      "co-authored elsewhere. These are not counted as the laboratory's own output.";

  return join([
    introBlock(page, depth),
    '<section class="section">',
    total > 0
      ? join([
          sectionHead({
            title: "From the laboratory",
            lead: `${total} paper${total === 1 ? "" : "s"}. ${page.fields.lablead || "Papers with laboratory members among the authors."}`,
          }),
          page.publicationYears.map((group) => pubYearBlock(group)).join(""),
        ])
      : emptyNote("Add the laboratory's own papers to", `${folder}/years/2026.txt`),
    "</section>",

    piTotal > 0
      ? join([
          `<section class="section"${stop("other-publications", "Other work of the PI", String(piTotal))}>`,
          `<details class="pub-aside">`,
          '<summary class="pub-aside__summary">',
          `<span class="pub-aside__title">${esc(piTitle)}</span>`,
          `<span class="pub-aside__count">${piTotal}</span>`,
          "</summary>",
          `<div class="pub-aside__body">`,
          `<p class="section__lead">${esc(piLead)}</p>`,
          page.piPublicationYears.map((group) => pubYearBlock(group, 3)).join(""),
          "</div>",
          "</details>",
          "</section>",
        ])
      : "",
  ]);
}

/* ---------------------------------------------------------------- Gallery */

/** One photo as a lightbox button. Shared by the loose grid and every album. */
function photoButton(item: GalleryItem, depth: number, index: number): string {
  return join([
    `<button class="gallery__item" type="button" data-lightbox`,
    // The lightbox shows the largest variant, not the thumbnail.
    ` data-full="${esc(rel(depth, item.photo.src))}"`,
    ` data-caption="${esc(item.caption || item.title)}"`,
    `>`,
    image(item.photo, depth, {
      alt: item.caption || item.title,
      sizes: "(max-width: 600px) 50vw, 14rem",
    }),
    item.caption ? `<span class="gallery__caption">${esc(item.caption)}</span>` : "",
    "</button>",
  ]);
}

/**
 * A grid of photos.
 *
 * `data-lightbox-group` scopes the arrows: open a photo from the conference
 * album and pressing → walks that album, rather than running on through every
 * photograph on the page.
 */
function photoGrid(items: GalleryItem[], depth: number, group: string): string {
  return join([
    `<div class="gallery" data-lightbox-group="${esc(group)}">`,
    items.map((item, index) => photoButton(item, depth, index)).join(""),
    "</div>",
  ]);
}

/**
 * An album: a stack of prints that opens into a grid.
 *
 * A native `<details>`, like the alumni rosters — it opens with JavaScript
 * switched off, it is keyboard operable for free, and the browser's own
 * find-in-page opens it to reveal a match inside. The closed state stacks three
 * of the album's photos on top of each other, because a single flat thumbnail
 * gives the reader no hint that there is more behind it.
 */
function albumBlock(album: Album, depth: number, index: number): string {
  const sheets = [album.cover, ...album.items.filter((item) => item !== album.cover)].slice(0, 3);
  const total = album.items.length;

  return join([
    `<details class="album">`,
    '<summary class="album__summary">',
    '<span class="album__stack">',
    // Painted back to front, so the cover ends up on top with no z-index race.
    sheets
      .map((item, position) =>
        join([
          `<span class="album__sheet" data-sheet="${position + 1}">`,
          image(item.photo, depth, { alt: "", sizes: "(max-width: 700px) 45vw, 16rem" }),
          "</span>",
        ]),
      )
      .reverse()
      .join(""),
    "</span>",
    '<span class="album__meta">',
    `<span class="album__title">${esc(album.title)}</span>`,
    album.date ? `<span class="album__date">${esc(album.date)}</span>` : "",
    `<span class="album__count">${total} photo${total === 1 ? "" : "s"}</span>`,
    album.caption ? `<span class="album__caption">${esc(album.caption)}</span>` : "",
    "</span>",
    "</summary>",
    `<div class="album__body">`,
    photoGrid(album.items, depth, album.slug),
    "</div>",
    "</details>",
  ]);
}

function renderGallery(page: Page, depth: number, folder: string): string {
  const loose = page.gallery;
  const albums = page.albums;

  return join([
    introBlock(page, depth),
    '<section class="section"><div class="container">',
    albums.length > 0
      ? join([
          // The heading only earns its space when there is a second group of
          // photos below it to be distinguished from.
          loose.length > 0 ? sectionHead({ title: "Albums" }) : "",
          '<div class="album-grid">',
          albums.map((album, index) => albumBlock(album, depth, index)).join(""),
          "</div>",
        ])
      : "",
    loose.length > 0
      ? join([
          albums.length > 0 ? sectionHead({ title: "More photos" }) : "",
          photoGrid(loose, depth, "photos"),
        ])
      : "",
    loose.length === 0 && albums.length === 0
      ? emptyNote("Add photos to", `${folder}/photos/`)
      : "",
    "</div></section>",
  ]);
}

/* ---------------------------------------------------------------- Contact */

function renderContact(site: Site, page: Page, depth: number): string {
  const { config } = site;

  return join([
    '<section class="section"><div class="container">',
    '<div class="contact-grid">',

    config.address.length > 0
      ? join([
          `<div class="contact-card">`,
          "<h2>Address</h2>",
          `<address>${config.address.map((line) => esc(line)).join("<br>")}</address>`,
          "</div>",
        ])
      : "",

    config.emails.length > 0
      ? join([
          `<div class="contact-card">`,
          "<h2>Email</h2><ul>",
          config.emails
            .map(
              (entry) =>
                `<li><span class="contact-card__label">${esc(entry.label)}</span><a href="mailto:${esc(entry.value)}">${esc(entry.value)}</a></li>`,
            )
            .join(""),
          "</ul></div>",
        ])
      : "",

    config.phones.length > 0
      ? join([
          `<div class="contact-card">`,
          "<h2>Phone</h2><ul>",
          config.phones
            .map(
              (entry) =>
                `<li><span class="contact-card__label">${esc(entry.label)}</span><a href="tel:${esc(entry.value.replace(/[^\d+]/g, ""))}">${esc(entry.value)}</a></li>`,
            )
            .join(""),
          "</ul></div>",
        ])
      : "",

    "</div>",
    "</div></section>",
    introBlock(page, depth),
  ]);
}

/* ------------------------------------------------------------------ Links */

/** An outgoing link as one row: its title, what it is, and where it goes. */
/** `level` follows the heading the list sits under: h2 straight under a page title, h3 under a section. */
function linkRow(link: { title: string; url: string; description: string }, level: 2 | 3 = 3): string {
  let host = "";
  try {
    host = new URL(link.url).hostname.replace(/^www\./, "");
  } catch {
    host = link.url;
  }
  return join([
    '<li class="link-row">',
    `<h${level} class="link-row__title"><a href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">${esc(link.title)}</a></h${level}>`,
    link.description ? `<p class="link-row__body">${esc(link.description)}</p>` : "",
    `<p class="link-row__host">${esc(host)}</p>`,
    "</li>",
  ]);
}

function renderLinks(page: Page, depth: number, folder: string): string {
  return join([
    introBlock(page, depth),
    '<section class="section"><div class="container">',
    page.links.length > 0
      ? `<ul class="link-list">${page.links.map((link) => linkRow(link, 2)).join("")}</ul>`
      : emptyNote("Add a link by creating a text file in", `${folder}/links/`),
    "</div></section>",
  ]);
}

/* ------------------------------------------------------------- Resources */

/**
 * One repository or code block as a card.
 *
 * The card links to the item's own page rather than straight out to GitHub,
 * because the page is where the explanation lives — what it does, what it
 * needs, how to run it — and that is the thing this section exists to add on
 * top of a bare repository listing.
 */
function resourceRow(item: ResourceItem, depth: number): string {
  const files = item.downloads.length;
  let host = "";
  if (item.repo) {
    try {
      host = new URL(item.repo.url).hostname.replace(/^www\./, "");
    } catch {
      host = "";
    }
  }
  const meta = [
    item.language,
    files > 0 ? `${files} file${files === 1 ? "" : "s"}` : "",
    host,
  ].filter(Boolean);

  return join([
    '<li class="link-row">',
    `<h3 class="link-row__title"><a href="${esc(rel(depth, item.path))}">${esc(item.title)}</a></h3>`,
    item.summary ? `<p class="link-row__body">${esc(item.summary)}</p>` : "",
    meta.length > 0
      ? `<p class="link-row__host">${meta.map((part) => esc(part)).join(" · ")}</p>`
      : "",
    "</li>",
  ]);
}

/**
 * The Resources landing page: every branch, with its items under it.
 *
 * Branches are rendered in folder order and named by their own folders, so the
 * page grows a section the day somebody adds one — the two the lab started
 * with are not special-cased anywhere.
 */
function renderResources(page: Page, depth: number, folder: string): string {
  if (page.resourceGroups.length === 0) {
    return join([
      introBlock(page, depth),
      `<section class="section"><div class="container">${emptyNote(
        "Add a repository or a code block by creating a folder in",
        `${folder}/1-repositories/01-my-repo/item.txt`,
      )}</div></section>`,
    ]);
  }

  return join([
    introBlock(page, depth),
    page.resourceGroups
      .map((group) =>
        join([
          `<section class="section"${stop(group.slug, group.title, String(group.items.length))}>`,
          sectionHead({ title: group.title, lead: group.lead }),
          '<ul class="link-list">',
          group.items.map((item) => resourceRow(item, depth)).join(""),
          "</ul>",
          "</section>",
        ]),
      )
      .join(""),
  ]);
}

/* --------------------------------------------------------------- Dispatch */

export function renderPageBody(site: Site, page: Page, depth: number): string {
  const folder = `content/pages/${page.slug}`;
  switch (page.kind) {
    case "home":
      return renderHome(site, page, depth);
    case "team":
      return renderTeam(page, depth, folder);
    case "alumni":
      return renderAlumni(page, depth, folder);
    case "publications":
      return renderPublications(page, depth, folder);
    case "gallery":
      return renderGallery(page, depth, folder);
    case "contact":
      return renderContact(site, page, depth);
    case "links":
      return renderLinks(page, depth, folder);
    case "resources":
      return renderResources(page, depth, folder);
    default:
      return renderSectionsPage(page, depth, folder);
  }
}

/** Meta description: the page's own words where it has any. */
export function descriptionFor(site: Site, page: Page): string {
  const fromIntro = page.introHtml.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  const text =
    page.tagline ||
    fromIntro ||
    page.sections[0]?.text ||
    site.config.description ||
    site.config.tagline;
  return text.length > 300 ? `${text.slice(0, 297).trimEnd()}…` : text;
}
