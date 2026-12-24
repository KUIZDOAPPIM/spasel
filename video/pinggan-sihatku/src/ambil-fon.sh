#!/usr/bin/env bash
# Fon Baloo 2 (lesen SIL OFL)
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p fonts
curl -sSfL -o fonts/Baloo2.ttf "https://raw.githubusercontent.com/google/fonts/main/ofl/baloo2/Baloo2%5Bwght%5D.ttf"; echo "Fon siap."
