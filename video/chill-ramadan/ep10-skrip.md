# Chill Ramadan · Episod 10: Saf Yang Kosong

Video menegak 1080×1920, 30 fps, 95 saat, tentang fadilat solat tarawih. Skripnya ditulis khas dan suaranya janaan komputer (Microsoft `ms-MY-OsmanNeural`) dengan rentak ceramah. Suara ini bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep10-saf-yang-kosong.mp4` | Versi utama, dengan lofi |
| `ep10-saf-yang-kosong-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep10-suara.srt` | Sari kata berasingan |
| `ep10-src/` | Kod sumber |

## Jalan cerita

Malam pertama, seorang anak solat di sebelah ayahnya. Masuk minggu ketiga, sejadah di sebelahnya kosong. Ayahnya penat bekerja dan tertidur selepas berbuka. Selepas mendengar janji Nabi ﷺ, si ayah datang semula, walaupun di saf paling belakang.

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Tuan-tuan, malam pertama Ramadan, masjid penuh. Saf sampai ke luar. | Surau penuh, saf hingga ke lorong kampung |
| 0:09 | Tapi masuk minggu kedua, minggu ketiga, saf makin ke depan. | Jemaah hilang satu demi satu |
| 0:13 | Bukan sebab kita rajin. Sebab orangnya dah tak ada. | Anak memandang sejadah kosong |
| 0:18 | Kita penat, kan? Siang kerja. Petang berbuka. Perut kenyang, mata pun dah berat. | Hari si ayah |
| 0:25 | Tapi tuan-tuan tahu tak, apa janji Nabi ﷺ? | Penceramah |
| 0:31 | Sesiapa yang menghidupkan malam Ramadan, dengan penuh iman, dan mengharapkan pahala, diampunkan dosa-dosanya yang telah lalu. | Rumah menyala satu demi satu; teks Arab; guni dosa |
| 0:39 | Diampunkan, tuan-tuan. Dosa kita yang lalu. | Guni dosa bertukar jadi rama-rama |
| 0:44 | Ada satu lagi. Sesiapa yang solat bersama imam, sampai imam selesai, ditulis baginya pahala solat sepanjang malam. | Saf di belakang imam; buku catatan |
| 0:53 | Kita balik, kita tidur. Tapi pahalanya, macam kita solat semalaman. | Ayah dan anak tidur |
| 0:59 | Tak perlu cari senarai ganjaran setiap malam yang tak sahih tu. Yang sahih ini pun, dah cukup besar. | Mesej "Malam 1, Malam 2…" gugur |
| 1:06 | Lapan rakaat ke, dua puluh rakaat ke, jangan kita bergaduh. Yang penting, kita datang. | Dua anak bertelagah, kemudian berjalan bersama |
| 1:12 | Datanglah, walaupun penat. Walaupun dapat saf paling belakang. | Ayah tiba di sejadah yang kosong |
| 1:17 | Sebab kita tak tahu, Ramadan ini, mungkin yang terakhir untuk kita. | Sejadah dan jam pasir |
| 1:23 | Jom. Malam ini, kita tarawih. | Sekeluarga ke masjid |
| 1:27 | (penutup) | "Dalam saf kita, masih ada tempat." |

## Rujukan dan perkara untuk disemak

- Diampunkan dosa yang lalu: [Bukhari 2009](https://sunnah.com/bukhari/31/2) dan [Muslim 759](https://sunnah.com/muslim/6/207-210). Teks Arab pada skrin ditulis dengan baris, jadi mohon ustaz semak ejaannya.
- Pahala solat sepanjang malam bersama imam: [Tirmizi 806](https://sunnah.com/tirmidhi:806), dinilai sahih.
- Senarai fadilat tarawih malam 1 hingga 30 tidak digunakan. Senarai itu [tiada dalam kitab hadis utama](https://nu.or.id/ramadhan/adakah-fadhilah-tarawih-per-hari-czeS6), dan ada ulama menilainya palsu.
- Guni, buku catatan, cahaya dan rama-rama ialah simbol sahaja.

Terjemahan hadis diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd ep10-src
npm install && ./ambil-fon.sh                    # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py klip && python suara.py klip # suara, masa perkataan, gerak mulut
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
