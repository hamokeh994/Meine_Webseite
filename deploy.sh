#!/usr/bin/env bash
# ينشر index.html و assets من آخر commit على https://karriere-navigator.github.io/
set -euo pipefail
cd "$(dirname "$0")"
URL=https://github.com/karriere-navigator/karriere-navigator.github.io.git
export GIT_TERMINAL_PROMPT=0
TREE=$( { git ls-tree HEAD index.html; git ls-tree HEAD assets; git ls-tree HEAD .nojekyll; } | git mktree )
PARENT=$(git ls-remote "$URL" refs/heads/main | cut -f1)
if [ -n "$PARENT" ]; then git fetch -q "$URL" main; [ "$(git rev-parse "$PARENT^{tree}")" = "$TREE" ] && { echo "لا جديد"; exit 0; }; fi
C=$(git commit-tree "$TREE" ${PARENT:+-p "$PARENT"} -m "${1:-Update site}")
git push -q "$URL" "$C:refs/heads/main"
echo "تم الرفع: $C"
