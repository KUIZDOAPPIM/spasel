#!/usr/bin/env bash
# Muat turun fon (lesen SIL OFL) daripada repositori Google Fonts ke src/fonts/
set -euo pipefail
cd "$(dirname "$0")" && mkdir -p fonts && cd fonts
base=https://raw.githubusercontent.com/google/fonts/main/ofl
curl -sSfL -o Amiri-Regular.ttf   "$base/amiri/Amiri-Regular.ttf"
curl -sSfL -o Fraunces.ttf        "$base/fraunces/Fraunces%5BSOFT,WONK,opsz,wght%5D.ttf"
curl -sSfL -o Fraunces-Italic.ttf "$base/fraunces/Fraunces-Italic%5BSOFT,WONK,opsz,wght%5D.ttf"
curl -sSfL -o Quicksand.ttf       "$base/quicksand/Quicksand%5Bwght%5D.ttf"
echo "Fon siap."
