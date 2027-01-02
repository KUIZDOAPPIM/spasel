# Jururawat perioperatif — video animasi

| Video | Tajuk | Tempoh | Fail |
|---|---|---|---|
| 1 | The Patient as a Unique Individual | 6 min 24 s | `pesakit/pesakit-individu-unik.mp4` |
| 2 | Factors That Influence Wound Healing | 3 min 45 s | `luka/penyembuhan-luka.mp4` |
| 3 | Siapa Menilai Produk Baharu? (8 peranan ahli jawatankuasa) | 6 min 6 s | `panel/siapa-menilai-produk-baharu.mp4` |
| 4 | Empat Jabatan, Satu Pesakit (roles of patient care departments) | 5 min 47 s | `jabatan/empat-jabatan-satu-pesakit.mp4` |

Full HD 1920×1080, 30 fps. Video 1 dan 2: animasi 3D. Video 3: animasi 2D gaya buku nota, teks dan sari kata Bahasa Melayu (`panel/sarikata_ms.srt`). Video 4: potongan kertas (*paper cut*), papan nota Bahasa Inggeris dan sari kata Bahasa Melayu.

Skrip untuk suara (ElevenLabs): `panel/skrip_elevenlabs.txt`, `jabatan/skrip_elevenlabs.txt`.

Video 1 dan 2: narator Bahasa Melayu (suara komputer), teks skrin dan sari kata Bahasa Inggeris.
Sari kata berasingan: `<video>/sarikata_en.srt`.

## Struktur
- `tiga/` enjin three.js: watak (`orang.js`), set hospital (`hospital.js`), pelukis dan teks (`dunia.js`), gaya badan (`gaya.js`).
- `pesakit/`, `luka/` syot (`adegan.js`), rajah 3D (`rajah.js`) dan garis masa (`masa.json`).
- `alat/` naskhah, suara, garis masa, watak, organ, rakaman dan adunan.

## Bina semula
1. Muat turun data MakeHuman (tidak disimpan dalam repo), kemudian `python -I alat/orang.py <makehuman/data> <ORANG> aina,farid,kumar,meiling,hassan,priya,jason,salmah` dan `python -I alat/organ.py <makehuman/data> <ORANG>`.
2. `python alat/suara.py <v> <kerja>` → `python alat/masa.py <v> <kerja>`.
3. `ORANG=<ORANG> node alat/rakam.mjs <v> klip <folder>` (boleh disambung jika terhenti).
4. `python alat/adun.py <v> <kerja> muzik`, `… adun`, `… kod <folder> <keluaran.mp4>`.

### Video 3 (`panel/`)
Watak dan alat suara/rakaman dikongsi dengan `../pembentukan-karakter`. Dari folder `aplikasi`:
1. `python pembentukan-karakter/alat/suara.py <kerja> jururawat/panel/alat/naskhah.py`
2. `python jururawat/panel/alat/adun.py <kerja> bunyi`
3. `PENTAS=jururawat/panel/pentas/pentas.html node pembentukan-karakter/alat/rakam.mjs panel <kerja>`
4. `python jururawat/panel/alat/adun.py <kerja> kod <keluaran.mp4>`

### Video 4 (`jabatan/`)
Enjin kertas dikongsi dengan `../alam-dan-manusia/pentas-kertas`. Dari folder `aplikasi`:
1. `python pembentukan-karakter/alat/suara.py <kerja> jururawat/jabatan/alat/naskhah.py`
2. `python jururawat/jabatan/alat/adun.py <kerja> bunyi`
3. `PENTAS=jururawat/jabatan/pentas/pentas.html node pembentukan-karakter/alat/rakam.mjs jabatan <kerja>`
4. `python jururawat/jabatan/alat/adun.py <kerja> kod <keluaran.mp4>`

## Sumber
- Kandungan: nota pengguna daripada Berry & Kohn (Bab 7 m/s 93–95; penyembuhan luka m/s 586–588; Bab 6 m/s 96–97). Dalam video 3, kata kunci, ayat ingatan, formula 3M, kuiz dan contoh bergambar ditambah untuk ulang kaji. Video 4: nota pengguna tentang peranan empat jabatan; kata kunci, ayat ingatan, kuiz dan contoh bergambar ditambah.
- Model asas watak: MakeHuman, CC0 (https://static.makehumancommunity.org/about/license.html). Pakaian perubatan, tudung, set, organ dan rajah dibina sendiri.
- Fon Outfit, Inter, Fraunces dan Caveat (SIL OFL). Muzik asal dimainkan dengan FluidR3 GM (MIT).
- Watak ialah gambaran rekaan, bukan individu sebenar. Rajah dipermudah untuk pembelajaran.
