# Chill Ramadan · Episod 03: Firaun Dalam Diri

Video menegak 1080×1920, 30 fps, 75 saat (1:15). Intipati video TikTok @izzharnazri (2:14) diringkaskan dengan petikan suara asal, mengikut susunan ayat asal, dan dianimasikan dalam 3D.

| Fail | Kegunaan |
|---|---|
| `ep03-firaun-dalam-diri.mp4` | Versi utama, dengan lofi |
| `ep03-firaun-dalam-diri-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep03-suara.srt` | Sari kata berasingan |
| `ep03-src/` | Kod sumber |

## Jalan cerita

| Masa | Suara | Gambar |
|---|---|---|
| 0:00 | (pembuka) | Tajuk di hadapan kuil dan piramid waktu malam |
| 0:03 | Pernah terfikir tak, dalam sejarah manusia yang panjang ni | Penceramah dan kanak-kanak di surau |
| 0:06 | kenapa Firaun berani sebut dan mengaku "Ana rabbukumul a'la", aku adalah tuhan kamu yang paling tinggi | Istana emas; Firaun di atas takhta, rakyat tunduk |
| 0:14 | Rupanya Firaun ni, seumur hidup dia tak pernah sakit, walaupun pening kepala | Firaun bersandar, dikipas dua pembantu |
| 0:20 | dan dia tak pernah pun rasa lapar; hidup dia terlalu selesa, terlalu kenyang | Hidangan penuh di hadapan Firaun |
| 0:26 | perut manusia ni, kalau sentiasa penuh, ego akan membuak-buak | Perut membesar, kemudian kepala dan mahkota mengembang |
| 0:32 | Tapi cuba kita bandingkan dengan kekasih Allah, Rasulullah S.A.W. | Masjid berkubah hijau (tiada gambaran manusia) |
| 0:37 | Dalam Perang Khandaq, saat baginda menggali parit | Parit dengan cangkul, penyodok dan bakul tanah |
| 0:41 | sahabat nampak Nabi selak baju, dan ada dua ketul batu terikat dekat perut baginda | Dua ketul batu dililit kain |
| 0:46 | Kenapa? Sebab nak tahan lapar yang amat sangat | Mangkuk hampir kosong dengan tiga biji tamar |
| 0:50 | Tapi baginda memilih untuk lapar | Bayu cahaya di atas masjid |
| 0:53 | Sebab tu Allah syariatkan puasa, bukan untuk seksa kita ni tak makan | Keluarga menunggu berbuka |
| 0:59 | tapi Allah nak matikan Firaun dalam diri kita tu | Bayang Firaun di dinding hancur menjadi debu emas |
| 1:03 | Hati yang kenyang, dia susah nak menangis | Seorang diri dengan makanan bertimbun |
| 1:05 | tapi hati yang lapar, doanya menembus langit | Anak kecil berdoa; cahaya naik ke langit |
| 1:10 | (penutup) | "Puasa mendidik sifat kehambaan" dan kredit |

## Rujukan dan perkara untuk disemak

- "Ana rabbukumul a'la": Surah An-Nazi'at, 79:24.
- Batu diikat di perut semasa menggali Khandaq: Sahih al-Bukhari 4101 (Jabir r.a.). Riwayat ini menyebut batu, bukan dua ketul.
- Dua ketul batu: Jami' at-Tirmizi 2371 (Abu Talhah r.a.). Penilaian ulama hadis tentang riwayat ini berbeza.
- Firaun tidak pernah sakit atau pening kepala: kisah yang dinukilkan dalam kitab dengan lafaz "dikatakan", tanpa sanad yang kami jumpa. Video melabelnya "Kisah yang dinukilkan dalam kitab".

Tulisan Arab dan rujukan ditambah pada ceramah asal. Sila semak dengan ustaz, dan minta izin pemilik suara sebelum disiarkan.

## Bina semula

```bash
cd ep03-src
npm install && ./ambil-fon.sh          # perlu fonttools
python sunting.py video-asal.mp4       # petikan suara; perlu numpy, scipy, pyrnnoise
./bina.sh                              # gambar, 3 proses serentak
./audio.sh                             # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
