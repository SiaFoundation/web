#!/usr/bin/env bash
# Fails if any workspace package's current version has no git tag on origin,
# so a publish that silently skips tags or releases fails the workflow.
set -euo pipefail

tags=$(git ls-remote --tags origin | sed 's#.*refs/tags/##; s#\^{}$##' | sort -u)

missing=0
for f in apps/*/package.json libs/*/package.json; do
  tag=$(node -p "const p=require('./$f'); p.name + '@' + p.version")
  if ! grep -qxF "$tag" <<<"$tags"; then
    echo "::error::Missing release tag $tag"
    missing=1
  fi
done

exit $missing
