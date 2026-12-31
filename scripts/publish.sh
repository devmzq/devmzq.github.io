#!/usr/bin/env bash
set -euo pipefail

cd "$(git rev-parse --show-toplevel)"
root=$PWD

if [ "$(git branch --show-current)" != main ]; then
  echo "Switch to the main branch first: git switch main" >&2
  exit 1
fi
if [ -n "$(git status --porcelain)" ]; then
  echo "There are uncommitted changes. Commit them first, then publish." >&2
  git status --short >&2
  exit 1
fi

bash scripts/check-legal.sh
npm run build

tmp=$(mktemp -d)
trap 'git -C "$root" worktree remove --force "$tmp"' EXIT
git worktree add --quiet "$tmp" gh-pages
cd "$tmp"

if ! git merge-base --is-ancestor origin/gh-pages HEAD; then
  echo "gh-pages is behind origin/gh-pages. Run: git fetch && git branch -f gh-pages origin/gh-pages" >&2
  exit 1
fi

git rm -rq --ignore-unmatch .
cp -a "$root/build/." .
touch .nojekyll
git add -A

if git diff --cached --quiet; then
  echo "Nothing changed: gh-pages already matches main."
else
  git commit -qm "Publish site built from $(git -C "$root" rev-parse --short HEAD)"
  echo "Committed to gh-pages. To put it online, run:"
  echo
  echo "  git push origin main gh-pages"
fi
