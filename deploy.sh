#!/usr/bin/env bash
set -euo pipefail

# Camino de actualización de producción. Lo corre el runner self-hosted al
# pushear a main (.github/workflows/deploy.yml).
# OJO: `git reset --hard` descarta commits locales y cambios sin commitear en
# este checkout. El .env no se toca porque está ignorado por git.

cd "$(dirname "$0")"

echo "==> Fetching latest changes..."
git fetch origin main

echo "==> Checking out main..."
git checkout main

echo "==> Resetting to origin/main..."
git reset --hard origin/main

echo "==> Rebuilding and restarting containers..."
docker compose up -d --build

echo "==> Cleaning dangling images..."
docker image prune -f >/dev/null || true

echo "==> Done: $(git log -1 --format='%h %s')"
