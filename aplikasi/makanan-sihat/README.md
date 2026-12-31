# Jom Pilih Makanan Sihat! & Jom Cipta Resipi

Video animasi 3D interaktif **Transisi Tahun Satu**, **Bahasa Melayu**, tema *Saya Sihat, Saya Selamat* (muka surat 48). **BERSAMA CIKGU SYAZONE**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/makanan-sihat/`.

## Versi video

`output/makanan-sihat.mp4` ialah versi tayangan 1920×1080 (9 minit 49 saat). Soalan YA atau TIDAK, contoh resipi *Sandwich Pelangi* dan lima soalan sudah dimasukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Dunia makanan sihat | Danish dan Alya masuk ke dunia makanan |
| Apakah makanan sihat? | Sebut 19 nama makanan dan minuman mengikut kumpulannya |
| Makanan kegemaran saya | Pilih makanan dan baca ayat *Saya suka makan …*, kemudian kenal Pinggan Sihat (suku-suku-separuh) |
| Sihat atau tidak? | **4 soalan** YA atau TIDAK dengan 5 saat untuk berfikir |
| Buku skrap | **Seret** gambar makanan ke halaman yang betul |
| Jom cipta resipi! | Ikut langkah menyediakan Sandwich Sihat Ceria |
| Cabaran chef cilik | Pilih 3 hingga 5 bahan, pilih nama resipi, masukkan bahan dan susun langkah |
| Uji minda | **5 soalan** A, B, C dengan 5 saat untuk berfikir |
| Penutup | Rumusan makanan seimbang |

Jumlah 12 bintang. Markah (5) ialah bilangan jawapan yang betul pada cubaan pertama. Markah tidak ditolak apabila masa tamat.

### Semakan guru

- Semak alahan murid (contohnya telur, ikan, susu dan gandum) serta amalan pemakanan keluarga sebelum aktiviti masakan sebenar.
- Pisau dan peralatan panas dikendalikan oleh orang dewasa. Dalam animasi, orang dewasa memotong bahan dan mengendalikan telur.
- Ayat penerangan selepas jawapan YA atau TIDAK dan langkah tiga resipi murid ialah tambahan kepada aktiviti asal.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik Bahasa Melayu. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Gambar kad: `node sumber/gambar.mjs`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../makanan-sihat/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs makanan-sihat --satu ../makanan-sihat/index.html
```
