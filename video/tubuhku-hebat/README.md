# Tubuhku Hebat – video 3D

Video lagu kanak-kanak tentang anggota tubuh (unit *Diri Saya*), dibina semula sepenuhnya dalam 3D.

- `tubuhku-hebat.mp4` – 1920×1080, 30 fps, 77.4 saat
- `tubuhku-hebat.srt` – sari kata lirik
- `src/` – kod sumber (three.js, setiap bingkai dikira daripada masa)

## Jalan cerita

| Masa | Babak |
|---|---|
| 0:00 | Matahari terbit, burung dan rama-rama di Taman Tubuhku |
| 0:06 | Kamera turun, empat murid melompat masuk, tajuk 3D |
| 0:14 | Pemanas badan: angkat tangan, goyang badan, lompat |
| 0:25 | Rangkap 1: sentuh anggota tubuh, organ gergasi muncul ikut perkataan |
| 0:40 | Tubuhku sihat: gelung, tali lompat, berlari, bola |
| 0:46 | Rangkap 2: kegunaan setiap anggota (mendengar, melihat, menghidu, makan dan bercakap, merasa, memegang, menggalas, bergerak) |
| 1:01 | Wira terbang di atas awan |
| 1:06 | Ulang kaji: lapan label pada satu badan |
| 1:12 | Senja, lambaian penutup |

Lirik karaoke bertukar warna ikut suku kata. Teks "Jom ikut gerakan!", label kegunaan, "Jom sebut semula!" dan "Syukur, tubuhku sihat dan hebat!" ialah tambahan video ini, bukan lirik lagu.

## Bina semula

```bash
cd src
npm ci && ./ambil-fon.sh
./bina.sh /laluan/ke/lagu.m4a
```

Perlukan Node, Playwright (Chromium) dan ffmpeg. Audio lagu datang daripada rakaman pengguna dan tidak disimpan berasingan di sini; hak lagu kekal pada pemiliknya. Fon Baloo 2 (lesen OFL) dimuat turun oleh `ambil-fon.sh`.
