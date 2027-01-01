# Striker Ball

Video animasi 3D interaktif **Transisi Tahun 1**, **Pendidikan Jasmani**, tema *Saya Sihat, Saya Selamat* (muka surat 60). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/striker-ball/`.

## Versi video

`output/striker-ball.mp4` ialah versi tayangan 1920×1080 (5 minit 16 saat). Tiga soalan gambar dan lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pengenalan | Kenal permainan Striker Ball |
| Memanaskan badan | Ikut cikgu bergerak |
| Bersedia | Kumpulan kecil 8 hingga 10 orang, berdiri dalam bulatan, sebiji bola |
| Cara bermain | Baling kepada rakan yang dipilih, tangkap dengan kedua-dua belah tangan; **susun langkah** |
| Peraturan keselamatan | Baling rendah dan terkawal, kekal di kawasan sendiri; **3 soalan** cara yang betul |
| Jom bermain | **Baling kepada rakan** pada skrin; tambah jarak; **pemilih giliran** untuk 8 hingga 10 murid |
| Cabaran minda | **5 soalan** A, B, C |
| Penutup | Sejukkan badan |

### Semakan guru

- Periksa padang dahulu dan gunakan bola yang lembut.
- Jangan sasarkan muka atau badan pemain lain.
- Memanaskan dan menyejukkan badan, memanggil nama rakan, petak berwarna, bola lembut dan permainan pada skrin ialah tambahan kepada arahan buku teks.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../striker-ball/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs striker-ball --satu ../striker-ball/index.html
```
