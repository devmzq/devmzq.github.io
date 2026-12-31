# Common tasks

Work on the `main` branch. Preview with `npm run dev`. When happy, [publish](#publish).

## Mark a game or app as released

In `src/lib/apps.js`, add its store link to the entry:

```js
playStoreUrl: 'https://play.google.com/store/apps/details?id=com.devmzq.comingthrough',
```

"Coming soon" turns into the Google Play badge everywhere.

## Add a game or app

1. Put a square icon (about 192×192, PNG or SVG) in `static/games/` or `static/apps/`.
2. Add an entry to the list in `src/lib/apps.js`:

```js
{
  slug: 'my-app',
  title: 'My App',
  kind: 'app',
  description: 'One sentence about what it does.',
  icon: '/apps/my-app.png'
}
```

Put a comma between entries. The **first** entry in the list is the big one at the top of
the home page, so move an entry there to feature it.

If a title shows ads, add `ads: true` to its entry. It is then listed on the `/ads` page.

## Give a game its own page

Add `screenshots` to its entry. It then gets a page at `/games/<slug>`.

1. Shrink each portrait screenshot (9:16) to 540 pixels wide:

```sh
magick original.png -resize 540x -strip static/games/my-game-screenshots/1.png
```

   Create the folder first with `mkdir -p static/games/my-game-screenshots`.

2. In the entry, add:

```js
screenshots: [
  { src: '/games/my-game-screenshots/1.png', alt: 'What the picture shows' }
]
```

Optional extras for the same entry: `logo` (a title image) and `features` (a list of short
sentences). The featured game shows its gameplay video on the home page. A `logo` should read
well on a dark purple background.

For its own picture when a link to the page is shared, add `preview`: the path of a 1200×630
image in `static/`. Without it, the site's `preview.png` is used.

Each set of screenshots shows as one swipeable row, and a tap opens the full picture. For
landscape or tablet screenshots, add `galleries` to the entry. Each becomes its own row, with a
title and a list of pictures with their sizes:

```js
galleries: [
  {
    title: 'Landscape',
    shots: [{ src: '/games/my-game-wide/1.png', alt: 'What it shows', width: 912, height: 512 }]
  }
]
```

## Add a gameplay video

Record the game on your phone or computer, without sound. Then make a small portrait copy and a
still picture from it:

```sh
ffmpeg -i recording.mp4 -t 18 -an -vf "scale=540:960:flags=neighbor,fps=30" -c:v libvpx-vp9 -crf 34 -b:v 0 static/games/my-game-gameplay.webm
ffmpeg -i recording.mp4 -t 18 -an -vf "scale=540:960:flags=neighbor,fps=30" -c:v libopenh264 -b:v 1200k -pix_fmt yuv420p -movflags +faststart static/games/my-game-gameplay.mp4
ffmpeg -ss 4 -i static/games/my-game-gameplay.webm -frames:v 1 static/games/my-game-gameplay.jpg
```

The game's title and buttons are shown on top of the video. For wide screens you can add a
1280×720 version the same way, under `video.wide` with its own `mp4`, `webm` and `poster`.

Keep each file under about 3 MB. In the game's entry in `src/lib/apps.js`, add:

```js
video: {
  mp4: '/games/my-game-gameplay.mp4',
  webm: '/games/my-game-gameplay.webm',
  poster: '/games/my-game-gameplay.jpg'
}
```

## Add a privacy policy

1. Copy an existing page:

```sh
cp -r src/routes/privacy/coming-through src/routes/privacy/my-app
```

2. Edit `src/routes/privacy/my-app/+page.svelte`. Change the title, the date and **every
   statement** so it matches what your app really does: what it collects, which ads or other
   services it uses, and which permissions it asks for.
3. In `src/lib/apps.js`, add `privacyUrl: '/privacy/my-app'` to the app's entry.

The link, the list on `/privacy` (or `/terms`) and the sitemap update by themselves. Terms work the same
way, with `src/routes/terms/` and `termsUrl`.

## Change text, email or links

| What | Where |
|---|---|
| Email, site name, Google Play developer page | `src/lib/site.js` |
| Game and app names and descriptions | `src/lib/apps.js` |
| Questions and answers | `src/lib/content.js` |
| Why there are ads | `src/routes/ads/+page.svelte`, and the home page |
| Headline and other home page text | `src/routes/+page.svelte` |
| Colours and fonts | `src/app.scss` (see [The design](how-it-works.md#the-design)) |
| Ad publisher line | `static/app-ads.txt` |

If you change a privacy policy or terms page, change its effective date too, then approve the
new wording, or publishing will stop:

```sh
bash scripts/check-legal.sh --approve
```

Do the same after adding a new policy or terms page. The Coming
Through policy also exists in the game project (`gdx-coming-through/docs/privacy-policy.html`),
so update both.

## Change the preview image for shared links

Replace `static/preview.png` with another 1200×630 image.

## Publish

1. Commit your changes:

```sh
git add -A
git commit -m "Describe the change"
```

2. Build and prepare:

```sh
npm run publish-site
```

3. Put it online:

```sh
git push origin main gh-pages
```

4. Wait a minute or two, then open <https://devmzq.github.io>. If you see the old version,
   reload with Ctrl+Shift+R.
