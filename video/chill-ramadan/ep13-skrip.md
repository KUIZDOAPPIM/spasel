# Chill Ramadan · Episod 13: Hujan Ampunan

Video menegak 1080×1920, 30 fps, 66 saat. Ucapan asal daripada TikTok @ustaz.wadi.annuar digunakan penuh tanpa potong (54.9 saat) dan dianimasikan dalam 3D. Bunyi penutup TikTok selepas ucapan tidak digunakan.

| Fail | Kegunaan |
|---|---|
| `ep13-hujan-ampunan.mp4` | Versi utama, dengan lofi |
| `ep13-hujan-ampunan-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep13-suara.srt` | Sari kata berasingan |
| `ep13-src/` | Kod sumber |

## Jalan cerita

Ramadan digambarkan sebagai hujan cahaya. Comot pada baju ialah dosa, hujan ialah ampunan Allah, dan payung ialah lalai. Semua orang masuk dalam keadaan comot. Yang lain dibersihkan hujan, tetapi seorang pemuda berjalan 30 hari di bawah payung dan keluar dengan comot yang sama.

| Masa | Suara | Gambar |
|---|---|---|
| 0:00 | (pembuka) | Budak menadah tangan dalam hujan cahaya |
| 0:03 | Jibril kata, wahai Muhammad | Masjid berkubah hijau waktu malam, tiada sesiapa |
| 0:05 | sesiapa di kalangan umat kamu | Lima orang comot berjalan; "COMOT = DOSA KITA" |
| 0:07 | yang mendapat bulan Ramadan | Gerbang Ramadan, hujan cahaya di sebelah dalam |
| 0:11 | Allah bagi peluang untuk merasai Ramadan | Dua orang dibasuh hujan; pemuda membuka payung, "PAYUNG = LALAI" |
| 0:15 | Allah bagi peluang untuk duduk dalam Ramadan | Orang lain berdoa, pemuda main telefon di bawah payung |
| 0:18 | Tetapi dia tidak diampunkan dosa dia | Hujan mengalir di atas payung, comot kekal |
| 0:21 | Dia keluar dalam keadaan membawa dosa yang sama banyak | Keluar melalui gerbang Syawal, masih comot |
| 0:24 | golongan yang jauh daripada rahmat Allah | Berjalan seorang di tanah kering, hujan makin jauh di belakang |
| 0:27 | Nabi ﷺ kata, "Amin" | Masjid dan langit malam |
| 0:29 | Wahai Allah, perkenankan permintaan Jibril | Kamera naik ke bintang |
| 0:32 | Dua kekasih yang paling tinggi dalam alam ni | Empat orang mendongak dan berdoa |
| 0:36 | berdoa serentak | Pemuda tersentak |
| 0:38 | Ini yang bahaya, apabila seseorang itu | Penceramah; pemuda tertidur di bawah payung |
| 0:42 | diberikan kesempatan untuk berada dalam Ramadan | Orang kampung bermain hujan, dia lalu begitu sahaja |
| 0:45 | tetapi tidak sedikit pun mengurangkan dosa dia | Setitis pun ditepis; berdiri sebelah kawan yang sudah bersih |
| 0:50 | Dia keluar daripada Ramadan 30 hari | Kiraan Hari 1 hingga Hari 30 |
| 0:53 | membawa dosa yang sama banyak | Dua gambar: Hari 1 = Hari 30 |
| 0:55 | membawa maksiat yang sama banyak | Asap gelap mengekori dari belakang |
| 0:57 | Sikit pun tak kurang | Dia baru perasan baju sendiri |
| 0:58 | (penutup) | Dia menutup payung dan hujan membersihkannya: "Hujan ampunan masih turun. Tutup payung tu." |

## Rujukan dan perkara untuk disemak

- Kisah Nabi ﷺ mengaminkan doa Jibril di atas mimbar ada dalam [al-Adab al-Mufrad 644](https://sunnah.com/adab:644), daripada Jabir. Hasil carian menunjukkan [satu laman](https://www.thehouseofislam.com/hadiths/adab?n=644) menyenaraikannya sebagai sahih menurut al-Albani. Riwayat Abu Hurairah direkodkan juga oleh [Ibnu Khuzaymah dan Ibnu Hibban](https://islamqa.org/hanafi/hadithanswers/119759/the-three-curses-of-jibril-and-the-aamin-of-nabi-sallallahu-alayhi-wa-sallam/). Semakan ini dibuat melalui hasil carian, bukan dengan membuka halaman penuh, jadi mohon ustaz sahkan nombor dan darjatnya.
- Hadis itu menyebut tiga golongan. Klip ini hanya tentang satu, iaitu orang yang melalui Ramadan tetapi tidak diampunkan.
- "Dua kekasih yang paling tinggi", "dosa yang sama banyak" dan "sikit pun tak kurang" ialah huraian penceramah, bukan teks hadis.
- **Jibril dan Nabi ﷺ tidak digambarkan dalam apa-apa bentuk.** Masjid dan langit semasa ayat itu cuma latar.
- Hujan, comot dan payung ialah kiasan. Watak penceramah ialah ilustrasi umum, bukan potret.
- Ditambah pada ucapan asal: tajuk, kiasan hujan dan payung, label pada skrin, kiraan hari dan ayat penutup.
- Nama dalam kredit, "Ustaz Wadi Annuar", diambil daripada nama akaun TikTok. Betulkan jika suara itu milik orang lain.

Minta izin penceramah atau pemilik klip sebelum disiarkan.

## Bina semula

```bash
cd ep13-src
npm install && ./ambil-fon.sh                    # perlu fonttools
python sunting.py video-asal.mp4 model-spleeter  # asingkan suara daripada muzik
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
