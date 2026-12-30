#!/usr/bin/env bash
set -eu
repo=maksim431/design-references
test "$(gh api user --jq .login)" = maksim431 || { echo 'Войдите в gh как maksim431'; exit 1; }
gh repo view "$repo" || gh repo create "$repo" --public
test "$(gh api repos/$repo --jq .visibility)" = public
if [ ! -d .git ]; then
  git init -b main
  git add index.html app.js library.js media README.md publish.sh
  git -c user.name=maksim431 -c user.email=134642885+maksim431@users.noreply.github.com commit -m 'Publish Design References'
fi
git -c credential.helper= -c 'credential.helper=!gh auth git-credential' push "https://github.com/$repo.git" main
gh api "repos/$repo/pages" || gh api -X POST "repos/$repo/pages" -f 'source[branch]=main' -f 'source[path]=/'
for i in {1..40}; do
  if curl -fsSL https://maksim431.github.io/design-references/ | grep -q '<title>Design References</title>'; then
    echo https://maksim431.github.io/design-references/
    exit 0
  fi
  sleep 6
done
echo 'Проверьте статус в Settings → Pages'
exit 1
