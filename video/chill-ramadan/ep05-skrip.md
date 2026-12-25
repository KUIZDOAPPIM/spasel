# Chill Ramadan · Episod 05: Satu Ramadan Lagi

Video menegak 1080×1920, 30 fps, 96 saat. Ucapan asal daripada TikTok @nisaafadhilatun digunakan penuh tanpa potong (86 saat) dan dianimasikan dalam 3D.

| Fail | Kegunaan |
|---|---|
| `ep05-satu-ramadan-lagi.mp4` | Versi utama, dengan lofi |
| `ep05-satu-ramadan-lagi-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep05-suara.srt` | Sari kata berasingan |
| `ep05-src/` | Kod sumber |

## Jalan cerita

Dua lelaki dalam hadis digambarkan sebagai dua tanglung: emas untuk abang, firus untuk adik. Nabi s.a.w., Talhah r.a., dua lelaki itu dan malaikat tidak digambarkan. Yang ada hanyalah masjid, cahaya dan tanglung. Pintu di awan ialah simbol, bukan gambaran sebenar syurga.

| Masa | Isi | Gambar |
|---|---|---|
| 0:00 | (pembuka) | Pintu cahaya di atas awan |
| 0:03 | Hadis yang mengubah cara kita tengok Ramadan | Pencerita dan anak-anak di rumah |
| 0:09 | Kisah Talhah bin Ubaidillah dan mimpinya | Masjid berkubah hijau, kamera naik ke bulan |
| 0:14 | Dua beradik masuk Islam | Dua tanglung di tangga awan |
| 0:18 | Abang berjihad dan mati syahid | Tanglung emas menyala lalu naik ke langit |
| 0:23 | Adik meninggal setahun kemudian | Dua belas bulan berlalu, termasuk Ramadan |
| 0:27 | Adik dipanggil masuk syurga dahulu, kemudian abang | Pintu terbuka, tanglung masuk satu demi satu |
| 0:35 | "Giliran kamu belum lagi" | Cahaya turun, pintu tertutup |
| 0:41 | Talhah terbangun dan bertemu Rasulullah | Fajar di atas masjid |
| 0:49 | Adik sempat bertemu Ramadan, sujud dan solat | Gerbang Ramadan, tanglung di atas sejadah |
| 0:59 | Beza amalan ibarat langit dan bumi | Kamera naik dari satu tanglung ke satu lagi |
| 1:03 | Satu bulan untuk buat perubahan | Kampung menyala sebuah demi sebuah |
| 1:08 | Berpuasa dengan iman dan penghisaban | Berbuka sekeluarga, berdoa di surau |
| 1:13 | Diampunkan dosa yang terdahulu | Guni dosa bertukar menjadi rama-rama |
| 1:17 | Allah hadiahkan bulan ini | Kotak hadiah berisi bulan sabit |
| 1:21 | Jangan lepaskan walaupun sesaat | Jam pasir |
| 1:24 | Beribadah, bertaubat, memohon ampun | Mengaji dan berdoa |
| 1:30 | (penutup) | "Satu Ramadan lagi, beza langit dan bumi" dan kredit |

## Rujukan dan perkara untuk disemak

- Kisah mimpi Talhah: [Sunan Ibnu Majah 3925](https://sunnah.com/ibnmajah:3925). Dinilai sahih dalam terbitan Darussalam dan oleh al-Albani, tetapi ada pengkaji yang mempertikaikan sanadnya kerana Abu Salamah dikatakan tidak mendengar terus daripada Talhah.
- Puasa dan keampunan dosa: [Sahih al-Bukhari 38](https://sunnah.com/bukhari:38).
- Ucapan berbeza sedikit daripada teks Ibnu Majah:
  - Hadis menyebut "dua lelaki dari Bali" (nama kabilah), bukan adik-beradik.
  - Hadis menyebut "seseorang keluar" dari pintu syurga, tidak jelas disebut malaikat.
  - Perkataan "penghisaban" dalam ucapan merujuk kepada *ihtisab*, iaitu mengharap ganjaran Allah.
- Ditambah pada ucapan asal: tajuk, simbol tanglung, dan ayat penutup "Satu Ramadan lagi, beza langit dan bumi".

Sila semak dengan ustaz, dan minta izin pemilik suara sebelum disiarkan.

## Bina semula

```bash
cd ep05-src
npm install && ./ambil-fon.sh                    # perlu fonttools
python sunting.py video-asal.mp4 folder-model    # suara; perlu numpy, scipy, tensorflow-cpu
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Muzik latar rakaman asal diturunkan dengan model Spleeter 2stems (Deezer, lesen MIT); cara mendapatkan model ada di atas `sunting.py`. Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
