# Chill Ramadan · Episod 24: Duit Raya

Video menegak 1080×1920, 30 fps, 133 saat, tentang adik yang memilih rumah ikut tebal sampul, sampai dia buka sampul Pak Din. Skripnya ditulis khas dan suaranya sama dengan Episod 21: suara janaan komputer (Microsoft `ms-MY-OsmanNeural`), bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep24-duit-raya.mp4` | Versi utama, dengan lofi |
| `ep24-duit-raya-tanpa-muzik.mp4` | Suara, bunyi latar dan kesan bunyi sahaja |
| `ep24-suara.srt` | Sari kata berasingan |
| `ep24-src/` | Skrip, babak dan kesan bunyi episod ini |
| `enjin/` | Enjin 3D dan audio yang dikongsi Episod 22 hingga 30 |

## Jalan cerita

Adik ada strategi: rumah Pak Long dulu, rumah Pak Din tak payah. Bila ayah ajak juga, Pak Din hulur seringgit yang dilipat empat kali dengan satu kertas: dia simpan sejak awal Ramadan. Adik nampak selipar Pak Din yang diikat tali rafia, dan esoknya ada satu kotak depan pintu.

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Raya ni, adik pilih baju, ikut saiz poket. | Adik memilih baju ikut saiz poket |
| 0:07 | Dia ada strategi. Rumah Pak Long, dulu. Rumah Mak Ngah, kedua. | Strategi: Pak Long dulu, Mak Ngah kedua |
| 0:12 | Rumah Pak Din? Tak payah. Sampul dia nipis. | Rumah Pak Din? Tak payah |
| 0:16 | Salam. Senyum. Sampul. Salam. Senyum. Sampul. | Salam, senyum, sampul; dua kali |
| 0:21 | Dia cium tangan, lagi laju daripada kaunter tol. | Cium tangan lebih laju daripada kaunter tol |
| 0:25 | Malam tu, dia kira. Sekali. Dua kali. Tiga kali. | Malam itu dia kira duit |
| 0:30 | Sampul Pak Long, tebal. Adik kata, Pak Long baik. | Sampul Pak Long tebal |
| 0:34 | Sampul Mak Ngah, nipis. Adik kata, Mak Ngah, ekonomi. | Sampul Mak Ngah nipis: ekonomi |
| 0:38 | Kucing pun dapat sampul. Isi dia, ikan bilis. | Kucing pun dapat sampul: ikan bilis |
| 0:42 | Esoknya, ayah ajak, rumah Pak Din. Adik mengeluh. | Esoknya ayah mengajak ke rumah Pak Din; adik mengeluh |
| 0:47 | Rumah dia, kecil. Kuih dia, satu balang. | Rumah kecil, kuih satu balang |
| 0:51 | Pak Din hulur sampul. Tangan dia, menggigil sikit. | Pak Din menghulur sampul, tangan menggigil |
| 0:56 | Adik buka, belakang pintu. Dalam tu, seringgit. Dilipat, empat kali. | Adik buka di belakang pintu: seringgit, dilipat empat kali |
| 1:01 | Dengan satu kertas. | Dengan satu kertas |
| 1:03 | “Adik. Maaf, sikit je. Pak Din simpan ni, sejak awal Ramadan.” | "Adik. Maaf, sikit je. Pak Din simpan ni sejak awal Ramadan." |
| 1:10 | Adik diam. Dia pandang selipar Pak Din. Diikat, tali rafia. | Selipar Pak Din, diikat tali rafia |
| 1:17 | Nabi ﷺ pesan: Kaya tu, bukan banyak harta. Kaya tu, kaya hati. | Kubah hijau; bukan harta, tetapi hati |
| 1:25 | Malam tu, dia kira lagi. Sampul paling tebal, dia letak tepi. | Dia kira lagi; sampul tebal diletak tepi |
| 1:30 | Yang seringgit tu, dia letak bawah bantal. | Seringgit itu di bawah bantal |
| 1:33 | Esok pagi, Pak Din buka pintu. Ada satu kotak. | Pak Din buka pintu: ada kotak |
| 1:37 | Selipar baru. Dengan satu sampul. | Selipar baru dengan satu sampul |
| 1:40 | “Pak Din. Maaf, sikit je. Adik simpan ni, sejak semalam.” | "Pak Din. Maaf, sikit je. Adik simpan ni sejak semalam." |
| 1:46 | Pak Din gelak. Lepas tu, dia lap mata. | Pak Din gelak, kemudian lap mata |
| 1:50 | Duit raya adik, habis. Tapi tahun tu, dia rasa paling kaya. | Duit raya habis; adik rasa paling kaya |
| 1:55 | Nilai sampul, bukan pada isi. Pada tangan, yang menyimpannya. | Nilai pada tangan yang menyimpannya |
| 2:01 | Raya ni, salam elok-elok. Tangan tu, mungkin dah lama menabung. | Salam elok-elok |
| 2:06 | (penutup) | "Kaya tu, bukan dalam sampul. Dalam hati." |

## Rujukan dan perkara untuk disemak

- Kaya itu kaya hati: [Bukhari 6446](https://sunnah.com/bukhari:6446).
- Wang kertas dalam video ialah rekaan, bukan salinan wang sebenar.
- Perbandingan sampul tebal dan nipis ialah jenaka watak, bukan sindiran kepada pemberi.
- Rujukan di atas disemak melalui hasil carian sahaja; halamannya tidak dibuka satu per satu.
- Kata-kata watak dan ayat penutup ialah ayat skrip, **bukan lafaz hadis**.
- Nabi ﷺ tidak digambarkan.

Terjemahan diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd enjin
npm install && ./ambil-fon.sh        # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py 24 && python suara.py 24   # suara, masa perkataan, gerak mulut
(cd ../ep24-src && PYTHONPATH=../enjin python kesan.py)   # kesan bunyi
./bina.sh 24                         # gambar
./audio.sh 24                        # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh 24 nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
