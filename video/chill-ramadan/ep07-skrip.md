# Chill Ramadan · Episod 07: Kata Baik, Kata Maaf

Video menegak 1080×1920, 30 fps, 94 saat. Ucapan asal daripada TikTok @ini.tentangkitaa digunakan penuh tanpa potong (83 saat) dan dianimasikan dalam 3D.

| Fail | Kegunaan |
|---|---|
| `ep07-kata-baik-kata-maaf.mp4` | Versi utama, dengan lofi (perlahan semasa petikan ayat disebut) |
| `ep07-kata-baik-kata-maaf-tanpa-muzik.mp4` | Suara dan bunyi malam sahaja |
| `ep07-suara.srt` | Sari kata berasingan |
| `ep07-src/` | Kod sumber |

## Jalan cerita

Kata-kata boleh dilihat dalam dunia ini. Kata baik menjadi belon kata yang bercahaya, kata kasar menjadi belon gelap berduri. Seorang pemuda yang mulutnya kasar belajar menukar ucapannya, kemudian memaafkan jiran yang selalu menyakitinya.

| Masa | Suara | Gambar |
|---|---|---|
| 0:00 | (pembuka) | Taman kata pada waktu malam |
| 0:03 | Kata Allah dalam juzuk yang ketiga | Penceramah dan anak-anak di surau |
| 0:05 | ada perbuatan yang lebih baik daripada bersedekah | Neraca: tabung sedekah dan tanda soal |
| 0:09 | Ha, macam mana tu? | Dua anak kehairanan |
| 0:10 | Bulan Ramadan sering kali kita kaitkan | Anak-anak berjalan di kampung |
| 0:12 | dengan bagaimana sedekah adalah amalan yang terbaik | Syiling masuk ke tabung sedekah |
| 0:15 | dan perlu dibanyakkan dalam bulan Ramadan | Berkongsi makanan di halaman |
| 0:17 | Tetapi menariknya, melalui juzuk yang ketiga | Penceramah |
| 0:20 | Allah kata lebih baik daripada sedekah itu | Memberi makanan sambil menengking; ayat 2:263 pada skrin |
| 0:24 | ada dua perkara | Dua tapak: kata baik dan hati |
| 0:25 | Yang pertama adalah قَوْلٌ مَّعْرُوفٌ, iaitu kata-kata yang baik | Tapak 1, kemudian dua kawan bertegur sapa |
| 0:29 | dan yang kedua adalah وَمَغْفِرَةٌ, maksudnya pemberian maaf | Tapak 2, kemudian dua kawan bermaafan |
| 0:36 | Jadi bulan Ramadan yang penuh dengan kemuliaan ini | Berjalan bersama ke masjid |
| 0:39 | kita perlu memperbanyakkan kata-kata yang baik | Belon kata baik muncul satu demi satu |
| 0:44 | Kalau katalah mulut kita tu tak lekang daripada… | Belon berduri keluar di bandar |
| 0:47 | (perkataan kasar) | Ditulis `#@%!`; anak-anak menutup telinga |
| 0:49 | ataupun banyak lagi perkataan lain yang agak kasar | Belon berduri jatuh di kelilingnya, dia tersedar |
| 0:54 | inilah bulan untuk sama-sama kita memperbaiki ucapan kita | Belon berduri bertukar menjadi "Alhamdulillah" |
| 0:59 | yang lagi penting adalah kita memberi kata maaf | Bola duri bertukar menjadi bunga |
| 1:02 | kepada orang yang menyakiti kita | Bunga dihulurkan |
| 1:04 | Kata Rasul sallallahu alaihi wasallam, ada dua perkara yang amat dicintai | Masjid, kemudian dua lentera menyala |
| 1:09 | dalam diri kita: kebijaksanaan | "Fikir dulu…" sebelum bercakap |
| 1:13 | dan yang kedua adalah kemurahan | Memberi makanan dengan senyuman |
| 1:15 | Mudah-mudahan juzuk yang ketiga membantu kita untuk lebih berlapang dada | Mushaf bercahaya, dada dilapangkan |
| 1:19 | dengan orang yang sering kali menyakiti kita | Jiran marah, kata kasarnya menjadi rama-rama |
| 1:22 | dengan kata maaf dan mengeluarkan perkataan yang baik kepada mereka | Memaafkan dan bersalaman |
| 1:26 | (penutup) | "Siapa yang kita maafkan malam ini?" dan kredit |

## Rujukan dan perkara untuk disemak

- Ayat: sebahagian daripada [surah al-Baqarah 2:263](https://quran.com/2:263), قَوْلٌ مَّعْرُوفٌ وَمَغْفِرَةٌ خَيْرٌ مِّن صَدَقَةٍ يَتْبَعُهَآ أَذًى. Ayat ini membandingkan kata baik dan maaf dengan sedekah **yang diiringi perbuatan yang menyakiti**, bukan dengan semua sedekah. Penceramah menyebutnya secara ringkas, jadi bahagian itu ditambah pada skrin bersama terjemahan ringkas.
- Hadis: penceramah menyebut "kebijaksanaan" dan "kemurahan". Hadis yang paling hampir ialah sabda Nabi kepada al-Ashajj Abdul Qays tentang dua sifat yang Allah cintai, الْحِلْمُ وَالْأَنَاةُ ([Sahih Muslim 17](https://hadeethenc.com/en/browse/hadith/5800)), yang biasanya diterjemah sebagai santun atau sabar, dan tidak tergesa-gesa. "Kemurahan" tidak sama dengan الأناة. Kapsyen mengekalkan kata-kata penceramah tanpa nombor hadis.
- Pada 0:47 penceramah mengeja satu perkataan kasar huruf demi huruf sebagai contoh. Suaranya dikekalkan, tetapi pada skrin dan sari kata ditulis `#@%!`.
- Ditambah pada ucapan asal: tajuk, belon kata, watak jiran, terjemahan ringkas ayat dan soalan penutup.

Sila semak dengan ustaz, dan minta izin pemilik suara sebelum disiarkan.

## Bina semula

```bash
cd ep07-src
npm install && ./ambil-fon.sh      # perlu fonttools
python sunting.py video-asal.mp4   # suara; perlu numpy, scipy, pyrnnoise
./bina.sh                          # gambar, 3 proses serentak
./audio.sh                         # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
