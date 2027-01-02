# Alam dan Manusia Tahun 1 (KP 2027): tujuh video animasi bersama Deta

Tujuh video berasingan, satu bagi setiap gambar halaman buku teks yang diberi. Video 1 hingga 6 kartun 2D; video 7 gaya potongan kertas (*paper cut*). 1920×1080, 30 bingkai sesaat, Bahasa Melayu dengan sari kata. Naratornya robot bernama Deta.

| Fail | Tajuk | Halaman |
|---|---|---|
| `output/1-tubuhku.mp4` | Tubuhku | 2 |
| `output/2-deriaku.mp4` | Deriaku | 5 |
| `output/3-bijak-ria.mp4` | Bijak Ria | 6 dan 7 |
| `output/4-saya-membesar.mp4` | Saya Membesar | 8 dan 9 |
| `output/5-kita-berbeza.mp4` | Kita Berbeza | 10 dan 11 |
| `output/6-keluargaku-sayang.mp4` | Keluargaku Sayang | 12 dan 13 |
| `output/7-sayang-keluarga.mp4` | Sayang Keluarga (potongan kertas) | 14 dan 15 |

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

### Video 7 (potongan kertas)

Enjin kertas, boneka dan babak di `pentas-kertas/`; semuanya dilukis dengan kod. Dari folder `../pembentukan-karakter`:

```
python alat/suara.py <kerja> ../alam-dan-manusia/alat/naskhah_kertas.py
python ../alam-dan-manusia/alat/adun_kertas.py <kerja> bunyi
PENTAS=../alam-dan-manusia/pentas-kertas/pentas.html node alat/rakam.mjs sayang <kerja>
python ../alam-dan-manusia/alat/adun_kertas.py <kerja> kod <keluar.mp4>
```
