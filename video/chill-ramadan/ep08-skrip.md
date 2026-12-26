# Chill Ramadan · Episod 08: Inilah Masanya

Video menegak 1080×1920, 30 fps, 57 saat. Ucapan asal daripada TikTok @ustazlahofficial_ digunakan penuh tanpa potong (45 saat) dan dianimasikan dalam 3D.

| Fail | Kegunaan |
|---|---|
| `ep08-inilah-masanya.mp4` | Versi utama, dengan lofi |
| `ep08-inilah-masanya-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep08-suara.srt` | Sari kata berasingan |
| `ep08-src/` | Kod sumber |

## Jalan cerita

Seorang pemuda leka dengan telefon. Jam berdetik ke pukul dua belas: inilah masanya. Dia menyimpan telefon dalam kotak "Nanti", ikut kawan-kawan ke masjid, lalu berdepan dengan dirinya sendiri di hadapan cermin. Kepompong yang bergantung dari awal cerita akhirnya terbuka menjadi rama-rama.

| Masa | Suara | Gambar |
|---|---|---|
| 0:00 | (pembuka) | Pemuda memandang kepompong di taman |
| 0:03 | Kalau nak berubah, inilah masanya | Leka dengan telefon, jam sampai pukul dua belas |
| 0:06 | inilah bulannya | Lampu kampung menyala di bawah bulan sabit |
| 0:07 | Satu hari satu hadis | Penceramah di surau |
| 0:09 | Dalam bulan Ramadan | Anak-anak berjalan di kampung |
| 0:10 | baginda menyatakan | Kitab bercahaya |
| 0:12 | syaitan dan juga jin dibelenggu | Kabus gelap dibelit rantai dan dimangga |
| 0:15 | Dalam bulan Ramadan | Pemuda berjalan ke gerbang Ramadan |
| 0:16 | pintu-pintu neraka ditutup | Pintu besi berapi tertutup rapat |
| 0:18 | dibuka segala pintu syurga | Pintu emas di atas awan terbuka |
| 0:20 | dan tak ada satu pun yang tertutup | Lapan pintu terbuka satu demi satu |
| 0:22 | Tuan-tuan dan puan, ini adalah saranan | Pendengar di surau |
| 0:24 | baginda Rasulullah sallallahu alaihi wasallam | Masjid pada waktu malam |
| 0:27 | Jom kita jadikan bulan Ramadan untuk kita berubah | Telefon disimpan dalam kotak "Nanti" |
| 0:30 | Jom sama-sama kita memperbanyakkan ibadah kita | Ke masjid, berdoa, membaca |
| 0:34 | kerana ketika ini tiada yang boleh mengganggu | Berzikir dengan tenang, kabus terkunci di belakang |
| 0:36 | niat murni untuk kita berubah | Hati di dada, kepompong menyala |
| 0:39 | Kerana ketika ini hanya kita dan diri kita sahaja | Cermin: pantulannya bertukar menjadi diri yang baharu |
| 0:42 | Moga Allah mudahkan segala urusan | Berdoa, taman kembali terang |
| 0:44 | Alhamdulillah | Kepompong terbuka, rama-rama keluar |
| 0:46 | jom berterima kasih kepada Allah | Bersyukur bersama |
| 0:48 | (penutup) | "Apa yang kita mahu ubah malam ini?" dan kredit |

## Rujukan dan perkara untuk disemak

- Hadis: riwayat Abu Hurairah tentang malam pertama Ramadan, [Tirmidhi 682](https://sunnah.com/tirmidhi:682) dan [Ibn Majah 1642](https://en.tohed.com/hadith/ibn-majah/1642). Darussalam menilainya hasan. Tirmidhi menyebutnya gharib, dan ada penilai yang melemahkan sanad Ibn Majah. Penceramah tidak menyebut nombor hadis, jadi tiada nombor pada skrin.
- "Tiada yang boleh mengganggu niat murni": ini kata-kata penceramah, bukan sebahagian daripada hadis. Ulama menjelaskan bahawa maksiat masih boleh berlaku kerana nafsu, tabiat dan pengaruh manusia, dan ada riwayat yang menyebut hanya syaitan yang derhaka dibelenggu ([IslamQA 37965](https://islamqa.info/en/answers/37965/how-can-sins-happen-in-ramadan)).
- Lapan pintu: penceramah hanya menyebut "segala pintu". Bilangan lapan diambil daripada [Bukhari 3257](https://sunnah.com/bukhari:3257).
- Pintu syurga, pintu neraka dan kabus berantai ialah simbol sahaja, bukan gambaran sebenar. Tiada rupa syaitan, malaikat atau Nabi ditunjukkan.
- Ditambah pada ucapan asal: tajuk, cerita telefon dan kotak "Nanti", kepompong, cermin dan soalan penutup.

Sila semak dengan ustaz, dan minta izin pemilik suara sebelum disiarkan.

## Bina semula

```bash
cd ep08-src
npm install && ./ambil-fon.sh                    # perlu fonttools
python sunting.py video-asal.mp4 model-spleeter  # asingkan suara daripada muzik
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
