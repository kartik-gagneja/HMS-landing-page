import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { validateEnquiry } from '../src/pages/contact/enquiryValidation.js';

// Tests mein bhi Vite se JSX aur CSS load karo taaki imports app ki tarah resolve hon.
const vite = await createServer({
  server: { middlewareMode: true, hmr: false, watch: null },
  optimizeDeps: { noDiscovery: true },
});
after(() => vite.close());
globalThis.location = new URL('http://localhost/');
globalThis.matchMedia = () => ({ matches: false });
globalThis.window = globalThis;

for (const page of ['Platform', 'Features', 'Solutions', 'Faq', 'Contact']) {
  test(page + ' renders its main content', async () => {
    const path = page.toLowerCase();
    globalThis.location = new URL('http://localhost/' + path + (page === 'Contact' ? '?type=demo' : ''));
    const view = await vite.ssrLoadModule('/src/pages/' + path + '/' + page + 'Page.jsx');
    const html = renderToStaticMarkup(createElement(view.default, { reduceMotion: true }));
    assert.match(html, /<main\b/);
    assert.match(html, /<h1\b/);
    if (page === 'Contact') assert.match(html, /<option[^>]*value="Request a demo"[^>]*selected/);
    for (const [, asset] of html.matchAll(/(?:src|poster)="(\/[^"]+)"/g))
      assert.ok(existsSync('public' + asset), asset);
  });
}

test('shared header, footer and assistant render', async () => {
  for (const name of ['layout/Header', 'layout/Footer', 'chat/ChatAssistant']) {
    const view = await vite.ssrLoadModule('/src/components/' + name + '.jsx');
    assert.ok(renderToStaticMarkup(createElement(view.default, { active: 'features' })));
  }
});

test('feature navigation, legacy links and screenshots resolve', async () => {
  const { modules, previousLinks } = await vite.ssrLoadModule('/src/pages/features/featureModules.js');
  const nav = await vite.ssrLoadModule('/src/config/featureLinks.js');
  assert.deepEqual(modules.map(m => m.id), nav.modules.map(m => m.id));
  // Purane links mein kabhi module ke saath ek specific tab bhi hota hai.
  for (const [id, screen] of Object.values(previousLinks)) {
    const entry = modules.find(m => m.id === id);
    assert.ok(entry && (!screen || entry.screens.some(s => s.id === screen)), id);
  }
  for (const screen of modules.flatMap(m => m.screens))
    assert.ok(existsSync('public' + screen.image), screen.image);
});

test('enquiry validation handles missing fields and malformed addresses', () => {
  const data = { hotelName: 'Example', type: 'Pricing', email: 'desk@example.org', phone: '+91 98765-43210', message: 'Please send a quote' };
  assert.deepEqual(validateEnquiry(data), {});
  for (const key of Object.keys(data)) assert.ok(validateEnquiry({ ...data, [key]: ' ' })[key]);
  assert.ok(validateEnquiry({ ...data, email: 'a..b@example.org' }).email);
});
