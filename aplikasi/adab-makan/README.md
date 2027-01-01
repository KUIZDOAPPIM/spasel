# Oh... Ini Caranya! Adab Makan

Video animasi 3D interaktif **Transisi Tahun 1**, **Pendidikan Islam**, tema *Saya Sihat, Saya Selamat* (muka surat 52). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/adab-makan/`.

## Versi video

`output/adab-makan.mp4` ialah versi tayangan 1920×1080 (6 minit 42 saat). Empat situasi dan lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pengenalan | Amir hampir terus makan. Apakah caranya? |
| Sebelum makan | Basuh tangan, duduk dengan sopan dan baca doa; **dengar dan baca doa makan** |
| Semasa makan | Makan dengan tangan kanan, ambil yang dekat dan jangan membazir |
| Selepas makan | Ucap alhamdulillah dan basuh pinggan |
| Susun urutan | Susun **5 gambar** mengikut urutan |
| Kepentingan adab | Padankan adab dengan waktunya; pilih tindakan bagi **4 situasi** |
| Cabaran minda | **5 soalan** A, B, C |
| Penutup | **Rekod Adab Saya** untuk pemerhatian guru, ibu bapa atau penjaga |

### Semakan guru

- **Bacaan doa menggunakan suara komputer.** Sila semak bacaan ini dan baca sendiri sebagai contoh. Ejaan rumi hanyalah panduan.
- Rekod Adab tidak disimpan atau dihantar ke mana-mana.
- Teks doa, ucapan alhamdulillah, pesanan jangan membazir, padanan dan soalan cabaran ialah tambahan kepada arahan buku teks.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL). Tulisan Arab menggunakan subset fon berlesen OFL (lihat `sumber/LESEN-FON-Doa-OFL.txt`).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../adab-makan/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs adab-makan --satu ../adab-makan/index.html
```
