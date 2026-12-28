# devmzq.github.io

Developer website built with SvelteKit and Bootstrap.

```sh
npm install
npm run dev      # local preview
npm run build    # static output in build/
```

- Name, email and Google Play link: `src/lib/site.js`
- Home page text: `src/lib/content.js`
- Games: `src/lib/games.js`, icons in `static/games/`
- Privacy policies: one page per game in `src/routes/privacy/<game>/`, listed in `src/lib/policies.js`
- AdMob: put your `app-ads.txt` in `static/`

Pushing to `main` deploys the site. In the repository, set
Settings → Pages → Source to **GitHub Actions**.
