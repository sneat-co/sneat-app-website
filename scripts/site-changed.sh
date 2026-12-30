#!/usr/bin/env bash
# Prints true when a change can affect the site, false when it only touches
# Markdown notes. Markdown under src/ and public/ is part of the site.
# Usage: scripts/site-changed.sh <base commit>
set -euo pipefail

base=${1:-}
# A first push, a rewritten branch or a missing base: assume the site changed.
if ! git cat-file -e "${base}^{commit}" 2>/dev/null; then
  echo true
elif git diff --quiet "$base" HEAD -- . ':(exclude)*.md' &&
  git diff --quiet "$base" HEAD -- 'src/*.md' 'public/*.md'; then
  echo false
else
  echo true
fi
