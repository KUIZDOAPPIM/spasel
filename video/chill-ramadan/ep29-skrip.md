# Chill Ramadan · Episod 29: Hutang Lima Ringgit

Video menegak 1080×1920, 30 fps, 126 saat, tentang wang Lima Ringgit yang patut balik rumah tiga Ramadan lepas. Skripnya ditulis khas dan suaranya sama dengan Episod 21: suara janaan komputer (Microsoft `ms-MY-OsmanNeural`), bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep29-hutang-lima-ringgit.mp4` | Versi utama, dengan lofi |
| `ep29-hutang-lima-ringgit-tanpa-muzik.mp4` | Suara, bunyi latar dan kesan bunyi sahaja |
| `ep29-suara.srt` | Sari kata berasingan |
| `ep29-src/` | Skrip, babak dan kesan bunyi episod ini |
| `enjin/` | Enjin 3D dan audio yang dikongsi Episod 22 hingga 30 |

## Jalan cerita

Angah pinjam lima ringgit daripada Naim dan janji bayar esok. Naim segan nak minta, jadi dia bagi bayang: nombor lima, lima hari bulan, solat lima waktu. Angah tak faham juga. Bila mak Naim sakit, duit ubat kurang lima ringgit. Satu malam Angah kemas laci dan jumpa nota lama.

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Ini Lima Ringgit. Dia patut balik rumah, tiga Ramadan lepas. | Lima Ringgit melambai; kemudian muram dalam laci |
| 0:08 | Masa tu, kat bazar. | Angah dan Naim berjalan di bazar |
| 0:10 | “Naim. Pinjam lima ringgit. Esok, aku bayar.” | Naim hulur Lima Ringgit kepada Angah |
| 0:14 | Esok, dia lupa. Lusa, dia lupa. Minggu depan, dia lupa, yang dia lupa. | Kalendar bertukar: esok, lusa, minggu depan; Angah garu kepala |
| 0:20 | Naim segan nak minta. Jadi, dia bagi bayang. | Naim serba salah |
| 0:24 | “Angah. Cantik nombor lima, kan?” | Naim tunjuk papan nombor 5 |
| 0:27 | “Angah. Hari ni, lima hari bulan.” | Naim tunjuk kalendar 5 Ramadan |
| 0:29 | “Angah. Solat kita, lima waktu.” | Naim di surau, lima cahaya menyala |
| 0:32 | Angah angguk. “Betul. Dalam maksud tu.” | Angah mengangguk |
| 0:36 | Lima Ringgit, tepuk dahi. | Lima Ringgit tepuk dahi |
| 0:38 | Satu hari, Angah beli kasut baru. Dua ratus. Naim nampak. Naim, senyum je. | Kasut baru dan tanda RM200; Naim senyum |
| 0:45 | Malam tu, Naim kira syiling. Untuk ubat mak dia. Kurang. Lima ringgit. | Naim kira syiling; mak dia terbaring; kurang RM5 |
| 0:52 | Dia pergi rumah Angah. Dia angkat tangan. Dia tak jadi ketuk. | Naim ke rumah Angah, angkat tangan, kemudian tunduk |
| 0:58 | Lima Ringgit nampak. Dari tingkap. | Lima Ringgit di tingkap |
| 1:02 | Nabi ﷺ pesan: Orang yang mampu, tapi tangguh bayar hutang, itu satu kezaliman. | Kubah hijau; laci ditutup di belakang Angah; Naim menunggu |
| 1:10 | Bukan sebab lima ringgit. Sebab ada orang, yang menunggu. | Lima Ringgit sedih; Naim duduk di depan rumah |
| 1:15 | Malam tu, Angah kemas laci. Jumpa satu kertas. | Angah selongkar laci, jumpa kertas |
| 1:19 | “Hutang Naim. RM5~lima_ringgit. Esok bayar.” | Nota lama |
| 1:23 | Tarikh dia, tiga tahun lepas. | Angah terkejut: 3 tahun lepas |
| 1:25 | Angah lari. Tak pakai selipar pun. | Angah berlari dengan Lima Ringgit |
| 1:28 | “Naim! Maaf! Kenapa kau tak minta?” | Angah minta maaf kepada Naim |
| 1:32 | “Aku segan. Takut, kau pun susah.” | Naim tunduk menjawab |
| 1:35 | Lima Ringgit, balik rumah. Dan esoknya, ubat pun sampai. | Lima Ringgit balik ke dompet; Naim hulur ubat kepada mak |
| 1:40 | Allah pun pesan, pada yang menunggu: Kalau dia susah, tangguhkan, sampai dia senang. | Kubah hijau; seorang yang susah diberi masa |
| 1:47 | Tapi kalau kau dah senang, jangan tunggu dia minta. | Angah pulangkan Lima Ringgit |
| 1:50 | Malam ni, buka laci kau. Buka mesej lama. | Laci dibuka; mesej lama "Esok aku bayar ya!" |
| 1:54 | Mana tahu, ada orang, tengah senyum. Menunggu. | Naim senyum, menunggu |
| 1:59 | (penutup) | "Kau ada hutang siapa? Bayar malam ni." |

## Rujukan dan perkara untuk disemak

- Orang yang mampu tapi menangguh hutang, itu satu kezaliman: [Bukhari 2287](https://sunnah.com/bukhari:2287).
- Tangguhkan bagi orang yang susah: [al-Baqarah 2:280](https://quran.com/2:280).
- Dua rujukan ini sengaja diletak bersama: satu untuk yang mampu, satu untuk yang benar-benar susah.
- Wang Lima Ringgit yang bermuka ialah rekaan, bukan salinan wang sebenar.
- Rujukan di atas disemak melalui hasil carian sahaja; halamannya tidak dibuka satu per satu.
- Kata-kata watak dan ayat penutup ialah ayat skrip, **bukan lafaz hadis**.
- Nabi ﷺ tidak digambarkan.

Terjemahan diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd enjin
npm install && ./ambil-fon.sh        # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py 29 && python suara.py 29   # suara, masa perkataan, gerak mulut
(cd ../ep29-src && PYTHONPATH=../enjin python kesan.py)   # kesan bunyi
./bina.sh 29                         # gambar
./audio.sh 29                        # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh 29 nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
