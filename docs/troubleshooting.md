# Troubleshooting

## `git push` asks for a password and fails

GitHub does not accept your account password here. Use a **personal access token**
(GitHub → Settings → Developer settings → Personal access tokens). A classic token needs the
`repo` scope, and `workflow` if the change touches `.github/workflows/`.

If a password window opens (KDE's "askpass"), paste the token there. If it is hidden behind
other windows, the push looks stuck.

## The site did not change after publishing

- Did you run `git push origin main gh-pages`? The publish script does not push.
- Wait two minutes, then reload with Ctrl+Shift+R.
- Check **Settings → Pages**: **Deploy from a branch**, `gh-pages`, `/ (root)`.

## The site shows the README, or pages give "404"

Pages is set to the `main` branch, which holds source files only. Change it to `gh-pages`.

## The publish script stops

| Message | What to do |
|---|---|
| Switch to the main branch first | `git switch main` |
| There are uncommitted changes | Commit them, then run it again |
| A privacy policy or terms page changed | If you did not mean to, undo it. If you did, see [Change text](common-tasks.md#change-text-email-or-links). |
| gh-pages is behind origin/gh-pages | `git fetch && git branch -f gh-pages origin/gh-pages` |
| `'gh-pages' is already used by worktree` | Another folder or window has `gh-pages` open. Switch it back to `main`. |

## The build fails

Read the first error. The usual causes:

- **A link or image points to nothing**, for example a `privacyUrl` without its page. The
  message names the missing address.
- **A missing comma or quote** in `src/lib/apps.js`.
- **Tools not installed** after a fresh clone: `npm install`.

## Thousands of new files appear in Git

You switched to `gh-pages`, which has no list of files to ignore. Run `git switch main`.
To ignore them on every branch, add `node_modules/`, `.svelte-kit/` and `build/` to
`.git/info/exclude`.

## GitHub Actions says the account is locked for billing

Your account had a failed or unpaid payment. It does not affect publishing through
`gh-pages`. To fix the account, see [github.com/settings/billing](https://github.com/settings/billing).

## Google cannot verify the site

Open <https://devmzq.github.io/google91d66e2e5ee62ca1.html>. It should show one line of text.
The file must stay in `static/`: a file added only to `gh-pages` is removed by the next publish.

## AdMob does not find `app-ads.txt`

Open <https://devmzq.github.io/app-ads.txt>. It should show your publisher line. The developer
website on the Play listing must be `https://devmzq.github.io`, and AdMob can take a day or
more to check it.
