# Pembentukan Karakter Tahun 1 (KP27): empat video animasi

Empat video berasingan, satu bagi setiap halaman modul (m/s 29 hingga 32). Animasi 2D, 1920×1080, 30 bingkai sesaat, dialog Bahasa Melayu dengan sari kata.

| Fail | Tajuk | Nilai |
|---|---|---|
| `output/1-terima-kasih.mp4` | Terima Kasih | Berterima Kasih dan Bersyukur |
| `output/2-disiplin-masa.mp4` | Disiplin Masa, Tanggungjawab Diri | Hormat |
| `output/3-kata-kata-cerminan-diri.mp4` | Kata-kata Cerminan Diri | Hormat |
| `output/4-diri-bersih-semua-sayang.mp4` | Diri Bersih, Semua Sayang | Kebersihan dan Berdisiplin |

Susunan setiap video: pengenalan, empat situasi, kuiz "Jom fikir!" dengan masa berfikir, ulang kaji tiga kad, cabaran murid.

Empat situasi diambil daripada tema *Modul Bimbingan Guru Program Pembentukan Karakter Sekolah Rendah*. Dialog, penerangan Kiki Kancil, kuiz dan cabaran ditulis khas untuk video ini. Ini bukan terbitan rasmi KPM. Suara dijana komputer.

## Bina semula

```
python alat/suara.py <kerja>                         # suara + masa
python alat/adun.py <video> <kerja> bunyi            # muzik, kesan bunyi, adunan
node   alat/rakam.mjs <video> <kerja>                # rakam bingkai (boleh disambung)
python alat/adun.py <video> <kerja> kod <keluar.mp4>
```

`<video>`: `terima_kasih`, `disiplin_masa`, `kata_kata`, `diri_bersih`. Naskhah di `alat/naskhah.py`, lukisan di `pentas/`.

Fon: Baloo 2 (SIL OFL). Muzik: gubahan asal, dimainkan dengan FluidR3 GM (MIT).
