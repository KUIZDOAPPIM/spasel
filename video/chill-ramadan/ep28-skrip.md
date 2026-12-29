# Chill Ramadan · Episod 28: Bateri Lima Peratus

Video menegak 1080×1920, 30 fps, 121 saat, tentang bateri telefon yang selalu lima peratus, dan satu lagi bateri dalam dada Angah. Skripnya ditulis khas dan suaranya sama dengan Episod 21: suara janaan komputer (Microsoft `ms-MY-OsmanNeural`), bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep28-bateri-lima-peratus.mp4` | Versi utama, dengan lofi |
| `ep28-bateri-lima-peratus-tanpa-muzik.mp4` | Suara, bunyi latar dan kesan bunyi sahaja |
| `ep28-suara.srt` | Sari kata berasingan |
| `ep28-src/` | Skrip, babak dan kesan bunyi episod ini |
| `enjin/` | Enjin 3D dan audio yang dikongsi Episod 22 hingga 30 |

## Jalan cerita

Angah cari soket di bazar, di klinik, sampai di surau pun. Bateri nampak ada bateri kecil dalam dada dia, berkelip merah. Satu malam elektrik terputus. Dalam gelap, dia dengar mak mengaji, lalu duduk di tepi mak.

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Ini Bateri. Kerja dia, penat. | Ini Bateri; kerja dia penat |
| 0:06 | Pagi, dia seratus. Tengah hari, dia lima. | Pagi seratus, tengah hari lima |
| 0:10 | “Lima peratus!” | "Lima peratus!" |
| 0:11 | Angah menjerit. Macam rumah terbakar. | Angah menjerit macam rumah terbakar |
| 0:14 | Dia cari wayar. Bawah bantal. Bawah meja. Bawah kucing. | Cari wayar: bawah bantal, bawah meja, bawah kucing |
| 0:19 | Kat bazar, dia cari soket. Kat klinik, dia cari soket. Kat surau… pun, dia cari soket. | Bazar, klinik, surau: cari soket |
| 0:26 | Orang tadarus. Dia, mengecas. | Orang tadarus; dia mengecas |
| 0:29 | Tiba-tiba, Bateri nampak sesuatu. Dalam dada Angah, ada bateri juga. | Bateri nampak sesuatu: dalam dada Angah ada bateri juga |
| 0:34 | Kecil je. Kelip merah. Lima peratus. | Kecil je, kelip merah, lima peratus |
| 0:38 | “Kau, bila kali terakhir dicas?” | "Kau, bila kali terakhir dicas?" |
| 0:41 | “Masa Ramadan… Tahun lepas.” | "Masa Ramadan... Tahun lepas." |
| 0:44 | Angah tak dengar. Dia cuma rasa, penat. Tidur dah cukup. Makan dah kenyang. Tapi dada dia, malap. | Angah tak dengar, cuma rasa penat |
| 0:53 | Malam tu, elektrik terputus. Satu kampung, gelap. | Elektrik terputus, satu kampung gelap |
| 0:57 | Telefon, mati. Soket, tak guna. | Telefon mati, soket tak guna |
| 1:00 | Angah duduk. Lama. Lepas tu, dia dengar. Suara mak. Mengaji. Perlahan. | Angah duduk lama; dengar suara mak mengaji |
| 1:08 | Dia duduk, tepi mak. | Dia duduk tepi mak |
| 1:11 | Allah berfirman: Ketahuilah, dengan mengingati Allah, hati menjadi tenang. | ar-Ra'd 13:28, cahaya tenang |
| 1:17 | Satu ayat. Satu lagi ayat. Bateri kecil tu, menyala. | Satu ayat, satu lagi ayat; bateri kecil menyala |
| 1:22 | Tak ada wayar. Tak ada soket. | Tak ada wayar, tak ada soket |
| 1:24 | Nabi ﷺ pesan: orang yang ingat Tuhannya, dengan yang tidak, macam yang hidup, dengan yang mati. | Kubah hijau; hidup dan mati, dilambangkan pokok hijau dan ranting kering |
| 1:33 | Elektrik hidup balik. Satu kampung, sorak. | Elektrik hidup balik, satu kampung sorak |
| 1:37 | Telefon menyala. Lima puluh mesej. | Telefon menyala, lima puluh mesej |
| 1:40 | “Kejap. Satu muka lagi.” | "Kejap. Satu muka lagi." |
| 1:42 | Sejak tu, dia ada dua tempat cas. Satu, tepi katil. Satu lagi, atas sejadah. | Dua tempat cas: tepi katil dan atas sejadah |
| 1:49 | Telefon kau, kau tahu berapa peratus. | Telefon kau, kau tahu berapa peratus |
| 1:52 | Hati kau? | Hati kau? |
| 1:54 | (penutup) | "Hati kau, berapa peratus? Cas malam ni." |

## Rujukan dan perkara untuk disemak

- Hati menjadi tenang dengan mengingati Allah: [ar-Ra‘d 13:28](https://quran.com/13:28). Sila semak ejaan dan baris ayat Arab pada skrin dengan mushaf.
- Orang yang mengingati Tuhannya dengan yang tidak, seperti yang hidup dengan yang mati: [Bukhari 6407](https://sunnah.com/bukhari:6407).
- Peratus bateri hati hanyalah kiasan; iman tidak boleh diukur begitu.
- Al-Quran tidak diberi muka, suara atau jenaka. Tiada bacaan al-Quran dirakam; hanya suara penceramah membaca maksudnya.
- Rujukan di atas disemak melalui hasil carian sahaja; halamannya tidak dibuka satu per satu.
- Kata-kata watak dan ayat penutup ialah ayat skrip, **bukan lafaz hadis**.
- Nabi ﷺ tidak digambarkan.

Terjemahan diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd enjin
npm install && ./ambil-fon.sh        # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py 28 && python suara.py 28   # suara, masa perkataan, gerak mulut
(cd ../ep28-src && PYTHONPATH=../enjin python kesan.py)   # kesan bunyi
./bina.sh 28                         # gambar
./audio.sh 28                        # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh 28 nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
