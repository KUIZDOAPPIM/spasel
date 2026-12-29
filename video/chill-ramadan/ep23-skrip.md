# Chill Ramadan · Episod 23: Grup WhatsApp Keluarga

Video menegak 1080×1920, 30 fps, 136 saat, tentang Angah yang senyapkan grup keluarga selama setahun, dan apa yang tertinggal di dalamnya. Skripnya ditulis khas dan suaranya sama dengan Episod 21: suara janaan komputer (Microsoft `ms-MY-OsmanNeural`), bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep23-grup-whatsapp-keluarga.mp4` | Versi utama, dengan lofi |
| `ep23-grup-whatsapp-keluarga-tanpa-muzik.mp4` | Suara, bunyi latar dan kesan bunyi sahaja |
| `ep23-suara.srt` | Sari kata berasingan |
| `ep23-src/` | Skrip, babak dan kesan bunyi episod ini |
| `enjin/` | Enjin 3D dan audio yang dikongsi Episod 22 hingga 30 |

## Jalan cerita

Grup Keluarga Bahagia ada 47 ahli, bunga pukul enam pagi dan nasihat panjang Pak Long. Angah rimas lalu senyapkan. Minggu ketiga Ramadan, Pak Long kata mereka semua risau. Malam itu dia buka 1,200 mesej dan jumpa nenek yang menulis satu-satu huruf, ajak berbuka, lalu kata "Tak apa. Angah sibuk."

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Setiap keluarga, ada satu grup. | Satu keluarga, semua pegang telefon |
| 0:06 | Nama dia, Keluarga Bahagia. Ahli, empat puluh tujuh orang. | Skrin grup: Keluarga Bahagia, 47 ahli |
| 0:10 | Pukul enam pagi. Mak Ngah hantar bunga. Dua puluh tiga orang jawab. Dengan bunga juga. | Pukul enam pagi, Mak Ngah hantar bunga |
| 0:17 | Pak Long hantar nasihat. Panjang. Sampai bateri, tinggal separuh. | Pak Long menaip nasihat panjang; bateri susut |
| 0:22 | Adik hantar kucing. Empat puluh keping. | Adik hantar empat puluh kucing |
| 0:25 | Nenek hantar suara. Tiga minit. Isi dia, bunyi kipas. | Nenek hantar suara tiga minit; bunyi kipas |
| 0:30 | Angah rimas. Dia tekan, senyapkan. Setahun. | Angah rimas; tekan senyap setahun |
| 0:34 | Aman. | Aman, atas awan |
| 0:35 | Masuk Ramadan, aman. Minggu kedua pun, aman. | Masuk Ramadan, aman; minggu kedua pun aman |
| 0:39 | Minggu ketiga, dia jumpa Pak Long, di bazar. | Minggu ketiga, jumpa Pak Long di bazar |
| 0:43 | “Kau okay ke, Angah? Kami risau.” | "Kau okay ke, Angah? Kami risau." |
| 0:47 | Malam tu, dia buka grup. Seribu dua ratus mesej. | Malam tu dia buka grup: 1,200 mesej |
| 0:51 | Bunga. Bunga. Kucing. Bunga. | Bunga, bunga, kucing, bunga |
| 0:55 | Lepas tu, dia berhenti. | Dia berhenti |
| 0:57 | Nenek tulis. Satu-satu huruf. Dua minggu lepas. | Nenek menaip satu-satu huruf |
| 1:02 | “Angah demam, dah baik? Nenek buat bubur.” | Mesej nenek yang tak berjawab |
| 1:05 | “Berbuka rumah nenek, boleh?” | Mesej nenek yang tak berjawab |
| 1:08 | “Tak apa. Angah sibuk.” | "Tak apa. Angah sibuk." |
| 1:11 | Bawah tu, ada satu suara. Tiga minit. | Satu suara, tiga minit |
| 1:15 | Dia dengar. Bunyi kipas. Dan perlahan je, nenek tengah berdoa. | Dia dengar: kipas, dan doa nenek |
| 1:21 | Satu-satu nama. Semua, empat puluh tujuh. Nama Angah, paling lama. | Empat puluh tujuh nama; nama Angah paling lama |
| 1:28 | Nabi ﷺ pesan: Siapa suka rezekinya diluaskan, dan umurnya dipanjangkan, sambunglah silaturahim. | Kubah hijau; silaturahim, cahaya antara rumah |
| 1:37 | Rupanya, bunga tu, bukan bunga. Tu cara mereka kata, aku ingat kau. | Bunga itu bermaksud: aku ingat kau |
| 1:44 | Angah taip. Padam. Taip lagi. Akhirnya, dia hantar. Satu gambar bunga. | Angah taip, padam, taip, hantar bunga |
| 1:50 | Empat puluh enam orang, jawab. | Empat puluh enam orang jawab |
| 1:52 | Nenek hantar suara. Kali ni, lima saat. | Nenek hantar suara lima saat |
| 1:56 | “Angah. Bubur dah siap.” | "Angah. Bubur dah siap." |
| 1:59 | Petang tu, dia sampai. Telefon, dalam poket. | Petang tu dia sampai; telefon dalam poket |
| 2:03 | Grup kau tu, bising. Tapi satu hari nanti, kau akan rindu bising tu. | Bising grup itu; satu hari nanti rindu |
| 2:09 | (penutup) | "Buka grup tu. Hantar bunga." |

## Rujukan dan perkara untuk disemak

- Silaturahim, rezeki dan umur: [Bukhari 5986](https://sunnah.com/bukhari:5986).
- Skrin sembang ialah rekaan sendiri, tanpa logo WhatsApp. Nama WhatsApp dalam tajuk hanya menyebut aplikasi; video ini tiada kaitan dengan syarikatnya.
- "Aku ingat kau" ialah tafsiran skrip, bukan hadis.
- Rujukan di atas disemak melalui hasil carian sahaja; halamannya tidak dibuka satu per satu.
- Kata-kata watak dan ayat penutup ialah ayat skrip, **bukan lafaz hadis**.
- Nabi ﷺ tidak digambarkan.

Terjemahan diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd enjin
npm install && ./ambil-fon.sh        # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py 23 && python suara.py 23   # suara, masa perkataan, gerak mulut
(cd ../ep23-src && PYTHONPATH=../enjin python kesan.py)   # kesan bunyi
./bina.sh 23                         # gambar
./audio.sh 23                        # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh 23 nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
