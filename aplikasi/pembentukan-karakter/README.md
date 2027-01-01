# Pembentukan Karakter Tahun 1 (KP 2027): sebelas video animasi

Sebelas video berasingan, satu bagi setiap halaman modul (m/s 29 hingga 32, 44, 45, 58, 59, 74, 75 dan 76). Animasi 2D, 1920×1080, 30 bingkai sesaat, dialog Bahasa Melayu dengan sari kata.

| Fail | Tajuk | Nilai |
|---|---|---|
| `output/1-terima-kasih.mp4` | Terima Kasih | Berterima Kasih dan Bersyukur |
| `output/2-disiplin-masa.mp4` | Disiplin Masa, Tanggungjawab Diri | Hormat |
| `output/3-kata-kata-cerminan-diri.mp4` | Kata-kata Cerminan Diri | Hormat |
| `output/4-diri-bersih-semua-sayang.mp4` | Diri Bersih, Semua Sayang | Kebersihan dan Berdisiplin |
| `output/5-inilah-saya.mp4` | Inilah Saya | Harga Diri |
| `output/6-saya-boleh-saya-mampu.mp4` | Saya Boleh, Saya Mampu | Tabah dan Tekal |
| `output/7-amanah-dan-tanggungjawab.mp4` | Amanah dan Tanggungjawab | Kejujuran dan Integriti |
| `output/8-suara-hati-saya.mp4` | Suara Hati Saya | Ihsan dan Empati |
| `output/9-betulkan-yang-biasa.mp4` | Betulkan Yang Biasa | Taat Setia dan Patriotisme |
| `output/10-kita-kongsi-kita-hormat.mp4` | Kita Kongsi, Kita Hormat | Kerjasama dan Toleransi |
| `output/11-ayuh-jimat-tenaga.mp4` | Ayuh, Jimat Tenaga! | Peka dan Prihatin |

Video 5 hingga 11 ada seruan like, share dan subscribe channel Cikgu SYAZONE. Melodi Negaraku tidak dimainkan dalam video 9; muziknya gubahan asal.

Susunan setiap video: pengenalan, empat situasi, kuiz "Jom fikir!" dengan masa berfikir, ulang kaji tiga kad, cabaran murid.

Empat situasi diambil daripada tema *Modul Bimbingan Guru Program Pembentukan Karakter Sekolah Rendah*. Dialog, penerangan Kiki Kancil, kuiz dan cabaran ditulis khas untuk video ini. Ini bukan terbitan rasmi KPM. Suara dijana komputer.

## Bina semula

```
python alat/suara.py <kerja> [naskhah2]              # suara + masa (naskhah2 = video 5-11)
python alat/adun.py <video> <kerja> bunyi            # muzik, kesan bunyi, adunan
node   alat/rakam.mjs <video> <kerja>                # rakam bingkai (boleh disambung)
python alat/adun.py <video> <kerja> kod <keluar.mp4>
```

`<video>`: `terima_kasih`, `disiplin_masa`, `kata_kata`, `diri_bersih`, `inilah_saya`, `saya_boleh`, `amanah`, `suara_hati`, `betulkan`, `kita_kongsi`, `jimat_tenaga`. Naskhah di `alat/naskhah.py` dan `alat/naskhah2.py`, lukisan di `pentas/`.

Fon: Baloo 2 (SIL OFL). Muzik: gubahan asal, dimainkan dengan FluidR3 GM (MIT).
