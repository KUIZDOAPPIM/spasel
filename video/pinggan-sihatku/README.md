# Pinggan Sihatku (Nada dan Rasa) – video lagu 3D

Video karaoke 3D 16:9 (1920×1080, 30 fps, ±1 min 51 s) untuk **Alam dan Manusia Tahun 1, KP2027**. Audio ialah lagu asal yang dibekalkan pengguna (melodi Lagu Tiga Kupang).

- `pinggan-sihatku.mp4` – video siap
- `pinggan-sihatku.srt` – sari kata

| Masa | Babak |
|---|---|
| 0:00–0:22 | Pengenalan, tajuk, muzik mula |
| 0:22–0:33 | Rangkap 1: sarapan susu dan roti, belajar di kelas |
| 0:33–0:44 | Rangkap 2: nasi, sayur, ikan; bersukan |
| 0:44–0:55 | Rangkap 3: makan malam, rehat, tidur, bangun pagi |
| 0:55–1:07 | Perkusi: kompang, kerincing, marakas, tamborin |
| 1:07–1:40 | Ulangan rangkap 1–3 |
| 1:40–1:51 | Pinggan sihat suku-suku-separuh dan penutup |

Masa lirik dalam `src/lagu.json` dianggar daripada spektrogram vokal. Bahagian suku-suku-separuh ditambah sebagai pengukuhan; ia tiada dalam lirik.

## Bina semula
`cd src && npm i && ./ambil-fon.sh && ./bina.sh <fail audio lagu>` (perlu Node, Playwright, ffmpeg). Pratonton: `./grid.sh nama 2,13,25`.
