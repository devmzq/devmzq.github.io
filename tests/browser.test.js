import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import { createReadStream, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { extname, join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileFor, pages, root } from './files.js';

const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webm': 'video/webm',
  '.mp4': 'video/mp4',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml'
};
const widths = [360, 768, 1280];
const shots = join(root, 'screenshots');
const profile = mkdtempSync(join(tmpdir(), 'site-check-'));
const waiting = new Map();
const problems = [];
const held = new Map();
let server, chrome, socket, origin, session, loaded, parsed;
let lastId = 0;

const send = (method, params = {}, sessionId = session) =>
  new Promise((done, failed) => {
    const id = ++lastId;
    waiting.set(id, { done, failed });
    socket.send(JSON.stringify({ id, method, params, sessionId }));
  });

const receive = ({ data }) => {
  const { id, method, params, result, error } = JSON.parse(data);
  if (id) {
    const call = waiting.get(id);
    waiting.delete(id);
    return error ? call.failed(new Error(error.message)) : call.done(result);
  }
  if (method === 'Page.loadEventFired') loaded?.();
  if (method === 'Page.domContentEventFired') parsed?.();
  if (method === 'Runtime.exceptionThrown') problems.push(params.exceptionDetails.exception?.description);
  if (method === 'Runtime.consoleAPICalled' && params.type === 'error')
    problems.push(params.args.map((arg) => arg.value ?? arg.description).join(' '));
  if (method === 'Log.entryAdded' && params.entry.level === 'error')
    problems.push(`${params.entry.text} ${params.entry.url ?? ''}`);
};

before(async () => {
  server = createServer(async (request, response) => {
    const path = new URL(request.url, 'http://local').pathname;
    await held.get(path);
    const file = fileFor(path);
    if (!file) return response.writeHead(404).end();
    response.writeHead(200, { 'content-type': types[extname(file)] ?? 'application/octet-stream' });
    createReadStream(file).pipe(response);
  }).listen(0, '127.0.0.1');
  await once(server, 'listening');
  origin = `http://127.0.0.1:${server.address().port}`;

  chrome = spawn(process.env.CHROME ?? 'google-chrome', [
    '--headless=new',
    '--remote-debugging-port=0',
    '--hide-scrollbars',
    `--user-data-dir=${profile}`,
    'about:blank'
  ]);
  const address = await new Promise((done, failed) => {
    let text = '';
    chrome.once('error', failed);
    chrome.stderr.on('data', (chunk) => {
      text += chunk;
      const found = text.match(/DevTools listening on (\S+)/);
      if (found) done(found[1]);
    });
  });
  socket = new WebSocket(address);
  socket.onmessage = receive;
  await once(socket, 'open');

  const { targetId } = await send('Target.createTarget', { url: 'about:blank' });
  ({ sessionId: session } = await send('Target.attachToTarget', { targetId, flatten: true }));
  for (const domain of ['Page', 'Runtime', 'Log']) await send(`${domain}.enable`);
  mkdirSync(shots, { recursive: true });
});

after(async () => {
  socket?.close();
  chrome?.kill();
  if (chrome) await once(chrome, 'close');
  server?.close();
  rmSync(profile, { recursive: true, force: true, maxRetries: 5 });
});

const evaluate = async (expression) =>
  (await send('Runtime.evaluate', { expression, returnByValue: true, awaitPromise: true })).result.value;

for (const { address } of pages) {
  test(`${address} fits its screen and logs no errors`, { timeout: 60000 }, async () => {
    const wrong = [];
    for (const scheme of ['light', 'dark'])
      for (const width of widths) {
        const size = { width, height: 800, deviceScaleFactor: 1, mobile: width < 768 };
        await send('Emulation.setDeviceMetricsOverride', size);
        await send('Emulation.setEmulatedMedia', {
          features: [
            { name: 'prefers-color-scheme', value: scheme },
            { name: 'prefers-reduced-motion', value: 'reduce' }
          ]
        });
        problems.length = 0;
        const load = new Promise((done) => (loaded = done));
        await send('Page.navigate', { url: origin + address });
        await load;
        await evaluate(`Promise.all([
          document.fonts.ready,
          ...[...document.images].map((i) => ((i.loading = 'eager'), i.decode().catch(() => {})))
        ]).then(() => new Promise((done) => setTimeout(done, 300)))`);
        const [content, height] = await evaluate(
          '[document.documentElement.scrollWidth, document.documentElement.scrollHeight]'
        );
        if (content > width) wrong.push(`${scheme} ${width}: ${content - width}px too wide`);
        wrong.push(...problems.map((problem) => `${scheme} ${width}: ${problem}`));
        const { data } = await send('Page.captureScreenshot', {
          captureBeyondViewport: true,
          clip: { x: 0, y: 0, width, height, scale: 1 }
        });
        const name = address.slice(1).replaceAll('/', '-') || 'home';
        writeFileSync(join(shots, `${name}-${scheme}-${width}.png`), Buffer.from(data, 'base64'));
      }
    assert.deepEqual(wrong, []);
  });
}

test('the video does not start by itself when data saving is on', { timeout: 60000 }, async () => {
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }]
  });
  const { identifier } = await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `Object.defineProperty(navigator, 'connection', { value: { saveData: true } })`
  });
  const load = new Promise((done) => (loaded = done));
  await send('Page.navigate', { url: `${origin}/games/coming-through` });
  await load;
  const [autoplay, paused] = await evaluate(
    `[document.querySelector('video').autoplay, document.querySelector('video').paused]`
  );
  await send('Page.removeScriptToEvaluateOnNewDocument', { identifier });
  assert.deepEqual({ autoplay, paused }, { autoplay: false, paused: true });
});

