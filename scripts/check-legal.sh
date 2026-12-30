#!/usr/bin/env bash
# Stops if the wording of a privacy policy or terms page changed without being approved.
#   bash scripts/check-legal.sh            check
#   bash scripts/check-legal.sh --approve  record the current wording as approved
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
record=scripts/legal.sha256

current() {
  for f in src/routes/privacy/*/+page.svelte src/routes/terms/*/+page.svelte; do
    # Only the text inside <article>, so that design changes do not count.
    printf '%s  %s\n' "$(sed -n '/<article/,/<\/article>/p' "$f" | sed '1d;$d' | sha256sum | cut -d' ' -f1)" "$f"
  done
}

if [ "${1:-}" = --approve ]; then
  current >"$record"
  echo "Recorded the current wording."
elif ! diff <(cat "$record") <(current) >/dev/null; then
  echo "A privacy policy or terms page changed (or was added or removed):" >&2
  diff <(cat "$record") <(current) | awk '/^[<>]/ {print "  " $3}' | sort -u >&2
  echo "If you meant it: update its effective date, then run: bash scripts/check-legal.sh --approve" >&2
  exit 1
fi
