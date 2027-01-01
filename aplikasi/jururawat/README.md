# Jururawat perioperatif — video animasi 3D

| Video | Tajuk | Tempoh | Fail |
|---|---|---|---|
| 1 | The Patient as a Unique Individual | 6 min 24 s | `pesakit/pesakit-individu-unik.mp4` |
| 2 | Factors That Influence Wound Healing | 3 min 45 s | `luka/penyembuhan-luka.mp4` |

Full HD 1920×1080, 30 fps. Narator Bahasa Melayu (suara komputer), teks skrin dan sari kata Bahasa Inggeris.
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

## Sumber
- Kandungan: nota pengguna daripada Berry & Kohn (Bab 7 m/s 93–95; penyembuhan luka m/s 586–588).
- Model asas watak: MakeHuman, CC0 (https://static.makehumancommunity.org/about/license.html). Pakaian perubatan, tudung, set, organ dan rajah dibina sendiri.
- Fon Outfit dan Inter (SIL OFL). Muzik asal dimainkan dengan FluidR3 GM (MIT).
- Watak ialah gambaran rekaan, bukan individu sebenar. Rajah dipermudah untuk pembelajaran.
