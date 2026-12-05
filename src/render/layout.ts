/**
 * The page shell every page is rendered into: head, header, rail, footer.
 */

import { attr, esc, join } from "../html.ts";
import type { Img, Page, Site } from "../content/types.ts";
import { hrefTo, rel } from "./url.ts";

/**
 * Applies the saved theme before first paint.
 *
 * Inlined in `<head>` on purpose: loaded as an external file this would run
 * after the first paint, and the reader would see a flash of the wrong theme.
 */
const THEME_BOOT =
  `(function(){var r=document.documentElement;` +
  `try{var t=localStorage.getItem('crp7-theme');if(t==='light'||t==='dark'){r.setAttribute('data-theme',t);}}catch(e){}` +
  `})();`;

type Stop = { id: string; title: string; label: string };

/**
 * The page's stops, read back out of its rendered body.
 *
 * Renderers mark each section with `stop()` from components.ts; this collects
 * them in document order. The values are already escaped, because they were
 * escaped when they were written into the attributes.
 */
function railStops(body: string): Stop[] {
  const pattern = /\sid="([^"]*)" data-stop="([^"]*)"(?: data-scale="([^"]*)")?/g;
  return [...body.matchAll(pattern)].map((match) => ({
    id: match[1] ?? "",
    title: match[2] ?? "",
    label: match[3] ?? "",
  }));
}

/**
 * The scale rail: the page's contents, down the left margin.
 *
 * Each entry is a stop, with its scale (or year, or count) set in the mono
 * column beside it, so a reader sees at a glance both what the page holds and
 * where on the way from patient to molecule each part of it sits. The current
 * stop is marked by `main.js` as the page scrolls; without the script the first
 * one stays marked and every link still works.
 *
 * Fewer than two stops is not a contents list, so the page gets no rail at all.
 */
function rail(stops: Stop[]): string {
  if (stops.length < 2) return "";
  return join([
    '<nav class="rail" data-rail aria-label="On this page">',
    '<p class="rail__title">On this page</p>',
    '<ol class="rail__list">',
    stops
      .map((stop, index) =>
        join([
          `<li class="rail__stop"${index === 0 ? ' aria-current="true"' : ""}>`,
          `<a href="#${stop.id}">`,
          // Only the measure goes in the narrow column: "10 µm · cells" → "10 µm".
          `<span class="rail__scale">${stop.label.split("·")[0]!.trim()}</span>`,
          `<span class="rail__name">${stop.title}</span>`,
          "</a>",
          "</li>",
        ]),
      )
      .join(""),
    "</ol>",
    "</nav>",
  ]);
}

/**
 * The title block of every page but home, which opens with its own hero.
 *
 * Interior pages carry no banner image any more: the one still picture on the
 * site is the home page's figure, and an interior page opens on its own words.
 */
function pageHead(page: Page): string {
  if (page.kind === "home") return "";
  return join([
    '<header class="page-head">',
    `<h1>${esc(page.title)}</h1>`,
    page.tagline ? `<p class="page-head__lead">${esc(page.tagline)}</p>` : "",
    "</header>",
  ]);
}

function header(site: Site, current: Page, depth: number): string {
  const { config } = site;
  const links = site.pages
    .map((page) => {
      const active = page.slug === current.slug;
      return `<a class="nav__link" href="${esc(hrefTo(depth, page))}"${active ? ' aria-current="page"' : ""}>${esc(page.title)}</a>`;
    })
    .join("");

  const name = config.labName || config.shortName || config.name;
  const sub = join(
    [config.labName ? config.name : "", config.institute].filter(Boolean),
    " · ",
  );

  return join([
    '<header class="masthead">',
    '<div class="masthead__inner">',
    `<a class="brand" href="${esc(rel(depth, ""))}">`,
    `<span class="brand__name">${esc(name)}</span>`,
    sub ? `<span class="brand__sub">${esc(sub)}</span>` : "",
    "</a>",
    `<nav class="nav" data-nav aria-label="Main">${links}</nav>`,
    '<div class="masthead__actions">',
    '<button class="text-button" type="button" data-theme-toggle>' +
      '<span class="theme-toggle__to-dark">Dark</span><span class="theme-toggle__to-light">Light</span></button>',
    '<button class="text-button nav-toggle" type="button" data-nav-toggle aria-expanded="false">Menu</button>',
    "</div>",
    "</div>",
    "</header>",
  ]);
}

