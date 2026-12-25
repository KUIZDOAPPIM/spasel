# Cahaya Terang (Nada dan Rasa) – video lagu gaya anime

Video karaoke 2D gaya anime Jepun, 16:9 (1920×1080, 30 fps, ±2 min 23 s) untuk **Alam dan Manusia Tahun 1, KP2027**. Audio ialah lagu asal yang dibekalkan pengguna (melodi Burung Kakaktua).

- `cahaya-terang.mp4` – video siap
- `cahaya-terang.srt` – sari kata

| Masa | Babak |
|---|---|
| 0:00–0:11 | Fajar di kampung, watak bercakap, mata terbuka |
| 0:11–0:19 | Tajuk atas awan |
| 0:19–0:35 | Rangkap 1: berlari di padang, pantulan dalam mata, bilik gelap, pasang lampu |
| 0:35–0:51 | Rangkap 2: buku bercahaya, membaca, jangan terlalu dekat, jarak selesa |
| 0:51–1:07 | Korus: panel "terang", kelip-kelip, menari, Kuala Lumpur malam |
| 1:07–1:23 | Sumber cahaya: matahari, lampu, bintang, lampu suluh, lilin, kelip-kelip; pesan keselamatan mata |
| 1:23–1:55 | Ulangan: pantai, hutan, bandar gelap menyala, kelas, membaca bawah pokok |
| 1:55–2:11 | Korus akhir: wira cahaya terbang |
| 2:11–2:23 | Penutup senja |

Lirik dipaparkan ikut suku kata berselang warna seperti dalam buku teks. Babak "Sumber cahaya", label dan pesan mata ditambah; ia tiada dalam lirik. Masa suku kata dalam `src/lagu.json` dibaca daripada spektrogram.

## Bina semula
`cd src && ./ambil-fon.sh && ./bina.sh <fail audio lagu>` (perlu Node, Playwright, ffmpeg). Pratonton: `./grid.sh nama 2,13,25`.

`src/lukis.js` asas lukisan & teduhan cel; `src/watak.js` watak; `src/latar.js` langit, awan, bilik; `src/kesan.js` kesan cahaya & prop; `src/main.js` garis masa.
