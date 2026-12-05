/**
 * Reusable markup fragments.
 *
 * Every one of these takes `depth` so image and link URLs come out relative to
 * the page being rendered. See `url.ts` for why.
 */

import { attr, cls, esc, join } from "../html.ts";
import type {
  Img,
  Member,
  ProfileEntry,
  ProfileLink,
  Publication,
  Roster,
  Section,
  Story,
} from "../content/types.ts";
import { iconForLink } from "./icons.ts";
import { field } from "../content/text.ts";
import { rel } from "./url.ts";

/**
 * A collapsible list of names and where they came from.
 *
 * A native `<details>` rather than a scripted panel: it opens and closes with
 * JavaScript switched off, it is keyboard operable for free, and the browser's
 * own find-in-page will open it to reveal a match. The count sits in the
 * summary so the reader knows the size of the list before opening it.
 */
export function rosterList(roster: Roster, index = 0): string {
  return join([
    `<details class="roster">`,
    '<summary class="roster__summary">',
    `<span class="roster__title">${esc(roster.title)}</span>`,
    `<span class="roster__count">${roster.entries.length}</span>`,
    "</summary>",
    '<ol class="roster__list">',
    roster.entries
      .map((entry) =>
        join([
          '<li class="roster__item">',
          `<span class="roster__name">${esc(entry.name)}</span>`,
          entry.affiliation
            ? `<span class="roster__affiliation">${esc(entry.affiliation)}</span>`
            : "",
          "</li>",
        ]),
      )
      .join(""),
    "</ol>",
    "</details>",
  ]);
}

/**
 * Marks an element as a stop on the page's scale rail.
 *
 * The rail in the left margin is the page's contents: every element carrying
 * these attributes becomes one entry, in document order, with `label` (a scale
 * such as `10 µm · cells`, a year, a count) set beside the title. The shell
 * reads them back out of the rendered body, so a renderer only has to say what
 * its sections are and the rail can never list a section the page lacks.
 *
 * Attribute order is fixed (`id`, `data-stop`, `data-scale`) because
 * `railStops` in layout.ts matches it.
 */
export function stop(id: string, title: string, label = ""): string {
  return join([
    ` id="${esc(id)}" data-stop="${esc(title)}"`,
    label ? ` data-scale="${esc(label)}"` : "",
  ]);
}

/** An `<img>` with srcset, intrinsic size and lazy loading. */
export function image(
  picture: Img,
  depth: number,
  options: { alt?: string; sizes?: string; eager?: boolean; className?: string } = {},
): string {
  const alt = options.alt ?? picture.alt ?? "";
  return join([
    "<img",
    attr("src", rel(depth, picture.src)),
    picture.srcset
      ? attr(
          "srcset",
          picture.srcset
            .split(", ")
            .map((entry) => {
              const [path, width] = entry.split(" ");
              return `${rel(depth, path ?? "")} ${width ?? ""}`;
            })
            .join(", "),
        )
      : "",
    options.sizes && picture.srcset ? attr("sizes", options.sizes) : "",
    // Width/height reserve space and stop the page jumping as images arrive.
    picture.width > 0 ? attr("width", picture.width) : "",
    picture.height > 0 ? attr("height", picture.height) : "",
    ` alt="${esc(alt)}"`,
    options.eager ? ' loading="eager" fetchpriority="high"' : ' loading="lazy" decoding="async"',
    attr("class", options.className),
    ">",
  ]);
}

/**
 * Profile and citation links.
 *
 * Returns an empty string when the list is empty, so a person or paper with no
 * links renders no element at all — no stray container, no gap.
 */
export function linkList(links: ProfileLink[], className = "profile-links"): string {
  if (links.length === 0) return "";
  const items = links
    .map(
      (link) =>
        `<li><a class="profile-link" href="${esc(link.url)}" target="_blank" rel="noopener noreferrer">` +
        `${iconForLink(link.kind)}<span>${esc(link.label)}</span></a></li>`,
    )
    .join("");
  return `<ul class="${esc(className)}">${items}</ul>`;
}

