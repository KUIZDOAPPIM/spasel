#!/usr/bin/env bash
# Fon Baloo 2 (lesen OFL): fail boleh ubah dari Google Fonts (teks 2D) dan berat 800 statik dari Fontsource/npm (teks 3D; perlukan python3 + fonttools)
set -euo pipefail
cd "$(dirname "$0")"; mkdir -p public/fonts; D=$(mktemp -d)
curl -fsSL 'https://raw.githubusercontent.com/google/fonts/main/ofl/baloo2/Baloo2%5Bwght%5D.ttf' -o public/fonts/Baloo2.ttf
curl -fsSL https://registry.npmjs.org/@fontsource/baloo-2/-/baloo-2-5.3.1.tgz -o "$D/f.tgz"; tar -xzf "$D/f.tgz" -C "$D"
python3 -c "import sys;from fontTools.ttLib import TTFont;f=TTFont(sys.argv[1]);f.flavor=None;f.save('public/fonts/Baloo2-800.ttf')" "$D/package/files/baloo-2-latin-800-normal.woff"; ls -la public/fonts
