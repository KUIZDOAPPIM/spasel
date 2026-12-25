# Warna-warni Hati Saya (Nada dan Rasa) – video lagu doodle

Video karaoke doodle 2D 16:9 (1920×1080, 30 fps, ±2 min 46 s) untuk **Alam dan Manusia Tahun 1, KP2027** (emosi, SP 4.1.14–4.1.18). Audio ialah lagu asal yang dibekalkan pengguna (melodi Trek Tek Tek).

- `warna-warni-hati-saya.mp4` – video siap
- `warna-warni-hati-saya.srt` – sari kata

| Masa | Babak |
|---|---|
| 0:00–0:28 | Watak melukis dirinya sendiri, hati bertukar warna, tajuk pelangi, menari |
| 0:28–0:54 | Rangkap 1: terima kasih cikgu, senyum, gembira, tenang bersama keluarga |
| 0:54–1:19 | Rangkap 2: sedih, tarik nafas, marah kemudian bertenang, senyum semula |
| 1:19–1:46 | Kuiz "Teka emosi!": gembira, sedih, marah, takut, cemas, malu |
| 1:46–2:12 | Ulangan rangkap 1: kapal terbang kertas, warnakan hati, pentas papan hijau, belon hati |
| 2:12–2:37 | Ulangan rangkap 2: berkongsi payung, bunga bernafas, gunung berapi bertenang, kawan-kawan |
| 2:37–2:46 | Penutup: "Apa warna hati kamu hari ini?" |

Lirik dipaparkan ikut suku kata berselang warna seperti dalam buku teks. Kuiz, label emosi dan ayat penutup ditambah berdasarkan panduan KP2027; ia tiada dalam lirik. Masa suku kata dalam `src/lagu.json` dianggar daripada spektrogram vokal.

## Bina semula
`cd src && ./ambil-fon.sh && ./bina.sh <fail audio lagu>` (perlu Node, Playwright, ffmpeg). Pratonton: `./grid.sh nama 2,13,25`.

Enjin doodle: `src/doodle.js` (garisan bergetar, isian krayon, melukis sendiri); lukisan: `src/rupa.js`; garis masa: `src/main.js`.
