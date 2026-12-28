# Chill Ramadan · Episod 16: Puasa Mulut, Puasa Jari

Video menegak 1080×1920, 30 fps, 128 saat, tentang orang yang berpuasa tapi jarinya laju menulis komen pedas. Skripnya ditulis khas dan suaranya sama dengan Episod 10, 11 dan 15: suara janaan komputer (Microsoft `ms-MY-OsmanNeural`), bukan tiruan mana-mana ustaz.

| Fail | Kegunaan |
|---|---|
| `ep16-puasa-mulut-puasa-jari.mp4` | Versi utama, dengan lofi |
| `ep16-puasa-mulut-puasa-jari-tanpa-muzik.mp4` | Suara, bunyi malam dan kesan bunyi sahaja |
| `ep16-suara.srt` | Sari kata berasingan |
| `ep16-src/` | Kod sumber |

## Jalan cerita

Seorang pemuda berpuasa, tapi dua ibu jarinya "berbuka" dengan komen pedas. Dalam gambar, komen pedas ialah cili dan komen baik ialah hati. Komennya sampai kepada seorang mak cik penjual kuih, yang membacanya seorang diri pada waktu malam. Pemuda itu memadam komennya, meminta maaf dan membeli kuih mak cik.

| Masa | Suara | Gambar |
|---|---|---|
| 0:03 | Tuan-tuan, perut dia puasa. Mulut dia puasa. | Pemuda pegang perut; menolak air dan kuih |
| 0:08 | Tapi jari dia, tengah berbuka. | Dua jari memakai napkin, makan cili |
| 0:11 | Pukul dua petang. Dia baring, buka telefon. | Pemuda berbaring |
| 0:15 | Nampak orang jual kuih. Dia komen. Mahalnya! Ni kuih, ke emas? | Gerai mak cik; komen ditaip, cili jatuh |
| 0:22 | Nampak orang cuba baju raya. Dia komen. Macam langsir rumah nenek aku. | Gadis dengan baju raya |
| 0:28 | Nampak budak mengaji. Tersangkut sikit. Dia komen lagi. | Budak dengan rehal; "Belajar dulu, baru rakam!" |
| 0:33 | Lepas tu, dia letak telefon. Aduh. Penatnya puasa. | Pemuda mengelap peluh |
| 0:39 | Penat apa. Jari dia yang penat. | Dua jari termengah-mengah |
| 0:43 | Tapi, di sebelah sana, ada seorang mak cik. | Gerai di depan rumah, waktu malam |
| 0:46 | Dari lepas Subuh, dia buat kuih tu. Malam tu, dia baca komen, sorang-sorang. | Dapur 6:30 pagi; telefon 10:40 malam |
| 0:53 | Nabi ﷺ pesan. Siapa yang tak tinggalkan kata-kata dusta, dan perbuatannya, Allah tak berhajat, dia tinggalkan makan dan minumnya. | Kubah hijau; cili keluar dari telefon; hidangan tak disentuh |
| 1:05 | Ada orang berpuasa, yang dia dapat, cuma lapar. | Pinggan kosong |
| 1:10 | Jadi, jari pun, kena puasa. Sebelum tekan hantar, berhenti sekejap. | Dua jari bersongkok; butang HANTAR |
| 1:16 | Tanya. Kalau orang tu duduk depan kita, sanggup tak, kita cakap macam ni? | Pemuda dan mak cik duduk berdepan |
| 1:22 | Malam tu, dia buka telefon semula. Dia padam satu. Padam dua. Padam tiga. | Komen pecah menjadi hati |
| 1:31 | Lepas tu, dia tulis yang baru. Mak cik, minta maaf. Kuih tu, ada lagi tak? | Mak cik membaca komen baharu dan tersenyum |
| 1:38 | Esoknya, waktu berbuka, kuih tu sampai. Ada nota kecil. | Sekeluarga berbuka; kotak kuih |
| 1:44 | Terima kasih, nak. Hari ni, kuih mak cik habis. | Tulisan pada nota |
| 1:49 | Satu komen, boleh buat orang menangis. Satu komen juga, boleh buat orang senyum. | Mak cik menangis; mak cik senyum, dulang kosong |
| 1:56 | Esok, kalau jari kita lapar, suruh dia puasa sekali. | Satu jari nak ambil cili, satu lagi menahan |
| 2:01 | (penutup) | "Taip yang baik, atau simpan saja." |

## Rujukan dan perkara untuk disemak

- Kata-kata dusta dan puasa: [Bukhari 1903](https://sunnah.com/bukhari:1903), daripada Abu Hurairah. Lihat juga [Bukhari 6057](https://sunnah.com/bukhari:6057). Istilah asalnya *qawl az-zur*. Video ini mengaitkannya dengan komen yang menyakitkan orang; mohon ustaz semak kaitan ini.
- "Ada orang berpuasa, yang dia dapat, cuma lapar": [Ibnu Majah 1690](https://sunnah.com/ibnmajah:1690). Dinilai hasan dalam edisi Darussalam; penilaian ulama lain berbeza sedikit.
- "Allah tak berhajat" ialah peringatan tentang pahala dan tujuan puasa. Ia bukan suruhan berhenti berpuasa ([huraian](https://dorar.net/en/ahadith/668)).
- Rujukan di atas disemak melalui hasil carian sahaja; halamannya tidak dibuka satu per satu.
- Nabi ﷺ tidak digambarkan. Bahagian hadis hanya menunjukkan masjid dan langit.
- Semua watak, komen dan gerai ialah rekaan.

Terjemahan hadis diringkaskan untuk pertuturan. Sila semak dengan ustaz sebelum disiarkan.

## Bina semula

```bash
cd ep16-src
npm install && ./ambil-fon.sh                    # perlu fonttools
pip install edge-tts numpy scipy
python jana_suara.py klip && python suara.py klip # suara, masa perkataan, gerak mulut
python kesan.py                                  # ketikan, hantar, cili, padam, loceng
./bina.sh                                        # gambar, 3 proses serentak
./audio.sh                                       # dua campuran audio dan dua MP4
```

Pratonton: `./grid.sh nama 3,20,45`. Fon Fraunces, Quicksand dan Amiri: lesen OFL.