test('a picture shows a loading animation until it has arrived', { timeout: 60000 }, async () => {
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }]
  });
  await send('Network.enable');
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  let release;
  held.set('/games/coming-through-logo.png', new Promise((done) => (release = done)));
  const look = `(() => {
    const picture = document.querySelector('h2 img');
    return [picture.classList.contains('in'), getComputedStyle(picture).animationName];
  })()`;
  const content = new Promise((done) => (parsed = done));
  const load = new Promise((done) => (loaded = done));
  await send('Page.navigate', { url: `${origin}/` });
  await content;
  const waitingLook = await evaluate(look);
  release();
  held.clear();
  await load;
  const arrivedLook = await evaluate(look);
  assert.deepEqual([waitingLook, arrivedLook], [[false, 'loading'], [true, 'appear']]);
});

test('the video shows a small cover until the full one has arrived', { timeout: 60000 }, async () => {
  await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 800, deviceScaleFactor: 1, mobile: true });
  await send('Network.enable');
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }]
  });
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  let release;
  const wait = new Promise((done) => (release = done));
  for (const type of ['jpg', 'webm', 'mp4']) held.set(`/games/coming-through-gameplay.${type}`, wait);
  const shimmer = `getComputedStyle(document.querySelector('.backdrop'), '::after').animationName`;
  const cover = (file) => `new Promise((done) => {
    const video = document.querySelector('video');
    const check = () => video.poster.endsWith('${file}') && (done(true), true);
    if (!check()) new MutationObserver(check).observe(video, { attributes: true });
    setTimeout(() => done(video.poster), 5000);
  })`;
  const content = new Promise((done) => (parsed = done));
  await send('Page.navigate', { url: `${origin}/games/coming-through` });
  await content;
  const small = await evaluate(cover('/coming-through-gameplay-small.jpg'));
  const waitingShimmer = await evaluate(shimmer);
  release();
  held.clear();
  const full = await evaluate(cover('/coming-through-gameplay.jpg'));
  assert.deepEqual([small, full], [true, true]);
  assert.deepEqual([waitingShimmer, await evaluate(shimmer)], ['loading', 'none']);
});

test('a screenshot shows its small copy until the full one has arrived', { timeout: 60000 }, async () => {
  await send('Network.enable');
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  let release;
  held.set('/games/coming-through-screenshots/1-santa.png', new Promise((done) => (release = done)));
  const look = `(() => {
    const picture = document.querySelector('img.phone');
    const { backgroundImage, animationName } = getComputedStyle(picture);
    return [picture.classList.contains('in'), backgroundImage.includes('1-santa-small.jpg'), animationName];
  })()`;
  const content = new Promise((done) => (parsed = done));
  const load = new Promise((done) => (loaded = done));
  await send('Page.navigate', { url: `${origin}/games/coming-through` });
  await content;
  const waitingLook = await evaluate(look);
  release();
  held.clear();
  await load;
  await evaluate(`document.querySelector('img.phone').decode().then(() => new Promise((done) => setTimeout(done, 100)))`);
  const arrivedLook = await evaluate(look);
  assert.deepEqual([waitingLook, arrivedLook], [[false, true, 'loading'], [true, false, 'sharpen']]);
});

test('a late floating character fades in instead of popping up', { timeout: 60000 }, async () => {
  await send('Emulation.setEmulatedMedia', {
    features: [{ name: 'prefers-reduced-motion', value: 'no-preference' }]
  });
  await send('Emulation.setDeviceMetricsOverride', { width: 390, height: 800, deviceScaleFactor: 1, mobile: true });
  await send('Network.enable');
  await send('Network.setCacheDisabled', { cacheDisabled: true });
  let release;
  held.set('/games/coming-through-art/santa-sleigh.png', new Promise((done) => (release = done)));
  const content = new Promise((done) => (parsed = done));
  await send('Page.navigate', { url: `${origin}/` });
  await content;
  const opacity = evaluate(`new Promise((done) => {
    const character = document.querySelector('.cast img');
    const check = () => character.classList.contains('in') && (done(Number(getComputedStyle(character).opacity)), true);
    if (!check()) new MutationObserver(check).observe(character, { attributes: true });
  })`);
  await new Promise((done) => setTimeout(done, 1500));
  const place = `document.querySelectorAll('.cast img')[1].offsetLeft`;
  const placeBefore = await evaluate(place);
  release();
  held.clear();
  const arrived = await opacity;
  assert.equal(await evaluate(place), placeBefore, 'a character already showing moved when another arrived');
  assert.ok(arrived < 0.5, `opacity on arrival was ${arrived}`);
  const jump = await evaluate(`(() => {
    const character = document.querySelector('.cast img');
    const at = (time) => {
      for (const animation of character.getAnimations()) {
        animation.pause();
        animation.currentTime = time;
      }
      const { x, y, width } = character.getBoundingClientRect();
      return [x, y, width];
    };
    const before = at(799);
    return Math.max(...at(801).map((value, i) => Math.abs(value - before[i])));
  })()`);
  assert.ok(jump < 0.5, `the character jumped ${jump}px when it started to move`);
});
