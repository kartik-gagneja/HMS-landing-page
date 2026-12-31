import { lazy } from "react";

function entry(title, load) {
  return { title, load, component: lazy(load) };
}

const pages = new Map([
  [
    "platform",
    entry("Platform", () => import("./pages/platform/PlatformPage")),
  ],
  [
    "features",
    entry("Features", () => import("./pages/features/FeaturesPage")),
  ],
  [
    "solutions",
    entry("Solutions", () => import("./pages/solutions/SolutionsPage")),
  ],
  [
    "faq",
    entry("Frequently Asked Questions", () => import("./pages/faq/FaqPage")),
  ],
  ["contact", entry("Contact Us", () => import("./pages/contact/ContactPage"))],
]);

const routeKey = (path) => path.replace(/^\/|\/$/g, "");
// Home aur platform URL par ek hi page aur navigation item active rehta hai.
const requested = routeKey(location.pathname);
export const route = pages.has(requested) ? requested : "platform";

// Purane section links ko unke naye pages par bhejo.
if (!requested) {
  const redirects = new Map([
    ["#features", "/features"],
    ["#hms-features", "/features"],
    ["#modules", "/features"],
    ["#hms-modules", "/features"],
    ["#about", "/platform#about-staymatrix"],
    ["#faq", "/faq"],
    ["#contact", "/contact"],
  ]);
  const target = redirects.get(location.hash);
  if (target) location.replace(target);
}
export const page = pages.get(route);

// Visitor jis link par pointer ya focus le jaata hai, usi page ka code pehle load karo.
function destination(event) {
  const link = event.target.closest("a[href]");
  if (!link) return;
  const url = new URL(link.href, location.href);
  if (
    url.origin === location.origin &&
    url.pathname + url.search !== location.pathname + location.search
  ) {
    return url;
  }
}

function warm(event) {
  if (
    navigator.connection?.saveData ||
    /2g/.test(navigator.connection?.effectiveType)
  )
    return;
  const url = destination(event);
  if (url)
    pages
      .get(routeKey(url.pathname))
      ?.load()
      .catch(() => { });
}

for (const type of ["pointerover", "focusin", "pointerdown"])
  document.addEventListener(type, warm);
document.addEventListener("click", (event) => {
  if (
    event.defaultPrevented ||
    event.ctrlKey ||
    event.metaKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  if (destination(event)) document.documentElement.classList.add("navigating");
});
window.addEventListener("pageshow", () =>
  document.documentElement.classList.remove("navigating"),
);
