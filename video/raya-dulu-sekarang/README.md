# Raya Dulu vs Raya Sekarang: Kenangan Yang Tak Mungkin Kembali

Video nostalgia Aidilfitri, 2 minit 59 saat, 16:9 Full HD, bersama versi menegak untuk YouTube Shorts.

| Fail | Kegunaan |
|---|---|
| `raya-dulu-vs-sekarang.mp4` | Video penuh 1920×1080, suara, muzik, kesan bunyi dan sari kata |
| `raya-dulu-vs-sekarang-shorts.mp4` | Versi pendek 1080×1920 (57 saat) |
| `thumbnail.jpg` | Thumbnail YouTube 1280×720 |
| `raya-dulu-vs-sekarang.srt` | Sari kata Bahasa Melayu untuk dimuat naik berasingan |
| `YOUTUBE.md` | Tajuk, keterangan, bab, tag dan hashtag |
| `SKRIP.md` | Skrip suara penuh dengan masa |
| `audio/` | Suara, muzik, kesan bunyi dan takbir secara berasingan (untuk suntingan semula) |
| `src/` | Kod sumber |

## Sumber

- **Gambar:** dijana dengan model terbuka Z-Image Turbo (Apache 2.0), dibesarkan dengan Real-ESRGAN. Gerakan kamera dan persekitaran ditambah melalui peta kedalaman (Depth Anything V2 Small). Semua watak adalah rekaan.
- **Suara narator:** suara AI Bahasa Melayu Malaysia (`ms-MY-OsmanNeural`).
- **Takbir:** suara AI berbahasa Arab, diproses supaya terdengar seperti dari pembesar suara surau yang jauh. Untuk hasil terbaik, gantikan dengan rakaman takbir sebenar: letakkan rakaman itu di tempat `audio/takbir.m4a`.
- **Muzik:** gubahan asal, dimainkan dengan bunyi instrumen FluidR3 GM (lesen MIT). Tiada lagu raya komersial digunakan.
- **Kesan bunyi:** disintesis sepenuhnya dengan kod.
- **Skrin telefon dan kod imbas:** rekaan semata-mata. Kod itu tidak boleh diimbas.

## Bina semula

```
cd src
python 0_muat_model.py                       # model Z-Image Turbo
python 1_suara.py KERJA                      # suara dan jadual masa
python 2_teks.py MODEL KERJA/prom.pt         # kod prom
python 3_imej.py MODEL KERJA/prom.pt DRAF 768x432
python 3c_halus.py MODEL KERJA/prom.pt DRAF HALUS ESRGAN.onnx && python 3d_kemas.py HALUS
python 4a_muzik.py KERJA FluidR3_GM.sf2 && python 4b_bunyi.py KERJA && python 4c_campur.py KERJA
python 5_plat.py DEPTH.onnx HALUS PLAT
bash 7_gabung.sh python PLAT KERJA FON keluar.mp4
```
