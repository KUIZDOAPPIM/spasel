# Chill Ramadan · Episod 11: Malam Yang Dicari

Video menegak 1080×1920, 30 fps, 102 saat, tentang Lailatul Qadar dan sepuluh malam terakhir. Skripnya ditulis khas dan suaranya sama dengan Episod 10: suara janaan komputer (Microsoft `ms-MY-OsmanNeural`), bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep11-malam-yang-dicari.mp4` | Versi utama, dengan lofi |
| `ep11-malam-yang-dicari-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep11-suara.srt` | Sari kata berasingan |
| `ep11-src/` | Kod sumber |

## Jalan cerita

Seorang budak membawa lentera, mencari malam yang lebih baik daripada seribu bulan. Di bandar, orang sibuk mencari baju raya, kuih raya dan parking. Di rumah, dia ternampak lampu kecil di bilik belakang. Neneknya sedang berdoa, dan dalam doa itu ada nama mereka sekeluarga. Dia pun kejutkan ayahnya.

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Tuan-tuan, ada satu malam, yang lebih baik daripada seribu bulan. | Seribu bulan sabit (tepat 1000) dan satu cahaya |
| 0:08 | Seribu bulan tu, lebih kurang lapan puluh tiga tahun. Umur kita pun, belum tentu sampai. | Budak, pemuda, ayah, nenek |
| 0:15 | Malam itu datang setiap tahun, dalam bulan Ramadan. | Cahaya melintasi kampung |
| 0:18 | Bila tu, ustaz? | Dua anak bertanya |
| 0:20 | Nabi ﷺ pesan. Carilah pada malam-malam ganjil, dalam sepuluh malam yang terakhir. | Penceramah; kalendar malam 21, 23, 25, 27, 29 |
| 0:28 | Tapi cuba tengok kita. Masuk sepuluh malam terakhir, kita memang sibuk mencari. | Orang ramai dengan beg raya |
| 0:34 | Cari baju raya. Cari kuih raya. Cari parking kereta. | Rak baju, balang kuih, papan PENUH |
| 0:40 | Malam yang lebih baik daripada seribu bulan itu datang, dan pergi. Kita tak perasan. | Cahaya lalu di belakang orang yang leka dengan telefon |
| 0:47 | Tapi, ada orang yang perasan. Nenek kita. Mak kita. Yang bangun, masa semua orang tidur. | Budak mengintai dari pintu |
| 0:56 | Lampu kecil di bilik belakang. Sejadah yang sama. Dan dalam doanya, ada nama kita. | Nenek berdoa; "Adik, Abang, Ayah, Ibu" |
| 1:04 | Nabi ﷺ pun, bila masuk sepuluh malam terakhir, baginda hidupkan malam, dan baginda kejutkan keluarga. | Masjid; budak kejutkan ayah |
| 1:13 | Tak larat lama, buatlah sikit. Dua rakaat. Satu muka surat Quran. Satu doa. | Sekeluarga beribadat sikit-sikit |
| 1:21 | Tak perlu tunggu tanda di langit. Bangun saja. | Pemuda mencari di langit, kemudian bangun |
| 1:26 | Orang lain, cari baju raya. Nenek, cari malam itu. | Kedai baju; cahaya masuk ke bilik nenek |
| 1:31 | Malam ini, kita nak cari yang mana? | Budak di antara rak baju dan sejadah |
| 1:34 | (penutup) | "Malam itu pasti datang. Moga kita bangun." |

## Rujukan dan perkara untuk disemak

- Lebih baik daripada seribu bulan: [al-Qadr 97:3](https://quran.com/97:3). Kiraan 83 tahun ialah 1000 ÷ 12.
- Malam ganjil dalam sepuluh malam terakhir: [Bukhari 2017](https://sunnah.com/bukhari/32). Semua malam ganjil menyala sama terang dalam kalendar, tanpa memilih satu tarikh.
- Baginda menghidupkan malam dan mengejutkan keluarga: [Riyad as-Salihin 99](https://sunnah.com/riyadussalihin:99), [Muslim 1174](https://sunnah.com/muslim:1174), Bukhari 2024.
- "Tak perlu tunggu tanda di langit" bermaksud jangan bertangguh. Ayat ini tidak menafikan riwayat tentang tanda malam itu, jadi mohon ustaz semak susunan katanya.
- Cahaya, bulan dan lentera ialah simbol sahaja, bukan gambaran rupa Lailatul Qadar.

Terjemahan hadis diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd ep11-src
npm install && ./ambil-fon.sh                    # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py klip && python suara.py klip # suara, masa perkataan, gerak mulut
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
