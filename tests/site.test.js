import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';
import { build, fileFor, pages, root } from './files.js';

const origin = 'https://devmzq.github.io';
const tags = (html, name) => html.match(new RegExp(`<${name}\\b[^>]*>`, 'g')) ?? [];
const attribute = (tag, name) => tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1];
const byAddress = new Map(pages.map((page) => [page.address, page.html]));

test('every link, anchor, picture, video and script exists', () => {
  const missing = [];
  for (const { address, html } of pages) {
    const values = [...html.matchAll(/\s(?:href|src|poster|data-poster|data-wide-poster|data-small-poster|data-wide-small-poster)="([^"]*)"/g)];
    for (const [, value] of values) {
      const url = new URL(value.replaceAll('&amp;', '&'), origin + address);
      if (url.origin !== origin) continue;
      if (!fileFor(url.pathname)) missing.push(`${address}: ${value}`);
      else if (url.hash) {
        const target = byAddress.get(url.pathname) ?? '';
        if (!target.includes(`id="${url.hash.slice(1)}"`)) missing.push(`${address}: ${value}`);
      }
    }
  }
  assert.deepEqual(missing, []);
});

test('every page has one heading, a title and a description', () => {
  const wrong = [];
  for (const { address, html } of pages) {
    if (tags(html, 'h1').length !== 1) wrong.push(`${address}: h1`);
    if (!/<title>[^<]+<\/title>/.test(html)) wrong.push(`${address}: title`);
    if (!/<meta name="description" content="[^"]+"/.test(html)) wrong.push(`${address}: description`);
  }
  assert.deepEqual(wrong, []);
});

test('every picture has a size and a description', () => {
  const wrong = [];
  for (const { address, html } of pages)
    for (const tag of tags(html, 'img'))
      if (!attribute(tag, 'width') && !tag.includes('store-badge') && !tag.includes('/coming-through-art/'))
        wrong.push(`${address}: ${tag}`);
      else if (!/\salt(="|[\s/>])/.test(tag)) wrong.push(`${address}: ${tag}`);
  assert.deepEqual(wrong, []);
});

test('the sitemap lists every public page', () => {
  const sitemap = readFileSync(join(build, 'sitemap.xml'), 'utf8');
  const listed = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(([, url]) => new URL(url).pathname);
  const hidden = pages.filter((page) => page.html.includes('content="noindex"')).map((page) => page.address);
  const expected = pages.map((page) => page.address).filter((a) => !hidden.includes(a) && a !== '/404');
  assert.deepEqual(listed.toSorted(), expected.toSorted());
});

test('the addresses that must keep working are there', () => {
  const guide = readFileSync(join(root, 'docs/how-it-works.md'), 'utf8');
  const table = guide.split('## Addresses that must keep working')[1].split('\n## ')[0];
  const addresses = [...table.matchAll(/^\| `([^`]+)` \|/gm)].map(([, address]) => address);
  assert.ok(addresses.length >= 5);
  assert.deepEqual(addresses.filter((address) => !fileFor(address)), []);
});

const linksIn = (html, name) => {
  const part = html.match(new RegExp(`<${name}\\b[\\s\\S]*?</${name}>`))?.[0] ?? '';
  return tags(part, 'a').map((tag) => attribute(tag, 'href'));
};
const inOrder = (html, marks) => {
  const found = marks.map((mark) => html.indexOf(mark));
  assert.deepEqual(marks.filter((_, i) => found[i] < 0), [], 'missing from the page');
  assert.deepEqual(found, found.toSorted((a, b) => a - b), marks.join(' < '));
};

test('the top menu has two links and needs no menu button', () => {
  for (const { address, html } of pages) {
    assert.deepEqual(linksIn(html, 'header'), ['/', '/#games', '/#support'], address);
    assert.ok(!html.includes('menu.js'), address);
    for (const href of ['/ads', '/privacy', '/terms'])
      assert.ok(linksIn(html, 'footer').includes(href), `${address}: footer ${href}`);
  }
});

test('the home page puts the games first', () => {
  const home = byAddress.get('/');
  inOrder(home, ['id="featured-heading"', 'id="games-heading"', 'id="faq-heading"', 'id="support-heading"']);
  assert.ok(!home.includes('id="ads-heading"'));
  assert.ok(!home.includes('href="/privacy/coming-through"'));
  assert.ok(!home.includes('href="/terms/coming-through"'));
  const questions = home.split('id="faq-heading"')[1].split('id="support-heading"')[0];
  assert.ok(questions.includes('href="/ads"'));
  const names = [...home.matchAll(/<h3\b[^>]*>[\s\S]*?<\/h3>/g)].map(([heading]) => heading);
  assert.equal(names.length, 4);
  for (const name of names) assert.match(name, /Coming soon/);
});

test('the game page shows screenshots first, in strips that open the full picture', () => {
  const html = byAddress.get('/games/coming-through');
  inOrder(html, [
    '<h1',
    'aria-label="Coming Through screenshots"',
    'aria-label="Landscape"',
    'aria-label="On a tablet"',
    'id="features-heading"',
    'Ads help keep this game free',
    'href="/privacy/coming-through"'
  ]);
  const shots = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>\s*(<img\b[^>]*class="phone[^>]*>)/g)];
  assert.equal(shots.length, 18);
  for (const [, href, image] of shots) assert.equal(href, attribute(image, 'src'));
});

test('pictures decode off the main thread, and those further down load late', () => {
  const wrong = [];
  for (const { address, html } of pages)
    for (const tag of tags(html, 'img'))
      if (attribute(tag, 'decoding') !== 'async') wrong.push(`${address}: ${tag}`);
  const late = [
    ...tags(byAddress.get('/'), 'img').filter((tag) => attribute(tag, 'width') === '64'),
    ...tags(byAddress.get('/games/coming-through'), 'img').filter((tag) => tag.includes('class="phone'))
  ];
  assert.ok(late.length >= 22);
  wrong.push(...late.filter((tag) => attribute(tag, 'loading') !== 'lazy'));
  assert.deepEqual(wrong, []);
});

test('the video picture is fetched early, in the size the screen needs', () => {
  for (const address of ['/', '/games/coming-through']) {
    const preloads = tags(byAddress.get(address), 'link').filter((tag) => attribute(tag, 'as') === 'image');
    assert.deepEqual(
      preloads.map((tag) => [attribute(tag, 'href'), attribute(tag, 'media')]),
      [
        ['/games/coming-through-gameplay.jpg', '(max-width: 767.98px)'],
        ['/games/coming-through-wide.jpg', '(min-width: 768px)']
      ],
      address
    );
  }
});

test('every screenshot has a much smaller copy to show first', () => {
  const pictures = tags(byAddress.get('/games/coming-through'), 'img').filter((tag) => /class="phone\b/.test(tag));
  assert.ok(pictures.length > 0);
  const wrong = pictures.filter((tag) => {
    const small = tag.match(/--small: url\('?([^')]+)'?\)/)?.[1];
    if (!small || !fileFor(small)) return true;
    return statSync(fileFor(small)).size >= statSync(fileFor(attribute(tag, 'src'))).size / 2;
  });
  assert.deepEqual(wrong, []);
});

test('no video shows the browser player controls while scripts are still loading', () => {
  const videos = pages.flatMap(({ html }) => html.match(/<video[^>]*>/g) ?? []);
  assert.ok(videos.length);
  assert.deepEqual(videos.filter((video) => /\scontrols\b/.test(video)), []);
});
