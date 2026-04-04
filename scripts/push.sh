#!/bin/bash
set -e

MSG="${1:-chore: update}"

git add -A
git commit -m "$MSG"
git push origin main

echo "✓ Pushed to origin/main"
