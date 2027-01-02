# How it works

## From your files to the live site

You edit **source files**. A browser cannot show them as they are, so a **build** step turns
them into ordinary web pages. GitHub Pages then serves those pages.

```
 main branch              build/ folder            gh-pages branch          devmzq.github.io
 (source you edit)  --->  (finished pages)  --->   (finished pages)  --->   (what people see)
                  npm run build            npm run publish-site       git push
```

`npm run publish-site` does the first two arrows. It builds, then commits the result to
`gh-pages`. It does not push. Nothing changes online until you run `git push`.

## The two branches

| Branch | Holds | Do you edit it? |
|---|---|---|
| `main` | The source files and these guides | Yes |
| `gh-pages` | Only the built site | No. The publish script writes it. |

On GitHub, **Settings → Pages** must say **Deploy from a branch**, branch `gh-pages`,
folder `/ (root)`.

## Folder map

```
src/
  lib/apps.js          every game and app: the file you will change most
  lib/site.js          site name, web address, email, Google Play link
  lib/content.js       the questions and answers on the home page
  lib/Seo.svelte       page title and the preview shown when a link is shared
  lib/StoreButton.svelte   The Google Play badge or "Coming soon"
  lib/Gameplay.svelte      the gameplay video and its pause button
  lib/Strip.svelte         one swipeable row of screenshots
  routes/              one folder per page (see below)
  app.scss             the look: colours, type, spacing and the phone frames
  app.html             the outer HTML shared by every page
static/                files copied to the site unchanged: images, app-ads.txt and so on
scripts/publish.sh     what `npm run publish-site` runs
scripts/verify.sh      the checks (see below)
tests/                 what the checks test
vite.config.js         build settings
```

`build/`, `node_modules/` and `.svelte-kit/` are created by the tools. Never edit or commit them.

## Pages

A folder in `src/routes/` becomes a web address.

| File | Address |
|---|---|
| `routes/+page.svelte` | `/` |
| `routes/ads/+page.svelte` | `/ads` |
| `routes/games/[slug]/+page.svelte` | `/games/coming-through` (any game with screenshots) |
| `routes/privacy/+page.svelte` | `/privacy` |
| `routes/privacy/coming-through/+page.svelte` | `/privacy/coming-through` |
| `routes/terms/+page.svelte` | `/terms` |
| `routes/terms/coming-through/+page.svelte` | `/terms/coming-through` |
| `routes/404/+page.svelte` | shown for any address that does not exist |
| `routes/sitemap.xml/+server.js` | `/sitemap.xml`, the page list for search engines |

`routes/+layout.svelte` is the header and footer around every page.

## Addresses that must keep working

Google or your games point to these. Do not rename or remove them.

| Address | Used by |
|---|---|
| `/privacy/coming-through` | Play Console and the game |
| `/terms/coming-through` | Play Console |
| `/privacy.html` | the list of policies |
| `/app-ads.txt` | AdMob, to check that the ads are yours |
| `/google91d66e2e5ee62ca1.html` | Google Search Console, to check that the site is yours |

The last two live in `static/`.

## The design

Calm and minimal, with one bright spot: the featured game.

| What | Choice | Where to change it |
|---|---|---|
| Colours | Warm white and charcoal, one clay colour for links | top of `src/app.scss`, light then dark |
| Headlines | Newsreader, a serif font stored in the site itself | `--serif` in `src/app.scss` |
| Other text | The visitor's system font | `$font-family-sans-serif` in `src/app.scss` |
| Buttons | Dark pills (`class="button"`) | `.button` in `src/app.scss` |
| Lists | Thin lines instead of boxes (`class="lines"` or `"rule"`) | `src/app.scss` |
| The sunset | Only behind the featured game (`class="stage"`) | `.stage` in `src/app.scss` |

The sunset colours come from Coming Through's own sky. If you feature another title, change
them to suit it. No fonts or files are loaded from other companies' servers.

## Things to know

- **Everything on the site is public**, including the name, address and phone number in the
  terms page. It also stays in the Git history.
- **The pages are plain HTML** with two small scripts. `static/player.js` runs the pause button
  on gameplay videos and stops the video for visitors who have data saving on. The videos have
  no browser controls, so that none show while the page loads. `static/cast.js` gives
  each floating character its own random movement; without it, they float a fixed way.
- **Dark mode is automatic.** It follows the visitor's device setting.
- **A missing Bootstrap style** usually means its part is not listed in `src/app.scss`.
- **The CSS keeps only the Bootstrap helpers the pages use.** A new kind of helper (for example
  `rounded`) needs its name added to the `$utilities` list in `src/app.scss`.
- **A picture shows a grey box with a light band sweeping across it until it has arrived**, then the grey turns into
  the picture. The video cover and screenshots show a
  small `-small.jpg` copy first (a quarter of the size or less), so a new one needs that copy too.
  The band keeps sweeping over the small copy until the full picture is there.
  The floating characters only fade in, starting when each one arrives. The small script in `src/app.html` marks each arrived picture. It is
  written into the page, so that it listens before the first picture arrives. With reduced
  motion, the box stays still. Give a new picture `decoding="async"`, and `loading="lazy"` if it
  is far down the page.

## Checks

| Command | What it checks |
|---|---|
| `bash scripts/verify.sh` | Policy wording, the build, links, pictures, headings, sitemap, fixed addresses |
| `bash scripts/verify.sh full` | All that, then every page in Chrome: no sideways scrolling or errors |

The full check saves a picture of each page to `screenshots/`. Publishing runs it first.
