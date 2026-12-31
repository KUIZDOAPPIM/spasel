# The Magical Animal Adventure!

Interactive 3D **English lesson for Program Transisi Tahun Satu**, theme Dunia di Sekeliling Saya, sub-theme Misteri Alam Rimba, textbook page 39 (Activity 1: The Hungry Caterpillar; Activity 2: What's That Sound?). Max, Lily and Cater the little caterpillar explore a magical jungle. **CikguSyazone – Learning Is Fun!**

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **START**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/magical-animal-adventure/`.

## Versi video

`output/magical-animal-adventure.mp4` ialah versi tayangan 1080p (11 minit 26 saat). Masa untuk meneka, menyebut dan menjawab sudah dimasukkan.

## Isi

| Scene | What pupils do |
|---|---|
| Welcome | Meet Max, Lily and Cater |
| The Hungry Caterpillar | See, spell and say 7 food words with Cater |
| Tap and say the food | 7 picture cards: tap, listen to the word and the phrase |
| Story time and favourite food | An original story about Cater, then complete *My favourite food is ______.* |
| Draw your favourite animal | Drawing pad with colours, undo, clear and save; the sentence is saved under the picture |
| What's that sound? | 6 animals: listen, then 5 seconds to answer |
| Animal sound cards | Tap an animal to hear its sound again |
| Guess the animal sound! | 6 sounds in random order, 3 picture choices |
| Sing along: Animal Talk! | An original chant; the words light up |
| Final challenge | 5 questions, automatic score, certificate (type a name, print) |
| Goodbye | *Learn English, have fun!* |

26 stars: 7 food cards, 1 favourite food, 1 drawing, 6 sound cards, 6 guesses and 5 quiz questions. The quiz score counts answers that are right on the first try. Question 5 accepts every answer.

### Catatan untuk guru

- Aplikasi memperkenalkan **tajuk** buku *The Very Hungry Caterpillar* karya Eric Carle sahaja. Teks dan ilustrasi buku itu tidak disalin; Cater dan ceritanya adalah asal. Guru perlu membacakan buku sebenar.
- Sebutan murid **tidak dinilai** oleh aplikasi; guru yang mendengar dan membimbing.
- *Carrot* ialah sayur dan *leaf* ialah daun, jadi Cater berkata "I love fruits!" selepas lima buah sahaja.
- Lukisan, jawapan dan nama pada sijil kekal di dalam pelayar dan tidak dihantar ke mana-mana.

## Kawalan

`‹` back · **START** · **PAUSE** · **REPLAY** · **NEXT** · scenes · restart lesson (tap two times) · subtitles · music · sound · full screen.
Papan kekunci atau alat tukar slaid: `→` next · `←` back · `Space` start atau pause · `R` replay · `A` hingga `C` atau `1` hingga `3` pilih jawapan · `F` full screen · `M` music.

## Bunyi

Suara watak ialah suara sintetik Inggeris British. Bunyi enam haiwan dan semua kesan lain disintesis (`sumber/haiwan_bunyi.py`, `sumber/bunyi_babak.py`). Muzik dan lagu asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`, `sumber/papan.js`. Suara: `sumber/naskhah.py`, kemudian `sumber/gabung.py` (suara beramai-ramai) dan `sumber/irama.py` (lagu). Lakonan 3D: `sumber/adegan.js`; watak dan makanan: `../enjin/tiga/ajaib.js`. Gambar kad: `node sumber/gambar.mjs`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `kembara`). Selepas `1_suara.py`, jalankan `gabung.py` dan `irama.py` sebelum `2_jadual.py`; `python sumber/bunyi_babak.py media/kesan` menghasilkan bunyi haiwan untuk permainan. Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs magical-animal-adventure
sh ../magical-animal-adventure/sumber/ringan.sh   # selepas MP4 siap: mampatkan klip
node bina.mjs magical-animal-adventure --satu ../magical-animal-adventure/index.html
```