/**
 * A section's heading and the line under it.
 *
 * There is deliberately no label above the heading: a heading says what the
 * section is on its own, and anything a label would add (a count, a year)
 * belongs in the lead line or the rail beside it.
 */
export function sectionHead(options: { title: string; lead?: string; level?: 1 | 2 }): string {
  const tag = options.level === 1 ? "h1" : "h2";
  return join([
    `<div class="section__head">`,
    `<${tag}>${esc(options.title)}</${tag}>`,
    options.lead ? `<p class="section__lead">${esc(options.lead)}</p>` : "",
    "</div>",
  ]);
}

/**
 * The shared shape of a prose block: a text column, and a figure beside it when
 * one has been paired.
 *
 * Everything optional here draws nothing at all when it is absent — a section
 * with no scale or tag emits no empty meta line — which is what lets one
 * function serve both a two-line text section and a full research story.
 *
 * The meta line, callout and citations sit *inside* the text column rather than
 * beside it. They are grid children otherwise, and a two-column block would put
 * the "why it matters" line where the picture should be.
 */
function prosePanel(
  parts: {
    id: string;
    /** Subject line under the heading, from a story's `tag:`. */
    tag?: string;
    /** Biological scale, from `scale:`; labels the block's stop on the rail. */
    scale?: string;
    title: string;
    lead?: string;
    entries?: ProfileEntry[];
    html: string;
    why?: string;
    papers?: Publication[];
    figure: Img | null;
    caption: string;
    modifier?: string;
  },
  depth: number,
  showTitle = true,
): string {
  const papers = parts.papers ?? [];

  /*
   * The prose, callout and citations are direct children of the block, with no
   * wrapper around them. That is load-bearing: a wrapper is a block box of its
   * own, and any box that establishes a formatting context — a grid, a flex
   * container, anything with `overflow` — refuses to overlap a float at all. It
   * would sit in a narrow column beside the picture for its whole height rather
   * than closing over the bottom of it, which is the entire point of the float.
   */
  const text = join([
    '<div class="prose">',
    showTitle ? `<h2 class="block-title">${esc(parts.title)}</h2>` : "",
    showTitle && (parts.scale || parts.tag)
      ? join([
          '<p class="block-meta">',
          parts.scale ? `<span class="block-meta__scale">${esc(parts.scale)}</span>` : "",
          parts.tag ? `<span>${esc(parts.tag)}</span>` : "",
          "</p>",
        ])
      : "",
    parts.lead ? `<p class="section__lead">${esc(parts.lead)}</p>` : "",
    cvList(parts.entries ?? []),
    parts.html,
    "</div>",

    parts.why
      ? join([
          '<aside class="callout">',
          `<p><span class="callout__label">Why it matters</span>${esc(parts.why)}</p>`,
          "</aside>",
        ])
      : "",

    papers.length > 0
      ? join([
          '<div class="section-block__papers">',
          `<p class="section-block__label">${papers.length === 1 ? "Publication" : "Publications"}</p>`,
          '<ul class="pub-list pub-list--trail">',
          papers
            .map(
              (paper) =>
                `<li class="pub"><p class="pub__citation">${paper.html}</p>${linkList(paper.links, "pub__links")}</li>`,
            )
            .join(""),
          "</ul>",
          "</div>",
        ])
      : "",
  ]);

  const classes = cls(
    "section-block",
    parts.figure && "section-block--figure",
    parts.modifier && `section-block--${parts.modifier}`,
  );

  /*
   * The figure is emitted before the prose because it is floated beside it, and
   * a float only wraps the content that follows it in the source. Put it after
   * the text and it drops to the bottom of the block, leaving a column of empty
   * space where the story should have carried on reading.
   */
  return join([
    `<div class="${classes}"${stop(parts.id, parts.title, parts.scale)}>`,
    parts.figure
      ? join([
          '<figure class="figure">',
          image(parts.figure, depth, {
            sizes: "(max-width: 700px) 100vw, 22rem",
            alt: parts.caption || parts.title,
          }),
          parts.caption ? `<figcaption>${esc(parts.caption)}</figcaption>` : "",
          "</figure>",
        ])
      : "",
    text,
    "</div>",
  ]);
}

