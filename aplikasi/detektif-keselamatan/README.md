# Detektif Keselamatan

Video animasi 3D interaktif **Transisi Tahun 1**, **Pendidikan Moral**, tema *Saya Sihat, Saya Selamat* (muka surat 59). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/detektif-keselamatan/`.

## Versi video

`output/detektif-keselamatan.mp4` ialah versi tayangan 1920×1080 (7 minit 58 saat). Soalan simbol, siasatan gambar, pilihan tindakan dan lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pengenalan | Kenal Detektif Keselamatan |
| Simbol keselamatan | Cari simbol dan maksudnya; padankan, kemudian teka **3 simbol** |
| Situasi bahaya | **Siasat**: cari lima situasi bahaya pada gambar pekan |
| Tindakan yang betul | Pilih perbuatan yang selamat (**3 soalan**); nilai bertanggungjawab, prihatin dan mematuhi peraturan |
| Dapatkan bantuan | Beritahu orang dewasa; **telefon latihan** 999 |
| Poster keselamatan | Pilih simbol, pesanan dan warna; **simpan gambar** untuk dicetak |
| Cabaran detektif | **5 soalan** A, B, C |
| Penutup | Jadi detektif keselamatan setiap hari |

### Semakan guru

- Telefon latihan tidak membuat panggilan sebenar. Tegaskan bahawa 999 hanya untuk kecemasan sebenar.
- Jawapan siasatan: pencawang elektrik, tong bahan kimia, berlari di laluan basah, kolam yang dalam dan bola di jalan raya.
- Nombor 999, latihan telefon, simbol tambahan dan soalan cabaran ialah tambahan kepada arahan buku teks.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../detektif-keselamatan/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs detektif-keselamatan --satu ../detektif-keselamatan/index.html
```
