# Maju ke Depan, Undur ke Belakang

Video animasi 3D interaktif **Transisi Tahun 1**, **Matematik**, tema *Saya Sihat, Saya Selamat* (muka surat 51). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/maju-undur/`.

## Versi video

`output/maju-undur.mp4` ialah versi tayangan 1920×1080 (8 minit 25 saat). Soalan dadu, latihan maju dan undur serta lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pengenalan | Kenal Danish, Alya dan papan permainan |
| Sediakan permainan | Dadu, model buah, 10 petak hijau dan 10 petak biru |
| Kenal dadu | Bilang titik 1 hingga 6; **3 soalan** dan permainan padanan |
| Maju dan undur | Kira petak, kemudian tekan petak yang betul (**4 latihan**) |
| Jom bermain | **Permainan dua murid** pada satu skrin: penuh (10 petak) atau pendek (5 petak) |
| Cabaran minda | **5 soalan** A, B, C |
| Penutup | Bermain dengan jujur dan bergilir-gilir |

### Semakan guru

- Permainan penuh 10 petak boleh mengambil banyak giliran kerana buah ditarik ke kedua-dua arah. Pilih Permainan Pendek jika masa terhad.
- Nombor pada petak, latihan, padanan, mod 5 petak dan soalan cabaran ialah tambahan kepada arahan buku teks.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../maju-undur/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs maju-undur --satu ../maju-undur/index.html
```
