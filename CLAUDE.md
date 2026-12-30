# Website rules

SvelteKit site for devmzq's Android games and apps. Read `docs/how-it-works.md` first.

- **Never change the wording of privacy policies or terms** (`src/routes/privacy/*`,
  `src/routes/terms/*`) unless the user asks for that change. Styling is fine. If something in
  them looks wrong or out of date, report it. Never run `scripts/check-legal.sh --approve`
  without the user's say-so.
- Commit, publish with `npm run publish-site`, then push with
  `git push origin main gh-pages`. You may push without asking. Never force-push.
- After pushing, check that the change is live.
- Say only true things about the apps. Ads are not a feature for the user.
- Keep the look calm and minimal; write guides in plain, simple English.

## Content review

An Opus agent reviews the page content from time to time. It only reads and reports:
wrong or unproven claims (check against the app projects), ad wording written from the
developer's side, typos, unclear sentences, stale "Coming soon" labels, and places where the
policy or terms no longer match what the game does.
