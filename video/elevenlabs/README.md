# Skrip ElevenLabs – Panduan Lengkap Berkhatan

Video: `../berkhatan-2-minit.mp4` (2:11). Narasi: 24 baris, kira-kira 2 minit.

## Tetapan yang disyorkan

| Tetapan | Nilai |
|---|---|
| Model | **Eleven Multilingual v2** (menyokong Bahasa Melayu dan tag `<break>`) |
| Suara | Lelaki matang, tenang dan profesional. Pilih suara yang menyebut BM dengan baik di Voice Library (cari "Malay" atau "documentary narrator") |
| Stability | 50–60% |
| Similarity | 75% |
| Style exaggeration | 0–15% |
| Speaker boost | Hidup |
| Speed | 0.95–1.0 |
| Format muat turun | MP3 44.1 kHz 128 kbps atau WAV |

## Cara A – Tampal sekali (paling mudah)

Salin keseluruhan `skrip-penuh-elevenlabs.txt` ke Text to Speech dan jana sekali. Tag `<break time="…" />` memberi jeda antara baris dan babak. Masanya hanya anggaran, jadi suara mungkin tidak tepat dengan sari kata pada beberapa saat.

## Cara B – Satu baris satu klip (selari dengan sari kata)

1. Jana setiap fail dalam folder `baris/` (01–24) dengan suara dan tetapan yang sama.
2. Simpan hasilnya sebagai `01.mp3` hingga `24.mp3` dalam folder `audio/` (di sebelah skrip ini).
3. Jalankan `bash gabung.sh`. Skrip akan meletakkan setiap klip pada masa mulanya, mencampurkannya dengan muzik latar dan menghasilkan `../berkhatan-2-minit-suara.mp4`.
4. Skrip juga memberi amaran jika ada klip yang lebih panjang daripada slotnya. Jana semula klip itu dengan Speed 1.05–1.1.

## Skrip penuh mengikut babak


### BABAK 1 – Pembukaan

**01** `[0:00.6–0:04.2]` (3.6 s)  
Berkhatan merupakan satu amalan, yang sangat dekat dengan masyarakat kita.  
**02** `[0:04.2–0:07.8]` (3.6 s)  
Mari kenali kaedah, persediaan dan penjagaan yang betul, supaya pengalaman ini lebih selamat dan tenang.  

### BABAK 2 – Apa Itu Berkhatan?

**03** `[0:08.4–0:13.4]` (5.0 s)  
Berkhatan, atau circumcision, ialah prosedur membuang kulup, iaitu kulit yang menutupi glans, atau kepala zakar.  
**04** `[0:13.4–0:18.6]` (5.2 s)  
Teknik bagi kanak-kanak dan dewasa berbeza, dan pemeriksaan doktor perlu dibuat sebelum prosedur.  

### BABAK 3 – Kenali Kaedah Berkhatan

**05** `[0:19.2–0:21.4]` (2.2 s)  
Mari kenali tujuh kaedah berkhatan.  
**06** `[0:21.4–0:26.6]` (5.2 s)  
Dorsal slit. Kaedah konvensional. Kulup dibelah di bahagian atas, dibuang, kemudian dijahit.  
**07** `[0:26.6–0:31.8]` (5.2 s)  
Sleeve resection. Jalur kulit di antara dua garisan lilitan dibuang, kemudian dijahit.  
**08** `[0:31.8–0:37.0]` (5.2 s)  
Forceps guided. Kulup dipegang dengan forceps sebagai panduan, sebelum dibuang dan dijahit.  
**09** `[0:37.0–0:42.2]` (5.2 s)  
Teknik clamp, seperti Smart Klamp dan Alis Klamp. Alat pengapit dipakai beberapa hari, biasanya tanpa jahitan.  
**10** `[0:42.2–0:47.4]` (5.2 s)  
Plastibell. Cincin plastik yang tertanggal sendiri selepas beberapa hari, lazimnya untuk bayi dan kanak-kanak kecil.  
**11** `[0:47.4–0:52.6]` (5.2 s)  
Sutureless. Gam tisu perubatan menggantikan jahitan untuk merapatkan luka, bagi kes terpilih sahaja.  
**12** `[0:52.6–0:57.8]` (5.2 s)  
Diathermy. Arus elektrik untuk memotong atau mengawal pendarahan. Diathermy bukan laser.  
**13** `[0:57.8–1:01.0]` (3.2 s)  
Tiada satu kaedah terbaik untuk semua. Doktor akan menentukan kaedah yang sesuai.  

