import {
  createIcons,
  House,
  Folders,
  UserRound,
  CodeXml,
  BriefcaseBusiness,
  Layers,
  Mail,
  ArrowUpRight,
  ArrowDown,
  Globe,
  Plus,
  Send,
} from "lucide";
createIcons({
  icons: {
    House,
    Folders,
    UserRound,
    CodeXml,
    BriefcaseBusiness,
    Layers,
    Mail,
    ArrowUpRight,
    ArrowDown,
    Globe,
    Plus,
    Send,
  },
});
const chapters = [
  ...document.querySelectorAll<HTMLElement>("section[data-chapter]"),
];
const nav = [...document.querySelectorAll("nav a")];
const reduced = matchMedia("(prefers-reduced-motion:reduce)");
const root = document.documentElement;
const hero = document.querySelector<HTMLElement>(".poster");
const cards = [...document.querySelectorAll<HTMLElement>(".post")];
const slips = cards.map((card) => card.querySelector<HTMLElement>(".slip")!);
const track = document.querySelector<HTMLElement>(".track");
const tabs = [...document.querySelectorAll<HTMLAnchorElement>(".directory a")];
let active = -1,
  selected = -1,
  lastPosition = -1,
  lastLift = -1,
  queued = false;
const limit = (value: number) => Math.min(1, Math.max(0, value));
function update() {
  queued = false;
  const cut = innerHeight * 0.48;
  let current = 0;
  chapters.forEach((section, i) => {
    const b = section.getBoundingClientRect();
    if (b.top <= cut) current = i;
    if (b.top < innerHeight * 0.84) section.classList.add("seen");
  });
  if (current !== active) {
    active = current;
    nav.forEach((link, j) =>
      j === current
        ? link.setAttribute("aria-current", "location")
        : link.removeAttribute("aria-current"),
    );
  }
  if (hero) {
    const lift = reduced.matches ? 0 : limit(scrollY / hero.clientHeight);
    if (lastLift !== lift) {
      lastLift = lift;
      hero.style.setProperty("--lift", String(lift));
    }
  }
  if (!track) return;
  const box = track.getBoundingClientRect();
  const step = box.height / cards.length;
  const position = Math.min(cards.length - 1, Math.max(0, -box.top / step));
  const index = Math.round(position);
  if (index !== selected) {
    selected = index;
    tabs.forEach((a, j) =>
      j === index
        ? a.setAttribute("aria-current", "step")
        : a.removeAttribute("aria-current"),
    );
    cards.forEach((card, j) => {
      card.inert = j !== index;
      card.classList.toggle("chosen", j === index);
    });
  }
  const frame = reduced.matches ? index : position;
  if (box.bottom < 0 || box.top > innerHeight || lastPosition === frame) return;
  lastPosition = frame;
  slips.forEach((slip, i) => {
    const past = limit((position - i - 0.18) / 0.64),
      future = Math.max(0, i - position);
    const a = reduced.matches
      ? i < index
        ? 1
        : 0
      : past * past * (3 - 2 * past);
    const f = reduced.matches ? Math.max(0, i - index) : future;
    slip.style.transform =
      "translate3d(" +
      (-a * 108 + f * 2.5) +
      "%," +
      (-a * 30 - f * 1.6) +
      "%,0) rotateZ(" +
      (-a * 21 + (i % 2 ? 4 : -4) + f * 6) +
      "deg) rotateY(" +
      -a * 62 +
      "deg) scale(" +
      (1 - f * 0.042) +
      ")";
    slip.style.opacity = String(1 - limit((a - 0.45) * 2));
  });
}
function tick() {
  if (!queued) {
    queued = true;
    requestAnimationFrame(update);
  }
}
if (chapters.length) {
  const dock = document.querySelector("nav")!;
  const deck = document.querySelector<HTMLElement>(".deck")!;
  let start: Touch | undefined;
  deck.addEventListener(
    "touchstart",
    (event) => {
      start = event.touches.length === 1 ? event.touches[0] : undefined;
    },
    { passive: true },
  );
  deck.addEventListener("touchcancel", () => {
    start = undefined;
  });
  deck.addEventListener(
    "touchend",
    (event) => {
      const origin = start;
      start = undefined;
      if (
        !origin ||
        event.touches.length ||
        (window.visualViewport?.scale ?? 1) !== 1
      )
        return;
      const end = event.changedTouches[0];
      const dx = end.clientX - origin.clientX;
      const dy = end.clientY - origin.clientY;
      if (Math.abs(dx) < Math.max(52, 1.6 * Math.abs(dy))) return;
      tabs[selected + Math.sign(-dx)]?.click();
    },
    { passive: true },
  );
  document.querySelectorAll("#skills summary").forEach((summary) => {
    summary.addEventListener("click", () => {
      requestAnimationFrame(() => {
        const group = summary.closest("details");
        if (!group?.open) return;
        const bounds = group.getBoundingClientRect();
        const limit = dock.getBoundingClientRect().top - 14;
        const delta = Math.min(
          bounds.top - 12,
          Math.max(0, bounds.bottom - limit),
        );
        if (delta)
          window.scrollBy({
            top: delta,
            behavior: reduced.matches ? "instant" : "smooth",
          });
      });
    });
  });
  update();
  window.addEventListener("scroll", tick, { passive: true });
  window.addEventListener("resize", tick);
  window.addEventListener("pageshow", tick);
  reduced.addEventListener("change", tick);
  document.fonts.ready.then(tick);
  window.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduced.matches) return;
    root.style.setProperty("--x", String(e.clientX / innerWidth - 0.5));
    root.style.setProperty("--y", String(e.clientY / innerHeight - 0.5));
  });
  window.addEventListener("keydown", (e) => {
    if (active !== 1 || e.altKey || e.metaKey || e.ctrlKey) return;
    if (e.key === "ArrowRight") tabs[selected + 1]?.click();
    if (e.key === "ArrowLeft") tabs[selected - 1]?.click();
  });
}
