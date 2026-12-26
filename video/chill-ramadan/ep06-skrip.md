# Chill Ramadan · Episod 06: Pulang

Video menegak 1080×1920, 30 fps, 60 saat. Ucapan asal daripada TikTok @mhafizulfaiz digunakan penuh tanpa potong (49 saat) dan dianimasikan dalam 3D.

| Fail | Kegunaan |
|---|---|
| `ep06-pulang.mp4` | Versi utama, dengan lofi (senyap semasa ayat al-Quran dibaca) |
| `ep06-pulang-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep06-suara.srt` | Sari kata berasingan |
| `ep06-src/` | Kod sumber |

## Jalan cerita

Seorang pemuda membesar di rumah kampung, keluar ke bandar, tersilap langkah, lalu pulang. Pintu rumahnya masih terbuka. Begitulah taubat.

| Masa | Suara | Gambar |
|---|---|---|
| 0:00 | (pembuka) | Rumah kampung dengan pintu terbuka |
| 0:03 | Satu ayat daripada surah al-Baqarah | Penceramah dan anak-anak di surau |
| 0:05 | Kita selalu baca surah al-Baqarah ni... | Anak-anak mengaji |
| 0:09 | Ayat 222 | Mushaf bercahaya |
| 0:11 | (ayat al-Quran) | Teks ayat di langit malam |
| 0:13 | Sesungguhnya Allah sangat menyukai orang-orang yang bertaubat | Berdoa di bawah cahaya |
| 0:16 | Mungkin kadang taubat ini menarik | Penceramah |
| 0:17 | Perkataan "taba", dan maksudnya adalah pulang | Papan tanda تَابَ dan "Pulang" menyala |
| 0:20 | Setelah kita melakukan banyak dosa dan kesilapan | Guni DOSA jatuh satu demi satu |
| 0:24 | kita pulang balik | Berpaling ke arah rumah |
| 0:25 | Analogi yang mudah | Penceramah dengan rumah kecil |
| 0:27 | Kita seorang bayi, kita membesar | Bayi dalam buaian, kemudian budak kecil |
| 0:29 | kemudian kita keluar cari rezeki | Membawa beg, ibu bapa melambai |
| 0:31 | kita buat salah | Duduk sendirian di bandar yang hujan |
| 0:32 | kita pulang balik ke rumah kita, ke keluarga kita | Keluarga menyambut di halaman |
| 0:37 | Sesungguhnya Allah sangat mencintai orang-orang yang pulang | Berjalan bersama ke masjid |
| 0:40 | Kamu tidak perlu menyesal terlebih-lebih, kamu pulanglah | Hujan reda, papan tanda "Pulang" muncul |
| 0:44 | Kalau kamu pulang, pintu akan sentiasa terbuka | Pintu rumah terbuka |
| 0:46 | Semoga kita semua terdetik untuk pulang | Semua berdoa, hati menyala |
| 0:49 | ketika mana kita telah melakukan banyak dosa dan kesilapan | Guni dosa bertukar menjadi rama-rama |
| 0:52 | (penutup) | "Pulanglah, pintu masih terbuka" dan kredit |

## Rujukan dan perkara untuk disemak

- Ayat: sebahagian daripada surah al-Baqarah 2:222. Teks pada skrin ialah إِنَّ ٱللَّهَ يُحِبُّ ٱلتَّوَّٰبِينَ. Ayat penuh bersambung dengan وَيُحِبُّ ٱلْمُتَطَهِّرِينَ, yang tidak dibaca dalam klip.
- "Tidak perlu menyesal terlebih-lebih": penceramah mengajak orang supaya tidak putus asa. Menyesal tetap sebahagian daripada taubat; rujuk [Sunan Ibnu Majah 4252](https://sunnah.com/ibnmajah:4252), "penyesalan itu taubat".
- Rumah, pintu dan keluarga ialah perumpamaan yang digunakan penceramah. Ia bukan gambaran tentang Allah.
- Ditambah pada ucapan asal: tajuk, watak guni dan ayat penutup "Pulanglah, pintu masih terbuka".

Sila semak dengan ustaz, dan minta izin pemilik suara sebelum disiarkan.

## Bina semula

```bash
cd ep06-src
npm install && ./ambil-fon.sh                    # perlu fonttools
python sunting.py video-asal.mp4 folder-model    # suara; perlu numpy, scipy, tensorflow-cpu, pyrnnoise
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Muzik latar rakaman asal diturunkan dengan model Spleeter 2stems (Deezer, lesen MIT) dan penapis Wiener; cara mendapatkan model ada di atas `../ep05-src/sunting.py`. Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
