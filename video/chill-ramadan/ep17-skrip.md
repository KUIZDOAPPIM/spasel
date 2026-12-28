# Chill Ramadan · Episod 17: Malam Raya

Video menegak 1080×1920, 30 fps, 141 saat, tentang malam raya di sebuah rumah yang bising, dan jiran sebelah yang duduk seorang diri. Skripnya ditulis khas dan suaranya sama dengan Episod 10, 11, 15 dan 16: suara janaan komputer (Microsoft `ms-MY-OsmanNeural`), bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep17-malam-raya.mp4` | Versi utama, dengan lofi |
| `ep17-malam-raya-tanpa-muzik.mp4` | Suara, bunyi malam dan kesan bunyi sahaja |
| `ep17-suara.srt` | Sari kata berasingan |
| `ep17-src/` | Kod sumber |

## Jalan cerita

Mak susun lima pinggan, satu untuk Along. Along kerja malam di klinik dan tak dapat balik. Dari tingkap, adik nampak rumah sebelah ada satu pelita saja: rumah Tok Wan, yang anaknya jauh. Mak jemput Tok Wan makan, dan pinggan Along ada orang guna.

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Malam raya. Rumah ni, bising. | Angah cari songkok, adik dan kucing berlari |
| 0:07 | Ayah pasang langsir. Terbalik. | Pasu bunga pada langsir tergantung ke bawah |
| 0:10 | Angah cari songkok. Songkok, kucing dah duduk. | Kucing dalam songkok |
| 0:14 | Adik dah pakai baju raya. Raya, esok. | Adik bergaya; "9:15 MALAM" |
| 0:18 | Mak tanya dari dapur. Zakat fitrah, dah bayar? Ayah diam. Lepas tu, ayah lari. | Ayah berpeluh, kemudian lari keluar rumah |
| 0:26 | Mak susun pinggan. Satu, dua, tiga, empat, lima. Yang satu tu, untuk Along. | Lima pinggan; tag nama "Along" |
| 0:35 | Telefon bunyi. Mak. Along kerja malam ni. Tak dapat balik. | Along di klinik |
| 0:41 | Tak apa, nak. Kerja elok-elok. | Mak senyum, kemudian senyumnya hilang |
| 0:46 | Mak letak telefon. Mak kacau rendang. Lama. Asap ni pedih mata, katanya. | Mak mengesat air mata |
| 0:54 | Masa tu, takbir bergema, dari surau. | Kampung dan surau; اللهُ أَكْبَرُ |
| 0:58 | Allah suruh, cukupkan bilangan puasa, dan besarkan Dia. | Bertakbir di surau |
| 1:02 | Rumah yang bising tu, tiba-tiba senyap. | Semua berdiri diam |
| 1:05 | Adik tengok luar tingkap. Rumah sebelah, ada satu pelita saja. Siapa duduk situ, mak? | Rumah gelap dengan satu pelita |
| 1:13 | Tok Wan. Anak dia jauh. Dia sorang-sorang. | Tok Wan dengan gambar anak-anaknya |
| 1:18 | Nabi ﷺ pesan. Bukan orang beriman, yang dia kenyang, tapi jiran sebelah dia, lapar. | Kubah hijau; dua rumah dipisahkan satu dinding |
| 1:28 | Kadang-kadang, jiran kita, bukan lapar nasi. Dia lapar kawan. | Dua cawan teh, satu tempat duduk kosong |
| 1:34 | Mak pandang pinggan Along. Mak bangun. Tok Wan. Jom, makan rumah kami. | Mak dan adik di rumah Tok Wan |
| 1:42 | Tok Wan tak jawab. Dia cuma, cari kopiah dia. | Tok Wan memakai kopiah |
| 1:47 | Malam tu, pinggan Along, ada orang guna. | Makan bersama |
| 1:50 | Telefon bunyi lagi. Mak, siapa duduk tempat Along tu? Ni Tok Wan. Dia tolong jaga tempat kau. | Panggilan video |
| 1:59 | Ramadan dah pergi. Tapi yang baik tu, jangan bagi ikut sekali. | Cahaya naik ke langit, satu tinggal di tangan adik |
| 2:05 | Esok, sebelum pakai baju baru, tengok kiri, tengok kanan. | Adik menoleh ke kiri dan kanan |
| 2:10 | Mana tahu, ada pelita, yang menyala sorang-sorang. | Adik letak pelita kedua di sebelah pelita Tok Wan |
| 2:14 | (penutup) | "Selamat Hari Raya, maaf zahir dan batin." |

## Rujukan dan perkara untuk disemak

- Cukupkan bilangan puasa dan besarkan Allah: [al-Baqarah 2:185](https://quran.com/al-baqarah/185/tafsirs). Beberapa ulama mengaitkan ayat ini dengan takbir hari raya ([petikan](https://islaam.net/?p=669)). Waktu mula takbir berbeza antara mazhab; video ini menunjukkan takbir selepas masuk malam raya ([bacaan](https://islamqa.info/en/48969)).
- Jiran yang lapar: [al-Adab al-Mufrad 112](https://sunnah.com/adab:112), daripada Ibnu Abbas, dinilai sahih oleh al-Albani. "Bukan orang beriman" lazimnya dihuraikan sebagai iman yang tidak sempurna, bukan terkeluar daripada Islam; mohon ustaz sahkan.
- "Bukan lapar nasi. Dia lapar kawan" ialah kata-kata skrip ini, **bukan hadis**.
- Zakat fitrah ditunaikan sebelum solat hari raya: [Bukhari 1503](https://sunnah.com/bukhari:1503), [Bukhari 1509](https://sunnah.com/bukhari:1509). Adegan ayah berlari hanya gurauan; elok dibayar lebih awal.
- Rujukan di atas disemak melalui hasil carian sahaja; halamannya tidak dibuka satu per satu.
- Nabi ﷺ tidak digambarkan. Bahagian hadis hanya menunjukkan masjid dan langit.
- Semua watak dan klinik ialah rekaan.

Terjemahan ayat dan hadis diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd ep17-src
npm install && ./ambil-fon.sh                    # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py klip && python suara.py klip # suara, masa perkataan, gerak mulut
python kesan.py                                  # langsir, kucing, pinggan, telefon, rendang, loceng
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
