#!/usr/bin/env bash
# Fon Baloo 2 (lesen OFL) dari Google Fonts
set -euo pipefail
cd "$(dirname "$0")/.."; mkdir -p public/fonts
curl -fsSL 'https://raw.githubusercontent.com/google/fonts/main/ofl/baloo2/Baloo2%5Bwght%5D.ttf' -o public/fonts/Baloo2.ttf
