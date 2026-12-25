# Chill Ramadan · Episod 02: Manusia Yang Memberi

Video menegak 1080×1920, 30 fps, 77.5 saat. Suara asal Ustaz Shazni Abdullah (sumber: TikTok @teamselangorofficial), dianimasikan dalam 3D dengan suasana malam kampung Episod 1.

| Fail | Kegunaan |
|---|---|
| `ep02-manusia-yang-memberi.mp4` | Video siap, sari kata sudah tertera |
| `ep02-suara.srt` | Sari kata berasingan |
| `ep02-src/` | Kod sumber |

## Jalan cerita

| Masa | Suara ustaz | Gambar |
|---|---|---|
| 0:00 | (muzik) | Tajuk di atas lorong kampung |
| 0:05 | Antara hikmah Allah S.W.T. menjadikan bulan Ramadan, kata Syeikh Ali Al-Jurjawi dalam kitabnya Hikmatut Tasyri' | Penceramah dan kanak-kanak di serambi surau; kitab terbuka |
| 0:12 | puasa melatih manusia agar ada sifat kemanusiaan | Keluarga menunggu berbuka; si adik menahan diri |
| 0:16 | puasa akhirnya menjadikan manusia itu membuang sifat kebinatangan yang ada dalam dirinya | Bayang binatang di dinding hancur menjadi debu emas |
| 0:21 | manusia yang mementingkan diri, hidup semata-mata untuk keakuan | Seorang diri dengan makanan bertimbun, pinggan orang lain kosong |
| 0:27 | Ramadan mengajarkan kita | Lampu kampung menyala satu demi satu |
| 0:29 | yang kaya membantu yang miskin, yang lemah membantu yang kuat, yang jahil dibantu yang pandai | Bakul makanan; anak kecil menghulur air; atok mengajar mengaji |
| 0:35 | maka ini sifat kemanusiaan yang sepatutnya bagi manusia yang beragama Islam: membantu, tidak kira agama, tidak kira bangsa | Gotong-royong bubur lambuk, diagih kepada semua |
| 0:42 | jadikan Ramadan sebagai satu platform kepada kita, saling melihat dan merenung | Dua sahabat di pangkin memandang bulan |
| 0:47 | untuk kita jadi manusia yang memberi, memberi dan memberi | Cahaya melompat dari rumah ke rumah |
| 0:51 | bukankah Nabi S.A.W. manusia yang pemurah, dan Nabi ajwadun nas, Nabi lebih pemurah dalam bulan Ramadan | Masjid berkubah hijau dan bayu cahaya (tiada gambaran manusia) |
| 0:57 | Ayuh sama-sama kita gunakan Ramadan ini untuk saling melihat keluarga, rakan-rakan, jiran tetangga, masyarakat kita | Saprah panjang: kamera berundur dari keluarga hingga seluruh kampung |
| 1:06 | yang akhirnya mewujudkan Baldatun Toyyibatun Warabbun Ghafur, insya-Allah | Kampung bercahaya dari udara |
| 1:12 | (muzik) | "Jadilah manusia yang memberi" dan kredit |

## Rujukan dalam video

- *Hikmat al-Tasyri' wa Falsafatuhu*, Syeikh Ali Ahmad al-Jurjawi.
- "Rasulullah S.A.W. ialah manusia yang paling pemurah, dan baginda lebih pemurah pada bulan Ramadan." (maksud hadis, HR al-Bukhari dan Muslim)
- "Negeri yang baik dan Tuhan Yang Maha Pengampun." (maksud Surah Saba', 34:15)

Tulisan Arab, makna dan rujukan ditambah pada ceramah asal. Sila semak dengan ustaz sebelum disiarkan, dan minta izin pemilik rakaman suara.

## Bina semula

```bash
cd ep02-src
npm install && ./ambil-fon.sh      # perlu fonttools
./bina.sh                          # gambar, 3 proses serentak
./audio.sh video-ceramah-asal.mp4  # audio dan MP4 akhir; perlu numpy, scipy
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
