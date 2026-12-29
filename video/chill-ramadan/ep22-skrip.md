# Chill Ramadan · Episod 22: Resipi Mak

Video menegak 1080×1920, 30 fps, 120 saat, tentang Angah yang nak tulis resipi rendang mak, tapi semua jawapan mak "agak-agak lah". Skripnya ditulis khas dan suaranya sama dengan Episod 21: suara janaan komputer (Microsoft `ms-MY-OsmanNeural`), bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep22-resipi-mak.mp4` | Versi utama, dengan lofi |
| `ep22-resipi-mak-tanpa-muzik.mp4` | Suara, bunyi latar dan kesan bunyi sahaja |
| `ep22-suara.srt` | Sari kata berasingan |
| `ep22-src/` | Skrip, babak dan kesan bunyi episod ini |
| `enjin/` | Enjin 3D dan audio yang dikongsi Episod 22 hingga 30 |

## Jalan cerita

Angah datang dengan buku dan pen. Santan berapa? Agak-agak. Garam? Secukup rasa. Dia cuba sendiri: masin, hangus, kemudian rupa sama tapi rasa tak sama. Mak suruh dia datang pukul empat pagi, dan di situ dia nampak bahan yang tak pernah ditulis: mak ingat setiap orang sebelum ingat diri sendiri.

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Bila mak masak rendang, satu kampung datang. | Mak mengacau rendang; orang kampung datang bawa pinggan |
| 0:06 | Angah pun nak belajar. Dia bawa buku. Dia bawa pen. | Angah dengan buku dan pen |
| 0:11 | “Mak. Santan, berapa?” | Angah bertanya; mak mengacau |
| 0:13 | “Agak-agak lah.” | "Agak-agak lah." |
| 0:14 | “Garam, berapa?” | Garam berapa? |
| 0:16 | “Secukup rasa.” | "Secukup rasa." |
| 0:17 | “Masak, berapa lama?” | Berapa lama? |
| 0:19 | “Sampai jadi.” | "Sampai jadi." |
| 0:21 | Buku Angah, penuh. Tapi satu nombor pun, tak ada. | Buku penuh: "agak-agak, secukup rasa, sampai jadi" |
| 0:25 | Dia cuba sendiri. Kali pertama. Masin. Kucing pun lari. | Cuba sendiri: masin, kucing lari |
| 0:30 | Kali kedua. Hangus. Jiran datang, bawa baldi. | Hangus; jiran bawa baldi |
| 0:34 | Kali ketiga. Rupa dah sama. Bau dah sama. Tapi rasa, tak sama. | Dua pinggan serupa |
| 0:40 | “Mak sorok satu bahan, kan?” | "Mak sorok satu bahan, kan?" |
| 0:42 | “Datang esok. Pukul empat pagi.” | "Datang esok. Pukul empat pagi." |
| 0:45 | Pukul empat. Dapur dah menyala. | Pukul empat pagi, dapur menyala; Angah mengintai |
| 0:49 | “Ni untuk Along. Dia tak tahan pedas. Mak asingkan.” | Bahagian Along: tak pedas |
| 0:53 | “Ni untuk adik. Dia suka kuah lebih.” | Bahagian adik: kuah lebih |
| 0:56 | “Yang paling empuk ni, untuk Angah. Dari kecil, Angah kuat tersedak.” | Yang paling empuk untuk Angah; Angah kecil tersedak |
| 1:02 | Angah berhenti menulis. | Pen berhenti menulis |
| 1:04 | Dua puluh tahun, dia makan. Baru hari ni, dia nampak. | Dua puluh tahun dia makan |
| 1:09 | Pinggan mak, paling akhir. Tinggal kuah. | Pinggan mak: tinggal kuah |
| 1:13 | Ada orang tanya Nabi ﷺ: Siapa paling berhak, aku layan dengan baik? | Kubah hijau: siapa paling berhak |
| 1:20 | “Ibumu.” Kemudian siapa? “Ibumu.” Kemudian siapa? “Ibumu.” Kemudian, baru ayahmu. | Ibumu, tiga kali: demam, sahur, tunggu di pintu; kemudian ayah |
| 1:29 | Malam tu, Angah masak. Mak, duduk. | Angah masak, mak duduk |
| 1:33 | Rasa dia, masin sikit. | Masin sikit |
| 1:35 | Mak tambah, dua kali. | Mak tambah dua kali |
| 1:37 | Angah buka buku. Dia tulis, bahan terakhir. | Bahan terakhir |
| 1:41 | “Ingat orang, sebelum ingat diri.” | "Ingat orang, sebelum ingat diri." |
| 1:44 | Kalau mak kau masih ada, pergi dapur dia. Hari ni. | Pergi dapur dia, hari ni |
| 1:48 | Jangan tanya resipi je. Tanya. Mak dah makan? | "Mak dah makan?" |
| 1:53 | (penutup) | "Mak dah makan? Tanya dia." |

## Rujukan dan perkara untuk disemak

- "Ibumu" tiga kali, kemudian ayahmu: [Bukhari 5971](https://sunnah.com/bukhari:5971).
- "Bahan terakhir" dan "ingat orang sebelum ingat diri" ialah ayat skrip, **bukan lafaz hadis**.
- Rujukan di atas disemak melalui hasil carian sahaja; halamannya tidak dibuka satu per satu.
- Kata-kata watak dan ayat penutup ialah ayat skrip, **bukan lafaz hadis**.
- Nabi ﷺ tidak digambarkan.

Terjemahan diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd enjin
npm install && ./ambil-fon.sh        # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py 22 && python suara.py 22   # suara, masa perkataan, gerak mulut
(cd ../ep22-src && PYTHONPATH=../enjin python kesan.py)   # kesan bunyi
./bina.sh 22                         # gambar
./audio.sh 22                        # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh 22 nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
