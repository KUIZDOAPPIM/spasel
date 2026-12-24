# Katakan "TIDAK!" (Nada dan Rasa) – video lagu 3D

Video karaoke 3D 16:9 (1920×1080, 30 fps, ±1 min 24 s) untuk **Alam dan Manusia Tahun 1, KP2027** (Tema Kekal Selamat, SP 3.1.6–3.1.8). Audio ialah lagu asal yang dibekalkan pengguna (melodi Katak Si Katak Lompat).

- `katakan-tidak.mp4` – video siap
- `katakan-tidak.srt` – sari kata

| Masa | Babak |
|---|---|
| 0:00–0:15 | Pengenalan, tajuk, geng katak |
| 0:15–0:29 | Rangkap 1: katakan tidak dengan tegas, kawan-kawan jaga diri |
| 0:30–0:45 | Rangkap 2: jika disentuh dan tidak suka, jerit, "Saya tidak suka!" |
| 0:45–1:15 | Ulangan sebagai wira cilik |
| 1:15–1:24 | Tiga langkah (Kata TIDAK, Lari, Lapor) dan penutup |

Situasi sentuhan hanya ditunjukkan dengan ikon tangan yang dihalang sebelum sampai kepada murid. Tiga langkah di penutup ditambah berdasarkan panduan KP2027 dalam repo; ia tiada dalam lirik. Masa lirik dalam `src/lagu.json` dianggar daripada spektrogram vokal.

## Bina semula
`cd src && npm i && ./ambil-fon.sh && ./bina.sh <fail audio lagu>` (perlu Node, Playwright, ffmpeg). Pratonton: `./grid.sh nama 2,13,25`.