function footer(site: Site, depth: number): string {
  const { config } = site;
  const year = new Date().getFullYear();

  return join([
    '<footer class="site-footer">',
    '<div class="site-footer__inner">',
    '<div class="site-footer__grid">',

    "<div>",
    `<h2>${esc(config.labName || config.shortName || "Lab")}</h2>`,
    config.address.length
      ? `<address>${config.address.map((line) => esc(line)).join("<br>")}</address>`
      : "",
    "</div>",

    "<div><h2>Pages</h2><ul>",
    site.pages
      .map((page) => `<li><a href="${esc(hrefTo(depth, page))}">${esc(page.title)}</a></li>`)
      .join(""),
    "</ul></div>",

    config.emails.length || config.phones.length
      ? join([
          '<div><h2>Contact</h2><dl class="site-footer__contact">',
          config.emails
            .map(
              (entry) =>
                `<div><dt>${esc(entry.label)}</dt><dd><a href="mailto:${esc(entry.value)}">${esc(entry.value)}</a></dd></div>`,
            )
            .join(""),
          config.phones
            .map(
              (entry) =>
                `<div><dt>${esc(entry.label)}</dt><dd><a href="tel:${esc(entry.value.replace(/[^\d+]/g, ""))}">${esc(entry.value)}</a></dd></div>`,
            )
            .join(""),
          "</dl></div>",
        ])
      : "",

    "</div>",
    '<div class="site-footer__bottom">',
    `<span>© ${year} ${esc(config.name)}</span>`,
    config.footerNote ? `<span>${esc(config.footerNote)}</span>` : "",
    "</div>",
    "</div>",
    "</footer>",
  ]);
}

/**
 * Absolute URLs for the things that cannot be relative.
 *
 * Every link the site emits is relative, which is what lets the same output
 * work at a project path, on a custom domain and straight off disk. Link
 * previews and canonical tags are the exception — a chat client resolving
 * `../assets/…` against its own host gets nothing — so these are the only
 * absolute URLs on the page, and they exist only when `url` is set in
 * `site.json`. Left out, the page is exactly as it was before.
 */
function absolute(site: Site, path: string): string {
  const base = site.config.url.replace(/\/+$/, "");
  if (!base) return "";
  return `${base}/${path.replace(/^\/+/, "")}`;
}

/**
 * The picture a link to this page unfurls with: its own banner, or the first
 * photograph the site has anywhere.
 *
 * SVGs are skipped rather than preferred-against: several chat clients render
 * nothing at all for them, and a preview with an empty box where the picture
 * should be is worse than a preview with no picture.
 */
function shareImage(site: Site, page: Page): string {
  const raster = (picture: Img) => !picture.src.toLowerCase().endsWith(".svg");
  const picture =
    page.banners.find(raster) ??
    site.pages.flatMap((other) => other.banners).find(raster);
  return picture ? absolute(site, picture.src) : "";
}

export function renderDocument(options: {
  site: Site;
  page: Page;
  depth: number;
  body: string;
  description: string;
}): string {
  const { site, page, depth, body, description } = options;
  const pageUrl = absolute(site, page.outDir ? `${page.outDir}/` : "");
  const shareUrl = shareImage(site, page);
  const stops = railStops(body);
  // The home page's tab and search result carry both names, for the same
  // reason the banner does: one is searched for, the other is recognised.
  const title =
    page.kind === "home"
      ? join([site.config.labName, site.config.name], " · ")
      : `${page.title} · ${site.config.shortName || site.config.name}`;

  return join([
    "<!doctype html>",
    '<html lang="en">',
    "<head>",
    '<meta charset="utf-8">',
    '<meta name="viewport" content="width=device-width, initial-scale=1">',
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(description)}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(description)}">`,
    '<meta property="og:type" content="website">',
    site.config.name ? `<meta property="og:site_name" content="${esc(site.config.name)}">` : "",
    pageUrl ? `<meta property="og:url" content="${esc(pageUrl)}">` : "",
    pageUrl ? `<link rel="canonical" href="${esc(pageUrl)}">` : "",
    shareUrl ? `<meta property="og:image" content="${esc(shareUrl)}">` : "",
    shareUrl ? '<meta name="twitter:card" content="summary_large_image">' : "",
    '<meta name="theme-color" content="#f3f6f7" media="(prefers-color-scheme: light)">',
    '<meta name="theme-color" content="#0f2233" media="(prefers-color-scheme: dark)">',
    `<link rel="icon" href="${esc(rel(depth, "favicon.svg"))}" type="image/svg+xml">`,
    `<link rel="stylesheet" href="${esc(rel(depth, "styles.css"))}">`,
    `<script>${THEME_BOOT}</script>`,
    "</head>",
    "<body>",
    '<a class="skip-link" href="#main">Skip to content</a>',
    header(site, page, depth),
    `<div class="${stops.length >= 2 ? "stage" : "stage stage--single"}">`,
    rail(stops),
    `<main id="main" class="stage__main">${pageHead(page)}${body}</main>`,
    "</div>",
    footer(site, depth),
    `<script src="${esc(rel(depth, "main.js"))}" defer></script>`,
    "</body>",
    "</html>",
  ]);
}
