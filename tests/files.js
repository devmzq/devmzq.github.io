import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, resolve } from 'node:path';

export const root = resolve(import.meta.dirname, '..');
export const build = resolve(process.env.SITE_DIR ?? join(root, 'build'));

export const fileFor = (path) =>
  [path, `${path}.html`, join(path, 'index.html')]
    .map((candidate) => join(build, candidate))
    .find((file) => existsSync(file) && statSync(file).isFile());

export const pages = readdirSync(build, { recursive: true })
  .filter((name) => name.endsWith('.html') && !name.startsWith('google'))
  .map((name) => ({
    address: '/' + name.replace(/\.html$/, '').replace(/^index$/, ''),
    html: readFileSync(join(build, name), 'utf8')
  }));
