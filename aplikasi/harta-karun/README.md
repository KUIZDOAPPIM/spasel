# Mencari Harta Karun!

Video animasi 3D interaktif **Transisi Tahun 1**, **Matematik**, tema *Saya Sihat, Saya Selamat* (muka surat 57). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/harta-karun/`.

## Versi video

`output/harta-karun.mp4` ialah versi tayangan 1920×1080 (6 minit 18 saat). Tiga soalan alat dan lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pengenalan | Harta karun kita ialah peralatan perlindungan diri |
| Kenali alat | Topi keledar, but, sarung tangan, peti pertolongan cemas dan pelampung; **3 soalan** teka alat |
| Bila kita perlukan? | Berbasikal, mendaki bukit dan bermain air; padankan alat dengan bahagian yang dilindungi |
| Cari dan kira | **Cari 14 alat** di dalam bilik dan membilangnya |
| Piktograf | **Letakkan bintang** yang sama banyak dengan alat |
| Kongsi dapatan | Paling banyak, paling sedikit dan jumlah; kemudian hasilkan **Piktograf Rumah Saya** dan simpan gambarnya |
| Cabaran minda | **5 soalan** A, B, C berdasarkan piktograf |
| Penutup | *Saya sihat, saya selamat!* |

### Semakan guru

- Data piktograf mengikut jadual buku teks: topi keledar 4, but 5, sarung tangan 3, peti pertolongan cemas 2, pelampung 0. But dan sarung tangan dikira sepasang sebagai satu.
- Ingatkan murid meminta bantuan ibu bapa atau penjaga semasa mencari alat di rumah.
- Pelampung bukan pengganti pengawasan orang dewasa.
- Kegunaan setiap alat, teka alat, padanan, babak bermain air dan soalan cabaran ialah tambahan kepada arahan buku teks.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../harta-karun/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs harta-karun --satu ../harta-karun/index.html
```
