# Gah Malaysiaku! – video muzik 3D

Nada dan Rasa, Alam dan Manusia Tahun 1. 1920×1080, 30 fps, 2 min 22 s. Lirik karaoke menyala ikut suku kata.

- `gah-malaysiaku.mp4` – video siap
- `gah-malaysiaku-perlahan.mp4` / `.srt` – versi perlahan (85 rentak seminit, 2 min 54 s)
- `gah-malaysiaku.srt` – sari kata (lirik sahaja; suara bercakap pada 0–7 s tidak disalin)

## Jalan cerita (versi asal)

Dua orang murid menaiki wau bulan gergasi mengelilingi Malaysia.

| Masa | Babak |
|---|---|
| 0:00–0:09 | Jalur Gemilang waktu fajar; murid di atas bukit; wau berlepas |
| 0:09–0:14 | Tajuk 3D di atas awan |
| 0:14–0:27 | Peta 3D Malaysia, enam mercu tanda muncul |
| 0:27–0:46 | Menara Kuala Lumpur, Gunung Mulu, Masjid Kristal, A Famosa |
| 0:46–1:05 | Jambatan Pulau Pinang, KLCC, "bangga anak Malaysia", "sayang negara kita" |
| 1:05–1:25 | Kuiz "Teka mercu tanda ini!": bayang dahulu, kemudian jawapan |
| 1:25–2:02 | Ulangan lagu dengan sudut dan waktu lain (malam, gua, senja) |
| 2:02–2:22 | Bunga api di KLCC dan penutup |

## Versi perlahan

Bukan video asal yang diperlahankan: babak disusun semula untuk rentak yang lebih tenang.

- Dua orang murid menaiki belon udara panas; penutup ialah pesta belon waktu subuh.
- Lirik dipecah suku kata ("Me·na·ra ting·gi") dan sebuah bintang melantun tepat pada suku kata yang dinyanyikan.
- Kuiz pada 1:21–1:47: "Di mana …?" dengan dua pilihan negeri, kemudian jawapan bertanda betul.
- Syot bertukar secara larut, bukan potong.

## Nota

Model mercu tanda ialah ilustrasi yang dipermudah. Peta, kuiz, wau, belon, watak, jet dan bunga api ialah tambahan pada lirik.

## Bina semula

```bash
cd src
npm install && ./ambil-fon.sh
./bina.sh lagu.m4a asal                # audio lagu tidak disimpan dalam repo ini
./bina.sh lagu-perlahan.m4a perlahan
```

Pratonton: `./grid.sh nama 1.5,28,40` (bilangan masa mesti gandaan 3; tambah `HAL=perlahan.html` di hadapan untuk versi perlahan). Langit sudah dibakar dalam `src/langit/`; bakar semula dengan `HAL=langit.html node rakam.mjs langit fajar,pagi,petang,kabut,senja,malam`.

Sempadan negeri (`peta.json`) dipermudah daripada Natural Earth (domain awam) melalui pakej npm `datamaps` dan `world-atlas`; Putrajaya digabungkan dengan Selangor. Fon Baloo 2: lesen OFL.
