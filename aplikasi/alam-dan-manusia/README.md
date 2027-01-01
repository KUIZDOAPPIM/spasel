# Alam dan Manusia Tahun 1 (KP 2027): enam video animasi bersama Deta

Enam video berasingan, satu bagi setiap gambar halaman buku teks yang diberi. Kartun 2D, 1920×1080, 30 bingkai sesaat, Bahasa Melayu dengan sari kata. Naratornya robot bernama Deta.

| Fail | Tajuk | Halaman |
|---|---|---|
| `output/1-tubuhku.mp4` | Tubuhku | 2 |
| `output/2-deriaku.mp4` | Deriaku | 5 |
| `output/3-bijak-ria.mp4` | Bijak Ria | 6 dan 7 |
| `output/4-saya-membesar.mp4` | Saya Membesar | 8 dan 9 |
| `output/5-kita-berbeza.mp4` | Kita Berbeza | 10 dan 11 |
| `output/6-keluargaku-sayang.mp4` | Keluargaku Sayang | 12 dan 13 |

Susunan: pengenalan Deta, empat bahagian, kuiz "Jom fikir!", ulang kaji, cabaran murid. Isi mengikut halaman buku teks; semua lukisan dibuat semula, dan dialog tambahan, kuiz serta cabaran ditulis khas. Ini bukan terbitan rasmi KPM. Suara dijana komputer.

## Bina semula

Enjin dikongsi dengan `../pembentukan-karakter`. Jalankan dari folder itu:

```
python alat/suara.py <kerja> ../alam-dan-manusia/alat/naskhah.py
python alat/adun.py <video> <kerja> bunyi
PENTAS=../alam-dan-manusia/pentas/pentas.html node alat/rakam.mjs <video> <kerja>
python alat/adun.py <video> <kerja> kod <keluar.mp4>
```

`<video>`: `tubuhku`, `deriaku`, `bijak_ria`, `saya_membesar`, `kita_berbeza`, `keluargaku`. Lukisan dan babak di `pentas/adm.js`.
