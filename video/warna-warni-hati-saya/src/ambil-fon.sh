#!/usr/bin/env bash
# Fon tulisan tangan Mali (lesen OFL) daripada Google Fonts
cd "$(dirname "$0")"; mkdir -p fonts; for w in SemiBold Bold; do curl -fsSL "https://raw.githubusercontent.com/google/fonts/main/ofl/mali/Mali-$w.ttf" -o fonts/Mali-$w.ttf; done; ls -la fonts
