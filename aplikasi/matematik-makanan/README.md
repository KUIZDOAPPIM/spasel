# Jom Terokai Dunia Matematik dan Makanan!

Video animasi 3D interaktif **Transisi Tahun 1**, **Matematik**, tema *Saya Sihat, Saya Selamat* (muka surat 50). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/matematik-makanan/`.

## Versi video

`output/matematik-makanan.mp4` ialah versi tayangan 1920×1080 (10 minit 17 saat). Soalan gambar dan lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pengenalan | Cikgu Comel memperkenalkan tiga aktiviti |
| Apakah bentuk saya? | Kenal bulat, segi tiga, segi empat tepat dan bintang; teka bentuk; padankan makanan dengan bentuk; lihat model doh |
| Berapakah bilangan saya? | Kelaskan makanan ikut warna, saiz dan bentuk; bandingkan *banyak*, *sedikit* dan *sama banyak* |
| Mari jual beli | Kenal wang mainan dan harga, kira RM1 + RM3, kemudian **main kedai**: pilih makanan dengan RM5, bayar dan lihat resit |
| Cabaran Matematik | **5 soalan** A, B, C |
| Penutup | *Saya bijak Matematik!* |

### Semakan guru

- Wang di dalam aplikasi ialah wang mainan rekaan sendiri, bukan gambar wang kertas sebenar.
- Jika makanan sebenar digunakan, semak dahulu alahan murid.
- Permainan padanan, resit dan baki ialah tambahan kepada arahan buku teks.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../matematik-makanan/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs matematik-makanan --satu ../matematik-makanan/index.html
```
