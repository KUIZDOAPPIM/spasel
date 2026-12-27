# Chill Ramadan · Episod 12: Pintu Ar-Rayyan

Video menegak 1080×1920, 30 fps, 142 saat. Ucapan asal daripada TikTok @abukhaleef2 (penceramah: Tuan Guru Dato Maulana Wan Helmi, tajuk pada klip "Kelebihan Puasa") digunakan penuh tanpa potong, 130.7 saat, dan dianimasikan dalam 3D. Bunyi penutup TikTok selepas ucapan tidak digunakan.

| Fail | Kegunaan |
|---|---|
| `ep12-pintu-ar-rayyan.mp4` | Versi utama, dengan lofi |
| `ep12-pintu-ar-rayyan-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep12-suara.srt` | Sari kata berasingan |
| `ep12-src/` | Kod sumber |

## Jalan cerita

Riak digambarkan sebagai belon "AKU" yang mengembang setiap kali amalan dilihat orang. Puasa pula cahaya kecil di dada yang tidak dinampak sesiapa. Cahaya itulah yang membawa mereka ke pintu Ar-Rayyan.

| Masa | Suara | Gambar |
|---|---|---|
| 0:00 | (pembuka) | Budak bersongkok di hadapan pintu besar di atas air |
| 0:03 | Dalam puasa ada tiga perkara | Tiga lentera bernombor |
| 0:07 | Ulama kata puasa ni ibadatun sirriah, ibadah rahsia | Penceramah; cahaya disorok di dada |
| 0:12 | Allah selamatkan daripada riak, daripada syirik | Kubah cahaya menahan asap gelap |
| 0:18 | Ibadat lain semua boleh riak | Belon "AKU" di belakang bacaan Quran dan bayan |
| 0:23 | Ini zaman TikTok ni | View naik, belon mengembang; view jatuh, belon kempis |
| 0:31 | Riak boleh datang. Haji, umrah pun boleh riak | Terapung dibawa belon; berswafoto dekat Kaabah |
| 0:36 | Hanya puasa saja tak boleh riak | Belon kempis sendiri, tinggal cahaya di dada |
| 0:38 | Berlapar ni boleh tunjuk kat orang? | "Kruuuk…", lawan lapar, piala JUARA LAPAR tanpa pemenang |
| 0:48 | Kalau tuan-tuan puasa 12 jam | Neraca dengan dua mangkuk kosong, sama berat |
| 0:54 | Allah sangat mencintai puasa | Cahaya turun; empat orang berjalan dengan cahaya di dada |
| 1:01 | Nanti di syurga ada pintu jihad, solat, puasa | Pintu berlabel di atas awan |
| 1:10 | Dipanggil Babur Rayyan | Papan "Pintu Puasa" bertukar menjadi الريّان |
| 1:15 | Rayyan ni hilang dahaga maknanya | Segelas air sejuk; pintu terbuka |
| 1:23 | Menu makanan yang begitu banyak | Hidangan terapung |
| 1:32 | Kulu wasyrabu hani'an | Ayat pada skrin, kelopak cahaya |
| 1:43 | Tinggalkan sarapan, makan tengah hari, makan malam | Tudung saji ditutup tiga kali |
| 1:53 | Malam berjaga, siang berlapar kerana Allah | Solat malam; berjalan pada waktu siang |
| 2:01 | Hari ni Aku izinkan kamu makan sepuas-puasnya | Sekeluarga menikmati hidangan |
| 2:04 | Ulama kata, tak ada siapa boleh makan di Padang Mahsyar | Dataran kosong dengan satu mangkuk kosong |
| 2:09 | Melainkan orang yang banyak berpuasa | Sarapan di atas dataran |
| 2:14 | (penutup) | "Lapar kita, tak ada siapa nampak. Allah nampak." dan kredit |

## Rujukan dan perkara untuk disemak

- Pintu Ar-Rayyan untuk orang berpuasa: [Bukhari 1896](https://sunnah.com/bukhari:1896). Pintu-pintu syurga mengikut amalan: [Bukhari 1897](https://sunnah.com/bukhari:1897).
- "Kulu wasyrabu hani'an bima aslaftum fil ayyamil khaliyah": [al-Haqqah 69:24](https://quran.com/69/24). Ayat ini umum, tentang amalan pada hari-hari yang telah lalu. Kaitan dengan lapar puasa ialah huraian penceramah.
- **Makan di Padang Mahsyar:** penceramah menyebutnya sebagai kata ulama. Carian menunjukkan ada riwayat begini yang dikaitkan dengan Abu asy-Syaikh dan ad-Dailami melalui himpunan as-Suyuti, tetapi halaman sumbernya tidak dapat dibuka semasa menyemak, jadi teks dan darjatnya belum disahkan. Kapsyen mengekalkan "ulama kata" dan tiada rujukan hadis diletak pada syot itu. Bahagian ini paling perlu disemak dengan ustaz.
- "Puasa tak boleh riak": orang masih boleh bercerita tentang puasanya. Maksud ucapan ialah lapar itu sendiri tidak dapat dilihat.
- Klip menyebut "tiga perkara", tetapi hanya perkara pertama dihuraikan sebelum klip tamat.
- "Hari ni Aku izinkan…" dan "lapar kerana Aku" ialah olahan penceramah, bukan terjemahan ayat.
- Pintu, awan, air, hidangan dan dataran ialah gambaran simbolik sahaja. Watak penceramah ialah ilustrasi umum, bukan potret.
- Ditambah pada ucapan asal: tajuk, belon "AKU", bunyi perut, piala dan ayat penutup.

Minta izin penceramah dan pemilik klip sebelum disiarkan.

## Bina semula

```bash
cd ep12-src
npm install && ./ambil-fon.sh                    # perlu fonttools
python sunting.py video-asal.mp4 model-spleeter  # asingkan suara daripada muzik
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
