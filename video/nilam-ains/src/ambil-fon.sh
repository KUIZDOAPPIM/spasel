#!/usr/bin/env bash
# Muat turun fon Poppins (lesen SIL OFL) ke src/fonts/
set -euo pipefail
cd "$(dirname "$0")" && mkdir -p fonts && cd fonts
for f in Medium SemiBold Bold ExtraBold ExtraBoldItalic BlackItalic; do
  curl -sSfL -o "Poppins-$f.ttf" "https://raw.githubusercontent.com/google/fonts/main/ofl/poppins/Poppins-$f.ttf"
done
echo "Fon siap."
