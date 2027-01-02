# Pelan Bangunan Sekolah dalam 3D: SK (FELDA) Sungai Panching Selatan

Video 16:9 (1920x1080, 30 fps, kira-kira 3 minit 24 saat). Pelan 2D naik menjadi blok sekolah 3D, kemudian kamera melawat setiap ruang yang berlabel dalam pelan sambil seorang narator menerangkannya.

- `pelan-sekolah-3d.mp4`: video siap dengan narator, muzik dan kesan bunyi
- `pelan-sekolah-3d.srt`: sari kata
- `skrip_elevenlabs.txt`: skrip bersih untuk ditampal ke ElevenLabs (singkatan dieja mengikut sebutan, contohnya "es pi bi ti")
- `elevenlabs.srt`: skrip yang sama dengan masa setiap ayat

## Daripada pelan dan yang ditambah

Kedudukan, saiz, warna dan nama setiap ruang diukur terus daripada pelan. Yang berikut ialah **tambahan atau tafsiran**, bukan daripada pelan:

- Blok utama dibina dua aras, kerana pelan menunjukkan dua deret bilik dan satu Tangga. Blok lain satu aras.
- Pramutiara dan Pranilam diterangkan sebagai kelas prasekolah, berdasarkan nama.
- Fungsi setiap bilik ialah penerangan umum. TS25 hanya disebut sebagai ruang kecil kerana pelan tidak menerangkannya.
- Perabot, bumbung, warna dinding, kereta dan halaman ialah ilustrasi.
- Petak tanpa label di sebelah Pejabat dijadikan ruang tangga dalaman tanpa nama, dan petak kecil di atas Pejabat dijadikan anjung. Kedua-duanya tidak disebut.

## Bina semula

```bash
cd src && npm install three@0.188.0 && pip install edge-tts numpy soundfile
python suara.py kerja && cp kerja/masa.json . && python skrip.py       # narator, masa, skrip
python bunyi.py kerja/narator.wav masa.json kerja/campur.wav           # muzik + kesan bunyi
node rakam.mjs gambar 5,60,150 pratonton                               # semak bingkai
node rakam.mjs klip 0 6130 kerja/video.mp4                             # render (boleh dipecah ikut bingkai)
```

Ayat ada dalam `naskhah.py`, ukuran bilik dalam `pelan.js`, bangunan dalam `maket.js`, kamera dan label dalam `main.js`.
