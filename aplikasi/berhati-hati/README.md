# Berhati-hati di Mana Sahaja

Video animasi 3D interaktif **Transisi Tahun 1**, **Berhati-hati**, tema *Saya Sihat, Saya Selamat* (muka surat 62). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/berhati-hati/`.

## Versi video

`output/berhati-hati.mp4` ialah versi tayangan 1920×1080 (7 minit 19 saat). Empat situasi, siasatan kantin dan lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pengenalan | Jom berjalan di sekitar sekolah |
| Sekitar sekolah | Pandang sekeliling: **selamat atau tidak selamat?** (**4 situasi**) |
| Peraturan kantin | Jalan, beratur, duduk dan kemas |
| Lapor bahaya | Beritahu guru; **susun lima peraturan**; **cari 5 kesalahan** di kantin |
| Sebut dan buat gaya | Sebut setiap peraturan sambil membuat gaya |
| Poster keselamatan | Pilih peraturan, tempat dan warna; **simpan gambar** untuk dicetak dan ditampal |
| Cabaran minda | **5 soalan** A, B, C |
| Penutup | *Berhati-hati di mana sahaja!* |

### Semakan guru

- Semasa lawatan, kekalkan murid dalam kumpulan dan pilih laluan yang selamat.
- Jawapan siasatan: berlari, memotong barisan, makan sambil berjalan, pinggan kotor di meja dan lantai basah.
- Ingatkan murid supaya tidak mengelap tumpahan atau mengalihkan benda berbahaya sendiri.
- Mata pelajaran tidak tertera pada muka surat ini.
- Contoh laluan basah dan beg di laluan, gaya, permainan dan soalan cabaran ialah tambahan kepada arahan buku teks.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../berhati-hati/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs berhati-hati --satu ../berhati-hati/index.html
```
