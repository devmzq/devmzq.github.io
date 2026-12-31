#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
mode=${1:-quick}

bash scripts/check-legal.sh
npm run --silent build
node --test tests/site.test.js
if [ "$mode" = full ]; then
  node --test tests/browser.test.js
fi
