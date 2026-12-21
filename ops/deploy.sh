#!/usr/bin/env bash
set -euo pipefail

echo "Running the local @adaptive-ds/imagemagick deployment preflight."
bun run format:check
bun run lint
bun run type-check
bun run test
bun run build
