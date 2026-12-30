# Titisan Hujan: Jom Kira Titisan Hujan!

Video animasi 3D interaktif **Matematik Transisi Tahun 1**, tema Dunia di Sekeliling Saya (Misteri Cuaca), buku teks muka surat 32, bersama Amir, Awan dan titisan hujan.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/titisan-hujan/`.

## Versi video

`output/titisan_hujan.mp4` ialah versi tayangan 1080p (11 minit 17 saat). Setiap soalan memberi masa berfikir sebelum jawapan ditunjukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Selamat datang | Bertemu Amir dan Awan |
| Kenali nombor 1 hingga 10 | Titisan hujan turun satu demi satu dan dikira bersama |
| Tekan dan sebut | Tekan nombor 1 hingga 10, dengar dan sebut |
| Aktiviti 1: Berapa banyak? | 5 soalan mengira titisan hujan |
| Aktiviti 2: Padankan kad | Seret 10 kad titisan ke nombor yang betul (2 set) |
| Ayuh, susun nombor! | Susun 1 hingga 10, kemudian 10 hingga 1 |
| Teka nombor tersembunyi | 5 teka-teki nombor |
| Kuiz Matematik Ceria | 5 soalan, markah dikira automatik |
| Penutup | *Saya pandai Matematik! Saya hebat mengira!* |

Jumlah 19 bintang. Markah kuiz ialah bilangan jawapan yang betul pada cubaan pertama. Jawapan yang salah tidak dihukum: murid mengira sekali lagi.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Aktiviti seret: seret kad dengan tetikus atau jari, atau tekan kad kemudian tekan nombornya.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` `B` `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi

Suara watak ialah suara sintetik Bahasa Melayu. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; kad nombor dan jemuran: `../enjin/tiga/nombor.js`, watak cuaca: `../enjin/tiga/cuaca.js`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `ceria`). Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs titisan-hujan
sh ../titisan-hujan/sumber/ringan.sh   # selepas MP4 siap: mampatkan klip
node bina.mjs titisan-hujan --satu ../titisan-hujan/index.html
```
