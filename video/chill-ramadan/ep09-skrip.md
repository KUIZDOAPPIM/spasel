# Chill Ramadan · Episod 09: Nikmat Hidayah

Video menegak 1080×1920, 30 fps, 64 saat. Ucapan asal daripada TikTok @wan_mane digunakan penuh tanpa potong (50 saat) dan dianimasikan dalam 3D.

| Fail | Kegunaan |
|---|---|
| `ep09-nikmat-hidayah.mp4` | Versi utama, dengan lofi |
| `ep09-nikmat-hidayah-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep09-suara.srt` | Sari kata berasingan |
| `ep09-src/` | Kod sumber |

## Jalan cerita

Setiap orang ada lentera, tetapi tahu sahaja tidak menyalakannya. Seorang pemuda tahu semua tentang Ramadan namun masih leka dengan telefon. Satu cahaya turun dan lenteranya menyala. Sebagai bandingan, Iblis digambarkan sebagai asap di tengah menara buku: paling tahu, tetapi lenteranya padam.

| Masa | Suara | Gambar |
|---|---|---|
| 0:00 | (pembuka) | Pemuda memegang lentera yang belum menyala |
| 0:03 | Bulan puasa tak payah cerita | Anak-anak di kampung |
| 0:05 | Semua orang tahu | "Tahu!" |
| 0:06 | bangun sahur, buka puasa awal | Bersahur, kemudian berbuka |
| 0:08 | baca doa apa, terawih, baca Quran | Berdoa, bersaf, membaca |
| 0:11 | (diam) | "Aku tahu…", tetapi masih leka dengan telefon |
| 0:14 | Tapi tak semua yang Allah pilih untuk buat | Kampung gelap, hanya beberapa rumah bercahaya |
| 0:18 | Subhanallah | Penceramah |
| 0:19 | Tuan-tuan tahu nikmat apa tu? | Anak-anak tertanya-tanya |
| 0:21 | Yang tu nama dia nikmat hidayah | Cahaya turun kepada pemuda |
| 0:25 | Nikmat hidayah | Lenteranya menyala |
| 0:28 | Dalam alam ni, yang paling reti semua benda ibadat ni | Menara buku yang tinggi |
| 0:33 | nama dia Iblis | Asap gelap tanpa rupa |
| 0:35 | Tuan-tuan ingat dia ibadat 10,000 tahun? | Jam pasir |
| 0:38 | Iblis | Lentera malap, kemudian padam |
| 0:42 | Sampai malam ni | Kampung di bawah bulan sabit |
| 0:44 | Iblis masih lagi (…) yang paling reti | Asap di tengah menara buku; nota al-Kahfi 18:50 |
| 0:47 | tentang ibadah kepada Allah | Masjid pada waktu malam |
| 0:49 | Tapi dia tak boleh buat dah sampai malam ni | Asap tidak dapat menghampiri sejadah yang bercahaya |
| 0:53 | (tiada suara) "Kita masih boleh." | Pemuda berdoa di atas sejadah |
| 0:56 | (penutup) | "Kalau hati tergerak, jangan tunggu esok." dan kredit |

## Rujukan dan perkara untuk disemak

- "Iblis masih lagi manusia yang paling reti": penceramah menyebut perkataan "manusia" di sini, kemungkinan tersilap cakap. [Al-Kahfi 18:50](https://quran.com/18:50) menyatakan Iblis daripada golongan jin. Suaranya dikekalkan, tetapi perkataan itu tidak ditulis dalam kapsyen dan sari kata, dan nota ayat diletak pada skrin.
- "10,000 tahun": tiada hadis sahih ditemui untuk angka ini semasa menyemak. Kisah Iblis beribadat beribu-ribu tahun [wujud dalam riwayat](https://en.wikipedia.org/wiki/Iblis), bukan dalam al-Quran. Kapsyen mengekalkan ayat penceramah sebagai soalan.
- Hidayah daripada Allah: rujuk [al-Qasas 28:56](https://quran.com/28:56). Lentera, cahaya dan asap ialah simbol sahaja. Tiada rupa Iblis ditunjukkan.
- Ditambah pada ucapan asal: tajuk, cerita lentera, "Kita masih boleh." dan ayat penutup.

Sila semak dengan ustaz, dan minta izin pemilik suara dan pemilik klip sebelum disiarkan.

## Bina semula

```bash
cd ep09-src
npm install && ./ambil-fon.sh                    # perlu fonttools
python sunting.py video-asal.mp4 model-spleeter  # asingkan suara daripada muzik
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