/**
 * A list of `term — detail` rows: a CV, a list of grants, a list of dates.
 *
 * The term column is fixed rather than shrink-to-fit, so the details all start
 * on the same line down the page. Reading a column of years is the entire point
 * of writing a list this way.
 */
export function cvList(entries: ProfileEntry[], modifier = ""): string {
  if (entries.length === 0) return "";
  return join([
    `<dl class="${cls("cv", modifier && `cv--${modifier}`)}">`,
    entries
      .map((entry) =>
        join([
          '<div class="cv__row">',
          `<dt class="cv__term">${esc(entry.term)}</dt>`,
          `<dd class="cv__detail">${esc(entry.detail)}</dd>`,
          "</div>",
        ]),
      )
      .join(""),
    "</dl>",
  ]);
}

/** A prose block, paired with its figure when one exists. */
export function sectionBlock(section: Section, depth: number, showTitle = true): string {
  return prosePanel(
    {
      id: section.slug,
      scale: field(section.fields, "scale"),
      title: section.title,
      entries: section.entries,
      html: section.html,
      figure: section.figure,
      caption: section.caption,
    },
    depth,
    showTitle,
  );
}

/**
 * A research story: the same block with its optional parts filled in.
 *
 * `papers` arrives already resolved from the publications page, so the
 * citations shown here are the same strings that page prints — a story cannot
 * quietly disagree with the publication list about its own papers.
 */
export function storyBlock(story: Story, depth: number): string {
  return prosePanel(
    {
      id: story.slug,
      tag: story.tag,
      scale: field(story.fields, "scale"),
      title: story.title,
      lead: story.lead,
      html: story.html,
      why: story.why,
      papers: story.papers,
      figure: story.figure,
      caption: story.caption,
      modifier: "story",
    },
    depth,
  );
}

/**
 * A story on the home page, as one row of a list: its figure small at the
 * left, the headline, the scale and subject line, and the short version.
 *
 * A row rather than a card: the stories are read down a column like a table of
 * contents, and the figure is a thumbnail of the real figure, not a backdrop.
 */
export function storyRow(
  options: {
    title: string;
    body: string;
    href: string;
    figure: Img | null;
    tag: string;
    scale: string;
    /** Marks the row as a stop on the rail, under this id. */
    id?: string;
  },
  depth: number,
): string {
  return join([
    `<li class="${cls("story-row", !options.figure && "story-row--plain")}"${options.id ? stop(options.id, options.title, options.scale) : ""}>`,
    options.figure
      ? join([
          '<div class="story-row__figure" aria-hidden="true">',
          image(options.figure, depth, { alt: "", sizes: "(max-width: 700px) 30vw, 10rem" }),
          "</div>",
        ])
      : "",
    '<div class="story-row__text">',
    `<h3 class="story-row__title"><a href="${esc(options.href)}">${esc(options.title)}</a></h3>`,
    options.scale || options.tag
      ? join([
          '<p class="block-meta">',
          options.scale ? `<span class="block-meta__scale">${esc(options.scale)}</span>` : "",
          options.tag ? `<span>${esc(options.tag)}</span>` : "",
          "</p>",
        ])
      : "",
    options.body ? `<p class="story-row__body">${esc(options.body)}</p>` : "",
    "</div>",
    "</li>",
  ]);
}

/**
 * Portrait, or the initials fallback when no photo has been uploaded.
 *
 * The portrait is the link to a person's own page when they have one, because
 * a face is the thing a reader aims at. The name is a link as well — a picture
 * on its own is a poor target for anybody using a screen reader or a keyboard.
 */
