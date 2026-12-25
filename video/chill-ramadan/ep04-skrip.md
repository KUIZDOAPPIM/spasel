# Chill Ramadan · Episod 04: Tanda Diampunkan

Video menegak 1080×1920, 30 fps, 59 saat. Ucapan asal daripada TikTok @hanafi9918 digunakan penuh tanpa potong (44 saat), dianimasikan dalam 3D, kemudian ditutup dengan doa memohon keampunan.

| Fail | Kegunaan |
|---|---|
| `ep04-tanda-diampunkan.mp4` | Versi utama, dengan lofi |
| `ep04-tanda-diampunkan-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep04-suara.srt` | Sari kata berasingan |
| `ep04-src/` | Kod sumber |

## Jalan cerita

Dosa digambarkan sebagai guni berat yang diheret seorang pemuda. Dia masuk melalui gerbang Ramadan, keluar melalui gerbang Syawal, dan meninggalkan guni itu.

| Masa | Suara | Gambar |
|---|---|---|
| 0:00 | (pembuka) | Gerbang Ramadan pada waktu malam |
| 0:03 | Tuan-tuan nak tahu macam mana Allah ampun kita ataupun tidak? | Penceramah dan jemaah di surau |
| 0:07 | "Ustaz, macam mana nak tahu Allah mengampuni saya?" | Pemuda angkat tangan, guni DOSA di sebelah |
| 0:11 | Di antara tanda, kata ulama | Kitab terbuka |
| 0:14 | di antara tanda Allah mengampuni kamu dalam Ramadan | Pemuda berdoa di bawah hujan cahaya |
| 0:19 | apabila kamu keluar daripada Ramadan kelak | Melangkah melalui gerbang Syawal ke arah fajar |
| 0:23 | kamu meninggalkan dosa yang selalu kamu lakukan sebelum Ramadan | Tali dilepaskan; batu MENGUMPAT, TIPU dan MARAH terkeluar |
| 0:29 | Kamu mampu untuk tinggalkan kejahatan dan dosa yang kamu lazimi | Berjalan ringan, guni tertinggal di belakang |
| 0:33 | sebelum Ramadan, | Mengheret guni di tanah gersang |
| 0:35 | lepas Ramadan, | Berjalan bebas di antara bunga |
| 0:36 | dalam Ramadan dan selepas Ramadan | Melintasi gerbang dari malam ke pagi |
| 0:38 | kamu tidak buat lagi dosa itu | Guni memujuk, pemuda menolak |
| 0:40 | itu tanda Allah sudah mengampuni kamu | Guni bertukar menjadi rama-rama emas |
| 0:43 | Tuan-tuan muhasabah, saya, dan kita semua | Semua menadah tangan |
| 0:47 | (doa, teks sahaja) | Keluarga berdoa menghadap surau |
| 0:53 | (penutup) | "Ramadan pergi, taubat kekal" dan kredit |

## Rujukan dan perkara untuk disemak

- Doa penutup: Jami' at-Tirmizi 3513 (Aisyah r.a.). At-Tirmizi menilainya hasan sahih; ada pengkaji yang mempertikaikan sanadnya. Hadis ini tentang doa pada Lailatulqadar.
- "Kata ulama": penceramah tidak menyebut nama ulama atau kitab, dan kami belum menemui sumber tepat bagi ayat ini. Ia disampaikan sebagai tanda, bukan kepastian.
- Ditambah pada ceramah asal: doa penutup, watak guni, contoh dosa pada batu, dan ayat "Ramadan pergi, taubat kekal".

Sila semak dengan ustaz, dan minta izin pemilik suara sebelum disiarkan.

## Bina semula

```bash
cd ep04-src
npm install && ./ambil-fon.sh          # perlu fonttools
python sunting.py video-asal.mp4       # suara; perlu numpy, scipy, pyrnnoise
./bina.sh                              # gambar, 3 proses serentak
./audio.sh                             # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
