# My Food Adventure!

Interactive 3D animated lesson for **English, Transisi Tahun Satu**. Theme *Saya Sihat, Saya Selamat*, topic *Makanan Pilihanku* (page 49). **CIKGU SYAZONE**.

## How to open

`index.html` is **one complete file** with the video, voices, music, pictures and font inside. Download that file, double-click it and press **PLAY**. It needs no internet and no installation.

For a public link, turn on GitHub Pages (Settings → Pages) and open `aplikasi/food-adventure/`.

## Video version

`output/food-adventure.mp4` is the 1920×1080 version for a projector (7 min 51 s). The matching game and four quiz questions with thinking time are included.

## Scenes

| Scene | What pupils do |
|---|---|
| My Food Adventure! | Meet Ben and Mia at the supermarket |
| My Paper Plate Meal | Say five food words, watch six steps, **make a plate** with 3 to 5 foods and say *I have …* |
| What’s in the Basket? | Meet banana, tomato, chocolate and bread |
| Match the Food | **Drag** each word to its picture, then learn *apple* and *carrot* |
| Let’s Draw and Write | **Draw** six foods, copy the words and save the worksheet |
| Food Quiz | **4 questions**, *What is this?*, with 5 seconds to think |
| Let’s Speak English | Say *I like …* and choose *My favourite food is …* |
| See You Again! | Review and goodbye |

There are 9 stars. The score (4) counts answers that are right on the first try. Running out of time does not lower the score.

### Notes for teachers

- All voices are computer voices with British pronunciation. Please model the words too.
- Children use safe scissors with an adult nearby. Check for food allergies before using real food.
- Drawings stay on the device. SAVE PICTURE downloads them as an image.
- Added to the original plan: matching hints, three extra foods for the plate, the example *My favourite food is bread.* and a few short linking lines.

## Controls

`‹` back · **PLAY** · **PAUSE** · **REPLAY** · **NEXT** · scenes · subtitles · music · voice · full screen.
Keyboard or slide clicker: `→` next · `←` back · `Space` play or pause · `R` replay · `A` to `C` choose an answer · `F` full screen · `M` music.

## Sound and font

Voices are synthetic British English. Sound effects are synthesised. The music is original, played with FluidR3 GM (MIT). Font: Baloo 2 (OFL).

## Editing

Text and questions: `sumber/apl.mjs`. Style: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Activities: `sumber/babak.js`. Script: `sumber/naskhah.py`. Sound effects: `sumber/bunyi_babak.py`. 3D scenes: `sumber/adegan.js`. Pictures: `node sumber/gambar.mjs`. MP4 version: `sumber/tayang.mjs`. Shared player: `../enjin/web/teras.js`.

See [`../enjin/README.md`](../enjin/README.md) to rebuild. After the MP4 mix is ready:

```sh
sh ../food-adventure/sumber/ringan.sh          # from enjin/; compress the clips for the single file
node bina.mjs food-adventure --satu ../food-adventure/index.html
```
