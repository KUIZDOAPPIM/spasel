# Enjin aplikasi Cikgu Syazone

Dikongsi oleh semua aplikasi dalam folder `aplikasi/`. Watak dan set 3D (three.js) dirender kepada klip MP4; pemain HTML/CSS/JS memainkan klip itu dengan teks, kuiz dan muzik di atasnya. Jadi telefon dan projektor lama pun lancar.

| Fail | Fungsi |
|---|---|
| `web/` | Pemain: `pemain.js`, `gaya.css` (aplikasi boleh guna pemain sendiri: `sumber/pemain.js`) |
| `tiga/` | Watak, gerak, pakaian, set 3D (`cuaca.js`: matahari, awan, hujan, angin, layang-layang, buih; `teroka.js`: padang sekolah, studio seni, cap jari dan cap tangan) |
| `audio/` | Suara (edge-tts), jadual masa, muzik, kesan bunyi |
| `rakam.mjs` | Render klip dan gambar pratonton |
| `bina.mjs`, `muka.mjs` | Bina `index.html` dan muka depan |

## Bina semula satu aplikasi

```bash
cd aplikasi/enjin && npm install && node pahat.mjs     # model 3D (sekali sahaja)
cd audio                                               # Python: edge-tts numpy soundfile scipy mido fonttools brotli; juga ffmpeg, fluidsynth
python 1_suara.py /tmp/kerja ../../misi-pengembaraan
python 2_jadual.py /tmp/kerja ../../misi-pengembaraan
python 3_muzik.py /tmp/kerja FluidR3_GM.sf2 ../../misi-pengembaraan kembara
cd .. && P=3 node rakam.mjs misi-pengembaraan klip     # boleh disambung semula
cd audio && python 4_klip.py /tmp/kerja ../../misi-pengembaraan
cd .. && node bina.mjs misi-pengembaraan               # ubah teks sahaja? Langkah ini sahaja sudah cukup
```

`node bina.mjs <aplikasi> --satu fail.html` menghasilkan satu fail HTML lengkap (semua media di dalamnya).

## Versi MP4 (tayangan)

Teks dan bunyi yang sama dengan aplikasi, tetapi kuiz berjalan sendiri: soalan, kira detik, kemudian jawapan.

Aplikasi yang ada `sumber/tayang.mjs` menyusun versi MP4nya sendiri.

```bash
node video.mjs misi-pengembaraan /tmp/video            # boleh disambung semula; perlukan sumber/frames daripada rakam.mjs
python audio/5_video.py ../misi-pengembaraan /tmp/video ../misi-pengembaraan/output/misi_pengembaraan.mp4
```
