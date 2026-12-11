# Skrip Suara – Panduan Lengkap Berkhatan (2 min 11 s)

Narator: lelaki matang, nada tenang dan profesional, Bahasa Melayu Malaysia. Masa di bawah sepadan dengan sari kata dalam `berkhatan-2-minit.srt`; rakam setiap baris dalam tempoh yang diberi, kemudian gabungkan dengan video (muzik latar sudah sedia, kira-kira −19 dB purata, jadi suara boleh diletakkan terus di atasnya).

Cadangan arahan ffmpeg selepas rakaman (`narator.wav`):

```
ffmpeg -i berkhatan-2-minit.mp4 -i narator.wav -filter_complex "[0:a]volume=0.45[m];[m][1:a]amix=inputs=2:duration=first[a]" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k berkhatan-2-minit-suara.mp4
```


## BABAK 1 – Pembukaan sinematik

- `00:00:00.600 --> 00:00:04.200` — Berkhatan merupakan satu amalan yang sangat dekat dengan masyarakat kita.
- `00:00:04.200 --> 00:00:07.800` — Mari kenali kaedah, persediaan dan penjagaan yang betul supaya pengalaman ini lebih selamat dan tenang.

## BABAK 2 – Apa itu berkhatan?

- `00:00:08.400 --> 00:00:13.400` — Berkhatan (circumcision) ialah prosedur membuang kulup, iaitu kulit yang menutupi glans atau kepala zakar.
- `00:00:13.400 --> 00:00:18.600` — Teknik bagi kanak-kanak dan dewasa berbeza, dan pemeriksaan doktor perlu dibuat sebelum prosedur.

## BABAK 3 – Kenali kaedah berkhatan

- `00:00:19.200 --> 00:00:21.400` — Mari kenali tujuh kaedah berkhatan.
- `00:00:21.400 --> 00:00:26.600` — Dorsal slit: kaedah konvensional. Kulup dibelah di bahagian atas, dibuang, kemudian dijahit.
- `00:00:26.600 --> 00:00:31.800` — Sleeve resection: jalur kulit di antara dua garisan lilitan dibuang, kemudian dijahit.
- `00:00:31.800 --> 00:00:37.000` — Forceps-guided: kulup dipegang dengan forceps sebagai panduan sebelum dibuang dan dijahit.
- `00:00:37.000 --> 00:00:42.200` — Teknik clamp seperti SmartKlamp dan Alisklamp: alat pengapit dipakai beberapa hari, biasanya tanpa jahitan.
- `00:00:42.200 --> 00:00:47.400` — Plastibell: cincin plastik yang tertanggal sendiri selepas beberapa hari, lazimnya untuk bayi dan kanak-kanak kecil.
- `00:00:47.400 --> 00:00:52.600` — Sutureless: gam tisu perubatan menggantikan jahitan untuk merapatkan luka, bagi kes terpilih sahaja.
- `00:00:52.600 --> 00:00:57.800` — Diathermy: arus elektrik untuk memotong atau mengawal pendarahan. Diathermy bukan laser.
- `00:00:57.800 --> 00:01:01.000` — Tiada satu kaedah terbaik untuk semua. Doktor akan menentukan kaedah yang sesuai.

## BABAK 4 – Persediaan sebelum bersunat

- `00:01:01.400 --> 00:01:06.400` — Sebelum bersunat, dapatkan pemeriksaan doktor dan maklumkan sejarah alahan, masalah pendarahan serta ubat-ubatan.
- `00:01:06.400 --> 00:01:11.600` — Kanak-kanak dengan hypospadias, buried penis atau gangguan pembekuan darah mungkin perlu dinilai pakar di hospital.

## BABAK 5 – Semasa prosedur

- `00:01:12.400 --> 00:01:19.600` — Di klinik: pendaftaran, pemeriksaan akhir, persetujuan penjaga, anestesia, prosedur oleh pengamal terlatih, pemerhatian dan arahan penjagaan.

## BABAK 6 – Tips penjagaan selepas bersunat

- `00:01:20.400 --> 00:01:25.600` — Selepas bersunat, ikut arahan klinik, basuh tangan sebelum menyentuh, pakai pakaian longgar dan ambil ubat seperti diarahkan.
- `00:01:25.600 --> 00:01:30.600` — Minum air secukupnya, makan berkhasiat dan elakkan aktiviti lasak. Tempoh pemulihan berbeza bagi setiap anak.

## BABAK 7 – Makanan yang membantu pemulihan

- `00:01:31.400 --> 00:01:37.600` — Protein, vitamin dan air yang cukup menyokong pemulihan, namun tiada makanan yang menyembuhkan luka serta-merta.

## BABAK 8 – Mitos vs fakta

- `00:01:38.400 --> 00:01:44.000` — Mitos atau fakta? Tiada kaedah yang pasti tidak sakit, dan setiap prosedur, termasuk yang dipanggil "laser", ada risikonya.
- `00:01:44.000 --> 00:01:49.600` — Tempoh sembuh berbeza, pemeriksaan doktor tetap penting, dan aktiviti lasak perlu ditangguhkan.

## BABAK 9 – Tanda-tanda bahaya

- `00:01:50.400 --> 00:01:57.600` — Dapatkan rawatan segera jika berlaku pendarahan berterusan, demam, nanah, bengkak atau sakit yang bertambah, atau sukar membuang air kecil.

## BABAK 10 – Penutup

- `00:01:58.400 --> 00:02:02.600` — Pastikan prosedur dilakukan oleh pengamal terlatih, melalui pemeriksaan yang betul dan disusuli penjagaan yang sempurna.
- `00:02:02.600 --> 00:02:05.400` — Bersunat dengan ilmu, pulih dengan penjagaan.

## Rujukan (dipaparkan 2:05–2:11, tanpa narasi)

1. Kementerian Kesihatan Malaysia (KKM) — Garis Panduan Berkhatan Teknik Dorsal Slit.
2. World Health Organization (WHO) — Manual for Male Circumcision under Local Anaesthesia.
3. NHS (United Kingdom) — Circumcision in boys.
4. Cambridge University Hospitals NHS Foundation Trust — Circumcision in boys (maklumat pesakit).
