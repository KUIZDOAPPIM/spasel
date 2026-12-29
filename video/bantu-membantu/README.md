# Bantu-membantu di Dapur

Video pembelajaran animasi 3D: Bahasa Melayu Tahun 3 KSSR, Unit 1: Keluarga Cergas. Saluran: **Cikgu Syazone**

1920×1080, 30 fps, 281 saat (4:41), H.264 + AAC, −14 LUFS.

## Hasil (`output/`)

| Fail | Isi |
|---|---|
| `bantu_membantu_di_dapur.mp4` | Video siap, sari kata sudah tertera |
| `subtitles_bahasa_melayu.srt` | Sari kata berasingan |
| `youtube_thumbnail.png` | Thumbnail 1280×720 |

## Susunan babak (`src/scenes/`)

| Masa | Fail | Isi |
|---|---|---|
| 0:00–0:14 | `IntroScene.js` | Rumah keluarga pada waktu pagi, tajuk dan jenama |
| 0:14–0:34 | `DapurScene.js` | Nabila ke dapur; ibu membersihkan bahan; ayah membawa barang kering; Nasri membantu |
| 0:34–0:45 | `SegarScene.js` | "Wah, segarnya sayuran dan ikan-ikan ini!" |
| 0:45–1:20 | `VitaminScene.js` | Perbualan tentang vitamin; ilustrasi tenaga, badan sihat, minda cerdas |
| 1:20–1:42 | `SimpanScene.js` | Menyimpan bahan di peti sejuk dan almari |
| 1:42–3:05 | `BacaScene.js` | Jom membaca: 3 ayat tunggal, 3 ayat majmuk, dengan masa untuk murid membaca |
| 3:05–4:21 | `SoalanScene.js` | 5 soalan kefahaman, masa berfikir dan jawapan |
| 4:21–4:41 | `PenutupScene.js` | Penutup, Like / Share / Subscribe |

`AdeganDapur.js` menyimpan aksi yang dikongsi (membasuh, membawa kotak, menyimpan). `pentas.js` menyediakan watak, set dan bahan.

## Struktur

- `src/components/`: watak (`orang.js`, `pakaian.js`, `rangka.js`), dapur (`dapur.js`), bahan masakan (`bahan_masak.js`), rumah dan laman (`laman.js`), ilustrasi (`ilmu.js`), teks skrin, bacaan, soalan dan sari kata (`paparan.js`)
- `src/animations/gerak.js`: berjalan, isyarat tangan, kelipan, gerak bibir
- `src/jadual.json`: masa setiap dialog, perkataan dan bentuk mulut
- `pahat.mjs`: memahat model watak → `public/model/*.bin`
- `audio-src/`: suara, muzik, kesan bunyi, campuran, SRT
- `public/audio/`: `suara`, `muzik`, `suasana`, `kesan` (lapisan berasingan) dan `campuran`

## Cara menghasilkan fail MP4

Perlu Node 20+, Playwright (Chromium), ffmpeg dan Python 3 dengan `fonttools`.

```bash
npm install && ./ambil-fon.sh                    # three.js dan fon
npm install -g playwright && npx playwright install chromium   # jika belum ada
node pahat.mjs ayah,ibu,nabila,nasri             # model watak
node rakam.mjs gambar 5,34,91                    # pratonton -> pratonton/
./bina.sh                                        # render penuh -> output/bantu_membantu_di_dapur.mp4
```

`bina.sh` merender 28 segmen, tiga serentak. Segmen yang siap tidak diulang; untuk merender semula satu segmen, padam `frames/segNN.siap`. Pratonton terus dalam pelayar: jalankan pelayan statik di folder ini, buka `index.html`, kemudian taip `lukis(35)` dalam konsol.

### Mengubah audio (hanya jika perlu)

Perlu `edge-tts soundfile numpy scipy mido`, fluidsynth dan soundfont FluidR3 GM.

```bash
mkdir -p kerja
python audio-src/1_suara.py kerja && python audio-src/2_jadual.py kerja
python audio-src/3_muzik.py kerja /usr/share/sounds/sf2/FluidR3_GM.sf2
python audio-src/4_kesan.py kerja && ./audio-src/5_campur.sh kerja
node audio-src/6_sarikata.mjs                    # SRT
```

Thumbnail: `HAL=thumbnail.html node rakam.mjs gambar 0` → `pratonton/p_0.jpg`

## Sumber dan lesen

- Teks petikan daripada buku teks Bahasa Melayu Tahun 3 KSSR. Gambar buku teks dijadikan rujukan pakaian dan susun atur sahaja; tidak disertakan di sini.
- Watak, set, muzik dan kesan bunyi dibuat khas untuk video ini.
- Suara sintetik ms-MY (Yasmin dan Osman, edge-tts); suara ibu dan Nabila disampel semula.
- Fon Baloo 2 (OFL), soundfont FluidR3 GM (MIT), three.js (MIT).
