#!/usr/bin/env bash
# Fon (lesen OFL) daripada Google Fonts: RocknRoll One (tajuk), M PLUS Rounded 1c (lirik & label)
cd "$(dirname "$0")"; mkdir -p fonts; B=https://raw.githubusercontent.com/google/fonts/main/ofl
curl -fsSL $B/rocknrollone/RocknRollOne-Regular.ttf -o fonts/RocknRollOne-Regular.ttf
for w in Bold Black; do curl -fsSL $B/mplusrounded1c/MPLUSRounded1c-$w.ttf -o fonts/MPLUSRounded1c-$w.ttf; done; ls -la fonts
