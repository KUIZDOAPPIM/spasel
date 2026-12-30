# Mystery Weather

An interactive 3D animated English lesson for **Transisi Tahun 1**, based on textbook page 31, with **Cikgu Syazone**, a boy, a girl and friendly weather characters.
Target words: **sunny, cloudy, rainy, windy**. Target question: *What do I need?*

## How to open

`index.html` is **one complete file**: video, voices, music, pictures and font are all inside. Download that one file, double-click it and press **START**. No internet and no installation needed.

For a public link, turn on GitHub Pages (Settings → Pages) and open `aplikasi/mystery-weather/`.

## Video version

`output/mystery_weather.mp4` is the 1080p version for the classroom screen (6 minutes 59 seconds). Every question gives thinking time before the answer appears.

## Contents

| Part | What pupils do |
|---|---|
| Welcome to Weather World | Meet the characters |
| Story Time | Learn sunny, cloudy, rainy and windy, and repeat the words |
| Match the Weather! | Drag 4 words to 4 pictures (40 points) |
| Station 1: Sunny Day | Choose 3 things for a sunny day |
| Station 2: Weather Puzzle | Complete four 2 × 2 jigsaws and say the weather |
| Station 3: Rain, Rain! | Choose 2 things for a rainy day |
| Weather Quiz Time! | 5 questions (50 points) |
| Explorer Certificate | Collect 3 stamps, then type a name on the certificate |
| Revision and Goodbye | Say the words again |

There are 18 stars. Correct on the first try gives 10 points; after trying again, 5 points. The name typed on the certificate stays on the page. It is not saved or sent anywhere.

## Controls

`‹` back · **START** · **PAUSE** · **REPLAY** · **NEXT** · chapters · subtitles · music · sound · full screen.
Drag with a mouse or a finger, or press a card and then press its place.
Keyboard or slide clicker: `→` next · `←` back · `Space` start or pause · `R` replay · `A` `B` `C` choose an answer · `F` full screen · `M` music.

## Sound

The voices are synthetic English voices. All sound effects are synthesised. Original music, played with FluidR3 GM (MIT).

## Editing

Text and questions: `sumber/apl.mjs`. Player: `sumber/pemain.js`, `sumber/gaya-tambahan.css`. Voices: `sumber/naskhah.py`. Sound effects: `sumber/bunyi_babak.py`. 3D scenes: `sumber/adegan.js`; weather characters: `../enjin/tiga/cuaca.js`. MP4 version: `sumber/tayang.mjs`.

The build steps are in [`../enjin/README.md`](../enjin/README.md), with one extra step: `sh sumber/gambar.sh` after `rakam.mjs` (the game pictures come from the 3D clips). This app ends with the single-file version:

```sh
node bina.mjs mystery-weather
sh ../mystery-weather/sumber/ringan.sh   # after the MP4 is finished: compress the clips
node bina.mjs mystery-weather --satu ../mystery-weather/index.html
```
