import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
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
    const values = [...html.matchAll(/\s(?:href|src|poster|data-poster|data-wide-poster)="([^"]*)"/g)];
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
