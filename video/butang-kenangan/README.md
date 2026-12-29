# Misi Butang Kenangan

Video animasi 3D pendidikan untuk **Bahasa Melayu Tahun 3 KSSR** (Unit 1: Keluarga Cergas, kemahiran Menulis), saluran **Cikgu Syazone**. Murid belajar menulis huruf berangkai a–z dan A–Z melalui misi mengumpul butang huruf di Kota A Famosa, Melaka.

| | |
|---|---|
| Hasil | `output/butang_kenangan.mp4` (1920×1080, 16:9, 30 fps, 6 min 48 s) |
| Sari kata | `output/sari_kata_bahasa_melayu.srt` (sudah dipaparkan dalam video; fail ini untuk YouTube) |
| Gambar kecil | `output/thumbnail.jpg` |
| Teknologi | Remotion 4 + React 19 (susunan video), SVG (tulisan dan anak panah), three.js (watak, set, tangan) |

## Pemasangan

Perlukan Node.js 20 ke atas, Python 3 dan `curl`.

```bash
npm install
npm run sedia     # muat turun fon Baloo 2 (OFL) dan pahat model 3D ke public/model
```

## Buka dan render

```bash
npm run studio    # pratonton interaktif dalam pelayar
npm run render    # render terus -> output/butang_kenangan.mp4
```

Pada komputer tanpa kad grafik, guna cara bersegmen. Ia boleh disambung semula jika terputus:

```bash
node alat/render.mjs     # 28 segmen 15 s, 3 serentak (ubah dengan P=2)
alat/cantum.sh           # cantum segmen + audio
```

Pembolehubah persekitaran: `CHROME=/laluan/ke/chromium` jika Remotion tidak dapat memuat turun pelayarnya; `GL=swangle` (tanpa GPU) atau `GL=angle` (dengan GPU).

Semak satu bingkai: `node alat/gambar.mjs ButangKenangan 90.8,235` → `pratonton/`.

## Struktur

```
src/Root.jsx, Video.jsx     pendaftaran komposisi; setiap babak ialah <Sequence>
src/jadual.json             garis masa, kata dan gerak bibir (dijana daripada suara)
src/huruf.json, huruf.js    laluan strok 52 huruf, kedudukan mata pensel, anak panah bernombor
src/scenes/                 BabakCerita (1–2), BabakKenal (3), BabakMisi (4–5), BabakDemo (6), BabakMain (7), BabakCuba (8), BabakTutup (9)
src/components/             Huruf (SVG), Dunia (jambatan React <-> three.js), Syot (kamera), Ui (sari kata, belon dialog, lencana)
src/tiga/                   enjin 3D: watak, pakaian, gerak, Kota A Famosa, gerai, kelas, buku, tangan
audio-src/                  suara, jadual, muzik, kesan bunyi, campuran, sari kata
alat/                       pahat model, data huruf, pratonton, render
```

## Tentang huruf berangkai

Bentuk huruf bukan fon condong. Setiap huruf ialah laluan strok yang dijejak daripada halaman buku teks, dengan nombor dan arah anak panah mengikut buku. Data asal ada dalam `alat/huruf.txt` (100 unit = satu ruang garisan: 0 merah atas, 100 dan 200 biru, 300 merah bawah). Untuk menyemak semua 52 huruf serentak, render `Semakan`:

```bash
npx remotion still Semakan pratonton/kecil.png --props='{"set":"kecil"}'
npx remotion still Semakan pratonton/besar.png --props='{"set":"besar"}'
```

## Tukar suara atau skrip

Dialog berada dalam `audio-src/1_suara.py`. Perlukan `pip install edge-tts numpy scipy soundfile mido`, `ffmpeg`, `fluidsynth` dan SoundFont FluidR3 GM.

```bash
python audio-src/1_suara.py kerja
python audio-src/2_jadual.py kerja      # susun semula seluruh garis masa secara automatik
python audio-src/3_muzik.py kerja /usr/share/sounds/sf2/FluidR3_GM.sf2
python audio-src/4_kesan.py kerja
bash audio-src/5_campur.sh kerja
node audio-src/6_sarikata.mjs
```

## Kredit dan lesen

- Remotion: percuma untuk individu dan syarikat kecil; syarikat lebih besar perlukan lesen (https://remotion.dev/license).
- three.js (MIT), fon Baloo 2 (OFL), FluidR3 GM (MIT). Suara dijana dengan Microsoft Edge TTS (ms-MY).
- Muzik, kesan bunyi, model 3D dan animasi dibuat khas untuk projek ini. Dialog dan bentuk huruf merujuk buku teks Bahasa Melayu Tahun 3 KSSR.
