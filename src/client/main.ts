/**
 * Everything interactive on the site. Bundled by esbuild into one small file.
 *
 * All of it is progressive enhancement: the nav links work, the rail links
 * work, and the gallery shows its thumbnails with this script absent.
 */

const THEME_KEY = "crp7-theme";

/* ------------------------------------------------------------------ Theme */

function setupTheme(): void {
  const button = document.querySelector<HTMLButtonElement>("[data-theme-toggle]");
  if (!button) return;

  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");

  const current = (): "light" | "dark" => {
    const explicit = root.getAttribute("data-theme");
    if (explicit === "light" || explicit === "dark") return explicit;
    return media.matches ? "dark" : "light";
  };

  const announce = () => {
    const next = current() === "dark" ? "light" : "dark";
    button.setAttribute("aria-label", `Switch to ${next} theme`);
  };

  button.addEventListener("click", () => {
    const next = current() === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      /* Private browsing blocks storage; the choice just will not persist. */
    }
    announce();
  });

  // Follow the system while the reader has not made an explicit choice.
  media.addEventListener("change", () => {
    if (!root.hasAttribute("data-theme")) announce();
  });

  announce();
}

/* -------------------------------------------------------------- Mobile nav */

function setupNav(): void {
  const toggle = document.querySelector<HTMLButtonElement>("[data-nav-toggle]");
  const nav = document.querySelector<HTMLElement>("[data-nav]");
  if (!toggle || !nav) return;

  const setOpen = (open: boolean) => {
    nav.dataset.open = String(open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "Close" : "Menu";
  };

  toggle.addEventListener("click", () => setOpen(nav.dataset.open !== "true"));

  nav.addEventListener("click", (event) => {
    if ((event.target as HTMLElement).closest("a")) setOpen(false);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.dataset.open === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", (event) => {
    if (nav.dataset.open !== "true") return;
    const target = event.target as Node;
    if (!nav.contains(target) && !toggle.contains(target)) setOpen(false);
  });

  // Leaving the mobile breakpoint must not strand the drawer open.
  window.matchMedia("(min-width: 861px)").addEventListener("change", (event) => {
    if (event.matches) setOpen(false);
  });

  setOpen(false);
}

/* --------------------------------------------------------------- Lightbox */

type Shot = { src: string; caption: string };

function setupLightbox(): void {
  const items = [...document.querySelectorAll<HTMLButtonElement>("[data-lightbox]")];
  if (items.length === 0) return;

  /**
   * Photos grouped by the grid they sit in.
   *
   * Each album is its own group, so arrowing out of the last photo of the
   * Christmas album wraps back to its first rather than landing in a
   * conference nobody asked to see. A page with one flat grid has one group,
   * which behaves exactly as it did before albums existed.
   */
  const groups = new Map<Element, Shot[]>();
  const openings = items.map((item) => {
    const key = item.closest("[data-lightbox-group]") ?? document.body;
    let shots = groups.get(key);
    if (!shots) {
      shots = [];
      groups.set(key, shots);
    }
    shots.push({ src: item.dataset.full ?? "", caption: item.dataset.caption ?? "" });
    return { shots, index: shots.length - 1 };
  });

  const dialog = document.createElement("dialog");
  dialog.className = "lightbox";
  dialog.innerHTML = `
    <div class="lightbox__inner">
      <img alt="">
      <p class="lightbox__caption"></p>
      <div class="lightbox__bar">
        <button class="text-button lightbox__nav lightbox__nav--prev" type="button">Previous</button>
        <button class="text-button lightbox__nav lightbox__nav--next" type="button">Next</button>
        <button class="text-button lightbox__close" type="button">Close</button>
      </div>
    </div>`;
  document.body.append(dialog);

  const image = dialog.querySelector("img")!;
  const caption = dialog.querySelector<HTMLElement>(".lightbox__caption")!;
  const navs = [...dialog.querySelectorAll<HTMLButtonElement>(".lightbox__nav")];
  let shots: Shot[] = openings[0]!.shots;
  let index = 0;

  const show = (next: number) => {
    index = (next + shots.length) % shots.length;
    const shot = shots[index]!;
    image.src = shot.src;
    image.alt = shot.caption;
    caption.textContent = shot.caption;
    caption.hidden = !shot.caption;
    // A single photo has nowhere to go; arrows there are a false promise.
    navs.forEach((nav) => (nav.hidden = shots.length < 2));
  };

  items.forEach((item, i) =>
    item.addEventListener("click", () => {
      const opening = openings[i]!;
      shots = opening.shots;
      show(opening.index);
      dialog.showModal();
    }),
  );

  dialog.querySelector(".lightbox__close")?.addEventListener("click", () => dialog.close());
  dialog.querySelector(".lightbox__nav--prev")?.addEventListener("click", () => show(index - 1));
  dialog.querySelector(".lightbox__nav--next")?.addEventListener("click", () => show(index + 1));

  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });

  // Clicking the backdrop closes; clicking the image itself must not.
  dialog.addEventListener("click", (event) => {
    if (!(event.target as HTMLElement).closest("img, button")) dialog.close();
  });
}

/* ------------------------------------------------------------- Scale rail */

/**
 * Marks the rail stop for the section being read.
 *
 * A state change and nothing more: the marker moves to another line, with no
 * animation, so the rail reads as a contents list that knows where you are.
 * The section counted as current is the last one whose top has passed a line a
 * third of the way down the window, which is where the eye sits when reading.
 */
function setupRail(): void {
  const rail = document.querySelector<HTMLElement>("[data-rail]");
  if (!rail) return;

  const stops = [...rail.querySelectorAll<HTMLLIElement>(".rail__stop")];
  const targets = stops.map((stop) => {
    const id = decodeURIComponent(stop.querySelector("a")?.getAttribute("href")?.slice(1) ?? "");
    return document.getElementById(id);
  });

  let queued = false;
  let current = -1;

  const update = () => {
    queued = false;
    const line = window.innerHeight / 3;
    let index = 0;
    targets.forEach((target, i) => {
      if (target && target.getBoundingClientRect().top <= line) index = i;
    });
    // The last stop is often too short to ever reach the line; at the bottom of
    // the page it is the one being read.
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) {
      index = targets.length - 1;
    }
    if (index === current) return;
    current = index;
    stops.forEach((stop, i) => {
      if (i === index) stop.setAttribute("aria-current", "true");
      else stop.removeAttribute("aria-current");
    });
  };

  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll, { passive: true });
  update();
}

/* ------------------------------------------------------- Copy a code block */

/**
 * Copy the code above the button.
 *
 * Progressive, like everything else here: the button is only ever a
 * convenience — the code is on the page to be read and selected, and the file
 * itself is a download away — so a browser that refuses the clipboard just
 * leaves the button saying "Copy".
 */
function setupCopy(): void {
  for (const button of document.querySelectorAll<HTMLButtonElement>("[data-copy]")) {
    button.addEventListener("click", async () => {
      const code = button.closest(".code-block")?.querySelector("code")?.textContent ?? "";
      if (!code) return;
      try {
        await navigator.clipboard.writeText(code);
      } catch {
        return;
      }
      button.dataset.copied = "true";
      window.setTimeout(() => delete button.dataset.copied, 2000);
    });
  }
}

/* ------------------------------------------------------------------ Boot */

function boot(): void {
  setupTheme();
  setupNav();
  setupLightbox();
  setupRail();
  setupCopy();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot);
} else {
  boot();
}
