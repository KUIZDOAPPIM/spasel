# Cerita Alam – video lagu 3D

Video karaoke 3D 16:9 (1920×1080, 30 fps, ±1 min 34 s) untuk **Alam dan Manusia Tahun 1, KP2027** (keperluan asas manusia, haiwan dan tumbuhan, SP 4.1.3–4.1.5). Audio ialah lagu asal yang dibekalkan pengguna (melodi Nenek Si Bongkok Tiga).

- `cerita-alam.mp4` – video siap
- `cerita-alam.srt` – sari kata

| Masa | Babak |
|---|---|
| 0:00–0:24 | Dua murid membuka buku ajaib; matahari, haiwan dan bunga keluar dari buku |
| 0:24–0:41 | Rangkap 1: haiwan dan manusia perlu makanan, air, udara dan tempat tinggal |
| 0:41–0:55 | Rangkap 2: bunga perlu cahaya, air dan udara |
| 0:55–1:01 | Terbang atas buku ajaib |
| 1:01–1:14 | Ulangan rangkap 1, termasuk babak malam di rumah, sarang dan lubang |
| 1:14–1:28 | Ulangan rangkap 2: bunga tumbuh, menyiram, menari |
| 1:28–1:34 | Penutup "Sayangi alam kita!" dan rumusan keperluan asas |

Label (Haiwan, Manusia, Rumah, Sarang, Lubang dan lain-lain) serta kad rumusan ditambah berdasarkan panduan KP2027; ia tiada dalam lirik. Masa lirik dalam `src/lagu.json` dianggar daripada spektrogram vokal.

## Bina semula
`cd src && npm i && ./ambil-fon.sh && ./bina.sh <fail audio lagu>` (perlu Node, Playwright, ffmpeg). Pratonton: `./grid.sh nama 2,13,25`.
