<<<<<<< HEAD
import { lazy } from "react";
=======
import { lazy } from 'react';
>>>>>>> origin/main

function entry(title, load) {
  return { title, load, component: lazy(load) };
}

const pages = new Map([
<<<<<<< HEAD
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
=======
  ['platform', entry('Platform', () => import('./pages/platform/PlatformPage'))],
  ['features', entry('Features', () => import('./pages/features/FeaturesPage'))],
  ['solutions', entry('Solutions', () => import('./pages/solutions/SolutionsPage'))],
  ['faq', entry('Frequently Asked Questions', () => import('./pages/faq/FaqPage'))],
  ['contact', entry('Contact Us', () => import('./pages/contact/ContactPage'))],
]);

const routeKey = (path) => path.replace(/^\/|\/$/g, '');
// Home aur platform URL par ek hi page aur navigation item active rehta hai.
const requested = routeKey(location.pathname);
export const route = pages.has(requested) ? requested : 'platform';
>>>>>>> origin/main

// Purane section links ko unke naye pages par bhejo.
if (!requested) {
  const redirects = new Map([
<<<<<<< HEAD
    ["#features", "/features"],
    ["#hms-features", "/features"],
    ["#modules", "/features"],
    ["#hms-modules", "/features"],
    ["#about", "/platform#about-staymatrix"],
    ["#faq", "/faq"],
    ["#contact", "/contact"],
=======
    ['#features', '/features'],
    ['#hms-features', '/features'],
    ['#modules', '/features'],
    ['#hms-modules', '/features'],
    ['#about', '/platform#about-staymatrix'],
    ['#faq', '/faq'],
    ['#contact', '/contact'],
>>>>>>> origin/main
  ]);
  const target = redirects.get(location.hash);
  if (target) location.replace(target);
}
export const page = pages.get(route);

// Visitor jis link par pointer ya focus le jaata hai, usi page ka code pehle load karo.
function destination(event) {
<<<<<<< HEAD
  const link = event.target.closest("a[href]");
=======
  const link = event.target.closest('a[href]');
>>>>>>> origin/main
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
<<<<<<< HEAD
  if (
    navigator.connection?.saveData ||
    /2g/.test(navigator.connection?.effectiveType)
  )
    return;
=======
  if (navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType)) return;
>>>>>>> origin/main
  const url = destination(event);
  if (url)
    pages
      .get(routeKey(url.pathname))
      ?.load()
      .catch(() => {});
}

<<<<<<< HEAD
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
=======
for (const type of ['pointerover', 'focusin', 'pointerdown']) document.addEventListener(type, warm);
document.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (destination(event)) document.documentElement.classList.add('navigating');
});
window.addEventListener('pageshow', () => document.documentElement.classList.remove('navigating'));
>>>>>>> origin/main
