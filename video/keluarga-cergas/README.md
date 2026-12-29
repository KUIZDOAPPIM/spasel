# Keluarga Cergas – Suria Pagi

Video animasi 3D Bahasa Melayu Tahun 3 (Jilid 1), Unit 1: Keluarga Cergas. Kemahiran Mendengar dan Bertutur; aktiviti *Mendengar dan menyebut ayat tunggal*. Penerbit: **CIKGUSYAZONE** · #CikguSyazone

1920×1080, 30 fps, 145 saat, H.264 + AAC, −14 LUFS.

## Hasil (`output/`)

| Fail | Isi |
|---|---|
| `keluarga_cergas_suria_pagi.mp4` | Video siap, sari kata sudah tertera |
| `subtitles_bahasa_melayu.srt` | Sari kata berasingan |
| `youtube_thumbnail.png` | Thumbnail 1280×720 |

## Susunan babak (`src/scenes/`)

| Masa | Fail | Isi |
|---|---|---|
| 0:00–0:17 | `OpeningScene.js` | Taman pada waktu pagi, tajuk, keluarga berjalan |
| 0:17–0:41 | `MotherAndNabilaScene.js` | Nabila dan ibu; pengunjung bersenam |
| 0:41–1:19 | `FatherExerciseScene.js` | Ayah dan anak di alat senaman; senaman keluarga |
| 1:19–1:47 | `VitaminDScene.js` | Soalan anak, vitamin D, tulang kuat, lawan penyakit |
| 1:47–2:25 | `ClosingScene.js` | Berjoging, aktiviti sebut ayat, penutup dan jenama |

## Struktur

- `src/components/` – watak (`orang.js`, `pakaian.js`, `rangka.js`), taman (`taman.js`), prop dan set ilustrasi (`alat.js`), teks skrin dan sari kata (`paparan.js`)
- `src/animations/gerak.js` – berjalan, berjoging, isyarat tangan, kelipan, gerak bibir
- `src/jadual.json` – masa setiap dialog, perkataan dan bentuk mulut
- `pahat.mjs` – memahat model watak → `public/model/*.bin`
- `audio-src/` – suara, muzik, kesan bunyi, campuran, SRT
- `public/audio/` – `suara`, `muzik`, `suasana`, `kesan` (lapisan berasingan) dan `campuran`

## Bina semula

Perlu Node 20+, Playwright (Chromium), ffmpeg, Python 3 (`edge-tts pyworld soundfile numpy scipy mido "setuptools<81"`), fluidsynth dan soundfont FluidR3 GM.

```bash
npm install && ./ambil-fon.sh
node pahat.mjs ayah,lelaki2,ibu,wanita2,nabila,adik,anak,budak2     # model watak
# audio (hanya jika dialog atau muzik diubah)
mkdir -p kerja
python audio-src/1_suara.py kerja && python audio-src/2_jadual.py kerja
python audio-src/3_muzik.py kerja /usr/share/sounds/sf2/FluidR3_GM.sf2
python audio-src/4_kesan.py kerja && ./audio-src/5_campur.sh kerja
node audio-src/6_sarikata.mjs                                       # SRT
# gambar
node rakam.mjs gambar 5,34,91                                       # pratonton -> pratonton/
./bina.sh                                                           # render penuh -> output/ (± 1 jam, 4 teras CPU)
HAL=thumbnail.html node rakam.mjs gambar 0                          # thumbnail -> pratonton/p_0.jpg
```

`bina.sh` merender 15 segmen; segmen yang siap tidak diulang. Untuk merender semula satu segmen, padam `frames/segNN.siap`.

## Sumber dan lesen

- Watak, taman, muzik, kicauan burung dan kesan bunyi dibuat khas untuk video ini.
- Suara sintetik ms-MY (Yasmin dan Osman, edge-tts); nada diubah suai menjadi lima watak.
- Fon Baloo 2 (OFL), soundfont FluidR3 GM (MIT), three.js (MIT).
- `public/images/rujukan.png` ialah imej rujukan yang dibekalkan; tidak dipaparkan dalam video.
