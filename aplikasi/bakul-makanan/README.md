# Bakul Makanan!

Video animasi 3D interaktif **Transisi Tahun 1**, **Pendidikan Jasmani**, tema *Saya Sihat, Saya Selamat* (muka surat 53). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/bakul-makanan/`.

## Versi video

`output/bakul-makanan.mp4` ialah versi tayangan 1920×1080 (6 minit 28 saat). Tiga soalan gambar dan lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pengenalan | Kenal permainan Bakul Makanan |
| Panaskan badan | Ikut cikgu: lari setempat, buka dan tutup |
| Pasukan dan bahan | Pasukan merah, biru dan hijau; satu bakul setiap pasukan; kad gambar makanan |
| Cara bermain | Lima langkah permainan, kemudian **susun langkah** mengikut urutan |
| Makanan berkhasiat | Teka makanan berkhasiat (**3 soalan**) |
| Jom berlumba | Lihat perlumbaan dan kira makanan, kemudian **main tiga pasukan** pada satu skrin |
| Cabaran minda | **5 soalan** |
| Penutup | Tenangkan badan dengan menarik dan menghembus nafas |

### Semakan guru

- Pastikan kawasan rata dan tidak licin, dan setiap pasukan berlari di lorong sendiri.
- Senaman, teka makanan, permainan pada skrin dan soalan cabaran ialah tambahan kepada arahan buku teks. Burger, kentang goreng, kek dan coklat diterangkan sebagai makanan yang dimakan sekali-sekala.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../bakul-makanan/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs bakul-makanan --satu ../bakul-makanan/index.html
```
