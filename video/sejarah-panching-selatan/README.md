# Sejarah Pembangunan SK (LKTP) Sungai Panching Selatan

Video 3D 2 minit, 16:9 (1920x1080). Bermula dengan penerbangan dron dari Menara Kuantan 188 ke Air Terjun Sungai Pandan dan terus ke sekolah, kemudian masa diputar balik untuk menunjukkan pembangunan sekolah.

- `sejarah-panching-selatan.mp4`: video dengan suara latar Bahasa Melayu, muzik asli dan kesan bunyi
- `sejarah-panching-selatan.srt`: sari kata

## Fakta dan sumber

| Fakta dalam video | Sumber |
|---|---|
| Menara Kuantan 188, setinggi 188 m, di tepi Sungai Kuantan | [Wikipedia: Kuantan 188](https://en.wikipedia.org/wiki/Kuantan_188) |
| Air terjun kira-kira 25 km dari bandar Kuantan, bertingkat | [Wikipedia](https://en.wikipedia.org/wiki/Sungai_Pandan_Waterfall), [Sinar Harian](https://www.sinarharian.com.my/ampArticle/25784) |
| LKTP/FELDA ditubuhkan 1956 | [Wikipedia: FELDA](https://en.wikipedia.org/wiki/Federal_Land_Development_Authority) |
| Gugusan FELDA Panching dibuka sekitar 1969 | Anggaran daripada [blog SMK Seri Panching](http://seripanching.blogspot.com/p/history.html): SMK dibina pada 1975, selepas gugusan wujud enam tahun |
| Murid pertama SMK Seri Panching (48 murid, 3 guru) menumpang di SK Panching Selatan, Januari 1975 | Blog yang sama. Blog itu turut menyebut sesi persekolahan bermula 1 Januari 1976 |
| Kejohanan Sukan Tahunan ke-33, 26 November 2023; moto sekolah | [Buku program SPASEL 2023](https://anyflip.com/nudsw/kfaf/basic) |

Fakta diambil daripada petikan hasil carian kerana laman asal tidak dapat dibuka dari persekitaran binaan. Sila sahkan dengan rekod sekolah.

**Belum ditemui:** tarikh penubuhan SK (LKTP) Sungai Panching Selatan, nama guru besar, dan tarikh setiap bangunan dibina. Video tidak menyebut tarikh-tarikh ini.

**Ilustrasi:** reka bentuk sekolah (termasuk sekolah kayu), susun atur kampung, menara dan air terjun ialah tafsiran 3D, bukan replika. Jarak antara lokasi dipendekkan.

## Bina semula

```bash
cd src
npm install && ./ambil-fon.sh
pip install edge-tts numpy scipy
python3 jana_suara.py ms-MY-OsmanNeural   # suara latar (teks dalam LINES)
python3 audio.py                          # campuran audio + SRT
./lihat.sh cuba 3,25,60,109               # pratonton 4 bingkai
./bina.sh 30                              # render penuh, perlukan Playwright + ffmpeg
```

Teks skrin, kamera dan garis masa ada dalam `main.js`; bangunan sekolah dan watak dalam `sekolah.js`. Padam `frames/seg*.siap` sebelum render semula selepas mengubah babak.
