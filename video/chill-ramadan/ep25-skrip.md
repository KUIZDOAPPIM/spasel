# Chill Ramadan · Episod 25: Kucing Surau

Video menegak 1080×1920, 30 fps, 124 saat, tentang Oyen, kucing yang tak pernah ponteng tarawih, dan Angah yang nak dia keluar. Skripnya ditulis khas dan suaranya sama dengan Episod 21: suara janaan komputer (Microsoft `ms-MY-OsmanNeural`), bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep25-kucing-surau.mp4` | Versi utama, dengan lofi |
| `ep25-kucing-surau-tanpa-muzik.mp4` | Suara, bunyi latar dan kesan bunyi sahaja |
| `ep25-suara.srt` | Sari kata berasingan |
| `ep25-src/` | Skrip, babak dan kesan bunyi episod ini |
| `enjin/` | Enjin 3D dan audio yang dikongsi Episod 22 hingga 30 |

## Jalan cerita

Angah tutup pintu, Oyen masuk ikut tingkap. Akhirnya Angah hantar dia ke hujung kampung. Hujan turun, dan Tok Imam keluar mencari sampai tengah malam, sebab Oyen yang teman dia kunci pintu setiap malam. Angah ambil payung.

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Surau ni, ada seekor kucing. Nama dia, Oyen. | Surau ini ada seekor kucing: Oyen |
| 0:08 | Dia tak pernah ponteng tarawih. | Tak pernah ponteng tarawih |
| 0:10 | Orang berdiri, dia lalu. Orang duduk, dia baring. | Orang berdiri dia lalu; orang duduk dia baring |
| 0:14 | Masa moreh, dia paling khusyuk. | Masa moreh dia paling khusyuk |
| 0:16 | Ada seorang, tak suka. Nama dia, Angah. | Ada seorang tak suka: Angah |
| 0:20 | “Syuh!” | "Syuh!" |
| 0:21 | Oyen pandang dia. Oyen, tak faham bahasa. | Oyen pandang; tak faham bahasa |
| 0:24 | Malam kedua, Angah tutup pintu. Oyen masuk, ikut tingkap. | Malam kedua tutup pintu; Oyen masuk ikut tingkap |
| 0:29 | Malam ketiga, Angah tutup tingkap. Oyen, dah ada kat dalam. | Malam ketiga tutup tingkap; Oyen dah ada kat dalam |
| 0:34 | Malam keempat, Angah angkat dia. Hantar jauh, hujung kampung. | Malam keempat diangkat, dihantar ke hujung kampung |
| 0:39 | Malam tu, surau senyap. Angah senyum. | Surau senyap, Angah senyum |
| 0:42 | Lepas tu, hujan. | Hujan |
| 0:44 | Tok Imam keluar. Bawa mangkuk. Bawa lampu. | Tok Imam keluar bawa mangkuk dan lampu |
| 0:49 | “Oyen… Oyen…” | "Oyen... Oyen..." |
| 0:51 | Dia cari, dalam hujan. Sampai tengah malam. | Dicari dalam hujan sampai tengah malam |
| 0:55 | “Tok. Kucing je.” | "Tok. Kucing je." |
| 0:57 | “Masa semua orang balik, dia yang teman Tok, kunci pintu.” | Dia yang teman Tok kunci pintu |
| 1:02 | Sahabat Nabi, Abu Qatadah, pernah condongkan bekas air, supaya kucing boleh minum. | Bekas air dicondongkan untuk kucing (tiada sahabat dilakonkan) |
| 1:08 | Dan Nabi ﷺ pernah cerita, seorang lelaki, bagi minum, seekor anjing yang kehausan. Allah ampunkan dia. | Seekor anjing yang kehausan diberi minum |
| 1:19 | Angah diam. Dia ambil payung. | Angah diam; dia ambil payung |
| 1:22 | Hujung kampung, gelap. Bawah pokok, ada dua biji mata. | Hujung kampung gelap; dua biji mata bawah pokok |
| 1:27 | “Oyen. Jom balik.” | "Oyen. Jom balik." |
| 1:29 | Oyen pandang dia. Kali ni, dia faham. | Kali ini dia faham |
| 1:33 | Malam esoknya, saf penuh. Oyen masuk. Dia pilih satu sejadah. Sejadah Angah. | Saf penuh; Oyen masuk, pilih sejadah Angah |
| 1:39 | Angah, geser sikit. | Angah geser sikit |
| 1:41 | Dekat pintu surau, ada satu mangkuk baru. Tulis, Oyen. Tetamu tetap. | Mangkuk baru bertulis Oyen, tetamu tetap |
| 1:47 | Rahmat tu, luas. Kadang-kadang, dia datang, dengan empat kaki. | Rahmat itu luas; datang dengan empat kaki |
| 1:53 | Malam ni, letak satu mangkuk air. Depan rumah kau. | Letak semangkuk air di depan rumah |
| 1:57 | (penutup) | "Kecil bagi kita. Besar bagi dia." |

## Rujukan dan perkara untuk disemak

- Abu Qatadah mencondongkan bekas air untuk kucing: [Abu Daud 75](https://sunnah.com/abudawud:75).
- Lelaki yang memberi minum anjing yang kehausan: [Bukhari 2363](https://sunnah.com/bukhari:2363).
- Sahabat dan lelaki dalam hadis **tidak dilakonkan**; hanya mangkuk, telaga, kasut, kucing dan anjing yang ditunjuk.
- Rujukan di atas disemak melalui hasil carian sahaja; halamannya tidak dibuka satu per satu.
- Kata-kata watak dan ayat penutup ialah ayat skrip, **bukan lafaz hadis**.
- Nabi ﷺ tidak digambarkan.

Terjemahan diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd enjin
npm install && ./ambil-fon.sh        # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py 25 && python suara.py 25   # suara, masa perkataan, gerak mulut
(cd ../ep25-src && PYTHONPATH=../enjin python kesan.py)   # kesan bunyi
./bina.sh 25                         # gambar
./audio.sh 25                        # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh 25 nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
