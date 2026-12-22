import { lazy } from 'react';

function entry(title, load) {
  return { title, load, component: lazy(load) };
}

const pages = new Map([
  ['platform', entry('Platform', () => import('./PlatformPage'))],
  ['features', entry('Features', () => import('./FeaturesPage'))],
  ['solutions', entry('Solutions', () => import('./SolutionsPage'))],
  ['faq', entry('Frequently Asked Questions', () => import('./FaqPage'))],
  ['contact', entry('Contact Us', () => import('./ContactPage'))],
]);

const routeKey = path => path.replace(/^\/|\/$/g, '');
export const route = routeKey(location.pathname);
export const page = pages.get(route);

// Warm only the route the visitor is pointing to. Keep native history and links.
function destination(event) {
  const link = event.target.closest('a[href], [data-route]');
  if (!link) return;
  const url = new URL(link.dataset.route || link.href, location.href);
  if (url.origin === location.origin && url.pathname + url.search !== location.pathname + location.search) {
    return url;
  }
}

function warm(event) {
  if (navigator.connection?.saveData || /2g/.test(navigator.connection?.effectiveType)) return;
  const url = destination(event);
  if (url) pages.get(routeKey(url.pathname))?.load().catch(() => {});
}

for (const type of ['pointerover', 'focusin', 'pointerdown']) document.addEventListener(type, warm);
document.addEventListener('click', event => {
  if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if (destination(event)) document.documentElement.classList.add('navigating');
});
window.addEventListener('pageshow', () => document.documentElement.classList.remove('navigating'));