### BABAK 4 – Persediaan Sebelum Bersunat

**14** `[1:01.4–1:06.4]` (5.0 s)  
Sebelum bersunat, dapatkan pemeriksaan doktor, dan maklumkan sejarah alahan, masalah pendarahan, serta ubat-ubatan.  
**15** `[1:06.4–1:11.6]` (5.2 s)  
Kanak-kanak dengan hypospadias, buried penis, atau gangguan pembekuan darah, mungkin perlu dinilai pakar di hospital.  

### BABAK 5 – Semasa Prosedur

**16** `[1:12.4–1:19.6]` (7.2 s)  
Di klinik: pendaftaran, pemeriksaan akhir, persetujuan penjaga, anestesia, prosedur oleh pengamal terlatih, pemerhatian, dan arahan penjagaan.  

### BABAK 6 – Tips Penjagaan Selepas Bersunat

**17** `[1:20.4–1:25.6]` (5.2 s)  
Selepas bersunat, ikut arahan klinik, basuh tangan sebelum menyentuh, pakai pakaian longgar, dan ambil ubat seperti diarahkan.  
**18** `[1:25.6–1:30.6]` (5.0 s)  
Minum air secukupnya, makan berkhasiat, dan elakkan aktiviti lasak. Tempoh pemulihan berbeza bagi setiap anak.  

### BABAK 7 – Makanan Yang Membantu Pemulihan

**19** `[1:31.4–1:37.6]` (6.2 s)  
Protein, vitamin dan air yang cukup menyokong pemulihan, namun tiada makanan yang menyembuhkan luka serta-merta.  

### BABAK 8 – Mitos vs Fakta

**20** `[1:38.4–1:44.0]` (5.6 s)  
Mitos atau fakta? Tiada kaedah yang pasti tidak sakit, dan setiap prosedur, termasuk yang dipanggil laser, ada risikonya.  
**21** `[1:44.0–1:49.6]` (5.6 s)  
Tempoh sembuh berbeza, pemeriksaan doktor tetap penting, dan aktiviti lasak perlu ditangguhkan.  

### BABAK 9 – Tanda-Tanda Bahaya

**22** `[1:50.4–1:57.6]` (7.2 s)  
Dapatkan rawatan segera jika berlaku pendarahan berterusan, demam, nanah, bengkak atau sakit yang bertambah, atau sukar membuang air kecil.  

### BABAK 10 – Penutup

**23** `[1:58.4–2:02.6]` (4.2 s)  
Pastikan prosedur dilakukan oleh pengamal terlatih, melalui pemeriksaan yang betul, dan disusuli penjagaan yang sempurna.  
**24** `[2:02.6–2:05.4]` (2.8 s)  
Bersunat dengan ilmu, pulih dengan penjagaan.  

*[2:05–2:11: skrin rujukan, tiada narasi]*

## Jika sebutan kurang tepat

Gantikan istilah dengan ejaan bunyi di bawah, dalam fail `baris/` yang berkaitan sahaja:

| Asal | Alternatif ejaan bunyi |
|---|---|
| circumcision | ser-kum-si-syen |
| glans | glens |
| Dorsal slit | Dor-sel slit |
| Sleeve resection | Sliv ri-sek-syen |
| Forceps guided | For-seps gai-ded |
| Smart Klamp, Alis Klamp | Smart Klemp, A-lis Klemp |
| Plastibell | Plas-ti-bel |
| Sutureless | Su-cer-les |
| Diathermy | Dai-a-ther-mi |
| hypospadias | hai-po-spei-di-as |
| buried penis | be-rid pi-nis |