function portrait(member: Member, depth: number, sizes: string): string {
  const inside = member.photo
    ? image(member.photo, depth, { alt: `${member.name}, ${member.role}`, sizes })
    : `<div class="person__initials" aria-hidden="true">${esc(member.initials)}</div>`;

  return join([
    '<div class="person__portrait">',
    member.profilePath
      ? `<a class="person__portrait-link" href="${esc(rel(depth, member.profilePath))}" tabindex="-1" aria-hidden="true">${inside}</a>`
      : inside,
    "</div>",
  ]);
}

/** The person's name, linked to their own page when they have one. */
function personName(member: Member, depth: number, level: 2 | 3 = 3): string {
  const tag = `h${level}`;
  return member.profilePath
    ? `<${tag} class="person__name"><a href="${esc(rel(depth, member.profilePath))}">${esc(member.name)}</a></${tag}>`
    : `<${tag} class="person__name">${esc(member.name)}</${tag}>`;
}

/** The "full profile" line at the foot of an entry that has a page. */
function profileLink(member: Member, depth: number): string {
  if (!member.profilePath) return "";
  return `<p class="person__more"><a href="${esc(rel(depth, member.profilePath))}">Full profile</a></p>`;
}

export function personCard(member: Member, depth: number): string {
  return join([
    `<article class="person">`,
    portrait(member, depth, "(max-width: 640px) 40vw, 11rem"),
    '<div class="person__text">',
    personName(member, depth),
    `<p class="person__role">${esc(member.role)}</p>`,
    member.focus ? `<p class="person__focus">${esc(member.focus)}</p>` : "",
    member.html ? `<div class="person__bio prose">${member.html}</div>` : "",
    member.email
      ? `<p class="person__email"><a href="mailto:${esc(member.email)}">${esc(member.email)}</a></p>`
      : "",
    linkList(member.links),
    profileLink(member, depth),
    "</div>",
    "</article>",
  ]);
}

/** The larger treatment used for the principal investigator. */
export function leadPersonCard(member: Member, depth: number): string {
  return join([
    `<article class="person person--lead">`,
    portrait(member, depth, "(max-width: 640px) 60vw, 15rem"),
    '<div class="person__text">',
    personName(member, depth),
    `<p class="person__role">${esc(member.role)}</p>`,
    member.focus ? `<p class="person__focus">${esc(member.focus)}</p>` : "",
    member.html ? `<div class="prose">${member.html}</div>` : "",
    member.email
      ? `<p class="person__email"><a href="mailto:${esc(member.email)}">${esc(member.email)}</a></p>`
      : "",
    linkList(member.links),
    profileLink(member, depth),
    "</div>",
    "</article>",
  ]);
}

/** An alumnus: thesis and current position rather than a biography. */
export function alumnusCard(member: Member, depth: number): string {
  return join([
    `<article class="person">`,
    portrait(member, depth, "(max-width: 640px) 40vw, 11rem"),
    '<div class="person__text">',
    personName(member, depth),
    `<p class="person__role">${esc(join([member.role, member.year && `· ${member.year}`], " "))}</p>`,
    member.thesis
      ? `<p class="person__focus"><span class="person__label">Thesis</span>${esc(member.thesis)}</p>`
      : "",
    member.now
      ? `<p class="person__focus"><span class="person__label">Now</span>${esc(member.now)}</p>`
      : "",
    member.html ? `<div class="person__bio prose">${member.html}</div>` : "",
    linkList(member.links),
    profileLink(member, depth),
    "</div>",
    "</article>",
  ]);
}

/**
 * Shown where content would otherwise be missing, telling the reader — and more
 * usefully the editor — exactly which folder to put files in.
 */
export function emptyNote(message: string, path: string): string {
  return `<p class="empty-note">${esc(message)}<br><code>${esc(path)}</code></p>`;
}
