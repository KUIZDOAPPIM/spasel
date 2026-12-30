#!/bin/sh
# Pictures for the games (media/gambar), taken from the 3D clips. Run after rakam.mjs and before ringan.sh.
cd "$(dirname "$0")/.." && mkdir -p media/gambar
g() { ffmpeg -y -v error -ss "$3" -i "sumber/frames/$2.mp4" -frames:v 1 -vf "crop=$4,scale=$5:flags=lanczos" -q:v 3 "media/gambar/$1.jpg"; }
for n in gsunny gcloudy grainy gwindy; do g $n ${n}_0 1.2 "ih*4/3:ih" 720:540; done
# puzzle pictures: the close shots of each weather character
g p_sunny sunny_0 8 "ih*4/3:ih" 960:720
g p_cloudy cloudy_1 2 "ih*4/3:ih" 960:720
g p_rainy rainy_0 8 "ih*4/3:ih" 960:720
g p_windy windy_0 8 "ih*4/3:ih:iw*.17:0" 960:720
# item cards: two frames each in the clip "cards"
i=0; for n in hat glasses bottle umbrella coat raincoat boots sunhat; do
  ffmpeg -y -v error -i sumber/frames/cards_0.mp4 -vf "select=eq(n\,$((i*2+1))),crop=ih:ih,scale=480:480:flags=lanczos" -frames:v 1 -fps_mode passthrough -q:v 3 "media/gambar/$n.jpg"; i=$((i+1)); done
