#!/usr/bin/env bash
# Muat turun fon (lesen SIL OFL) dan bekukan paksi boleh ubah Fraunces. Perlu: pip install fonttools
set -euo pipefail
cd "$(dirname "$0")" && mkdir -p fonts && cd fonts
base=https://raw.githubusercontent.com/google/fonts/main/ofl
curl -sSfL -o Amiri.ttf "$base/amiri/Amiri-Regular.ttf"
curl -sSfL -o F.ttf "$base/fraunces/Fraunces%5BSOFT,WONK,opsz,wght%5D.ttf"
curl -sSfL -o FI.ttf "$base/fraunces/Fraunces-Italic%5BSOFT,WONK,opsz,wght%5D.ttf"
curl -sSfL -o Quicksand.ttf "$base/quicksand/Quicksand%5Bwght%5D.ttf"
fonttools varLib.instancer -q F.ttf opsz=144 wght=560 SOFT=60 WONK=0 -o Serif.ttf
fonttools varLib.instancer -q FI.ttf opsz=100 wght=480 SOFT=60 WONK=0 -o Italik.ttf
rm F.ttf FI.ttf
