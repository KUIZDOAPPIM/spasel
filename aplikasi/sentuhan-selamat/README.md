# Saya Tahu Sentuhan Selamat!

Video animasi 3D interaktif **Transisi Tahun 1**, **Bahasa Melayu**, tema *Saya Sihat, Saya Selamat* (muka surat 55). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/sentuhan-selamat/`.

## Versi video

`output/sentuhan-selamat.mp4` ialah versi tayangan 1920×1080 (8 minit 2 saat). Enam situasi dan lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pengenalan | Kita belajar menjaga badan kita |
| Butang hijau dan merah | **Letak butang** pada gambar: hijau boleh disentuh, merah tidak boleh disentuh |
| Jadual sentuhan | Lengkapkan jadual: rambut, tangan, pipi; dada, perut |
| Enam situasi | Lihat enam situasi dan kata “Tidak!” |
| Jerit, lari, beritahu | Susun tiga tindakan; pilih tindakan bagi **6 situasi** |
| Cabaran minda | **5 soalan** A, B, C |
| Penutup | *Badan saya, milik saya!* |

### Semakan guru

- Semua watak berpakaian lengkap. Situasi ditunjukkan dengan ikon dan watak bidak tanpa wajah.
- Gunakan nada yang tenang dan positif. Tegaskan bahawa murid tidak bersalah.
- Jelaskan bahawa ibu bapa atau doktor mungkin perlu membantu untuk kebersihan dan rawatan. Murid juga boleh menolak sentuhan pada rambut, tangan atau pipi.
- Jika murid menceritakan pengalaman yang membimbangkan, ikut prosedur perlindungan murid di sekolah. Talian Kasih: 15999.
- Maksud anggota sulit, senarai orang dewasa yang dipercayai, aktiviti susun dan soalan cabaran ialah tambahan kepada arahan buku teks. Ayat situasi diringkaskan dan dilembutkan.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../sentuhan-selamat/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs sentuhan-selamat --satu ../sentuhan-selamat/index.html
```
