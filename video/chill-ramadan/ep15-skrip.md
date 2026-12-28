# Chill Ramadan · Episod 15: Lima Minit Lagi

Video menegak 1080×1920, 30 fps, 102 saat, tentang bangun sahur dan orang yang bangun paling awal. Skripnya ditulis khas dan suaranya sama dengan Episod 10 dan 11: suara janaan komputer (Microsoft `ms-MY-OsmanNeural`), bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep15-lima-minit-lagi.mp4` | Versi utama, dengan lofi |
| `ep15-lima-minit-lagi-tanpa-muzik.mp4` | Suara, bunyi malam dan kesan bunyi sahaja |
| `ep15-suara.srt` | Sari kata berasingan |
| `ep15-src/` | Kod sumber |

## Jalan cerita

Adik liat bangun sahur. Mak, ayah, jam loceng dan kucing semua dijawab dengan "lima minit lagi". Bila dia bangun sendiri, dah azan Subuh. Kemudian cerita beralih kepada mak, orang yang tak pernah minta lima minit lagi. Malam esoknya, ayat yang sama dipakai semula, tapi kali ini untuk mak.

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Tuan-tuan, ada satu ayat, yang paling bahaya, masa sahur. | Penceramah; tiga budak terkejut |
| 0:08 | Lima minit lagi. | Adik tidur, tangan diangkat |
| 0:10 | Pukul lima pagi. Mak datang kejut. Adik, bangun. Sahur. | Jam loceng 5:00; mak goncang adik |
| 0:17 | Lima minit lagi, mak. | Selimut ditarik ke kepala |
| 0:19 | Ayah pula datang. Nasi dah siap ni. | Ayah bawa sepinggan nasi, 5:15 |
| 0:22 | Lima minit lagi, ayah. | Suara dari bawah selimut, 5:20 |
| 0:25 | Jam loceng berbunyi. Kucing pun, tolong kejut. | KRINGGG!, 5:33; kucing tepuk pipi, 5:40 |
| 0:29 | Lima minit lagi. | Kucing pun ikut tidur, 5:45 |
| 0:31 | Akhirnya, dia bangun sendiri. Segar betul badannya. | Adik menggeliat |
| 0:36 | Dah azan Subuh. | Masjid waktu fajar, 6:00; adik terkejut |
| 0:38 | Lima minit dia tu, rupanya, satu jam. | Jarum berpusing 5:00 ke 6:00, kiraan 60 minit |
| 0:42 | Dia puasa juga hari tu. Cuma, tengah hari, awan pun nampak macam ayam goreng. | Taman siang; awan bertukar jadi ayam goreng |
| 0:49 | Nabi ﷺ pesan. Bersahurlah kamu, kerana pada sahur itu, ada keberkatan. | Kubah hijau; sekeluarga bersahur |
| 0:58 | Tak larat makan banyak, tak apa. Walau seteguk air. | Adik menolak hidangan; segelas air |
| 1:03 | Tapi, ada seorang, yang tak pernah minta lima minit lagi. Mak. | Satu rumah sahaja menyala; muka mak |
| 1:08 | Dia bangun paling awal. Dia masak. Dia kejut kita, sampai tiga kali. | Dapur 4:00 pagi; "Adik… Adik… Adik!" |
| 1:16 | Nasi yang dah sejuk tu pun, dia panaskan semula. | Mak memandang pinggan nasi |
| 1:20 | Malam esoknya, mak bangun. Lampu dapur, dah menyala. | Mak mengintai dari pintu; adik di dapur |
| 1:25 | Mak rehat dulu. Lima minit lagi, adik siapkan. | Adik dengan sepinggan nasi |
| 1:31 | Sahur esok, biar kita pula, yang kejutkan mak. | Sekeluarga bersahur |
| 1:35 | (penutup) | "Lima minit itu, hadiahkan pada mak." |

## Rujukan dan perkara untuk disemak

- "Bersahurlah kamu, kerana pada sahur itu ada keberkatan": [Bukhari 1923](https://sunnah.com/bukhari:1923), [Muslim 1095](https://sunnah.com/muslim/13/55), daripada Anas bin Malik.
- "Walau seteguk air": Musnad Ahmad 11086, daripada Abu Sa'id al-Khudri. Nombornya berbeza mengikut cetakan. Rujukan: [senarai hadis dan darjatnya](https://surahquran.com/Hadith-96512.html), [Daily Hadith Online](https://www.abuaminaelias.com/dailyhadithonline/2013/07/14/suhoor-blessed-sip/).
- Rujukan di atas disemak melalui hasil carian sahaja; halamannya tidak dibuka satu per satu.
- Sahur itu sunat, bukan wajib. Sebab itu adik tetap berpuasa walaupun terlepas sahur.
- Nabi ﷺ tidak digambarkan. Bahagian hadis hanya menunjukkan masjid dan langit.
- Tiada bunyi azan ditiru. Azan Subuh ditunjukkan dengan gambar masjid dan kapsyen sahaja.
- Waktu 5:00 hingga 6:00 pagi ialah contoh untuk cerita. Waktu Subuh sebenar ikut tempat dan tarikh.

Terjemahan hadis diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd ep15-src
npm install && ./ambil-fon.sh                    # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py klip && python suara.py klip # suara, masa perkataan, gerak mulut
python kesan.py                                  # loceng, "pop", perut berkeroncong
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
