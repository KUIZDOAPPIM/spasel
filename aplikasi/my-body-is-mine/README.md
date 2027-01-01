# My Body Is Mine!

Video animasi 3D interaktif **Transisi Tahun 1**, **English Language**, tema *Saya Sihat, Saya Selamat* (muka surat 56). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/my-body-is-mine/`.

## Versi video

`output/my-body-is-mine.mp4` ialah versi tayangan 1920×1080 (6 minit 40 saat). Enam situasi *yes/no* dan lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| My Body Is Mine! | Kenal Ben, Mia dan cikgu |
| Safe or Not Safe? | Kenal sentuhan selamat dan tidak selamat |
| Learn the Actions | Belajar **6 gerakan** untuk rap |
| Rap and Dance | Nyanyi dan bergerak dengan karaoke |
| Yes and No Cards | Buat kad *Yes!* dan *No!* |
| Raise Your Card! | Angkat kad bagi **6 situasi** |
| Say No, Run, Tell | Tiga langkah apabila rasa tidak selamat |
| Quiz Time | **5 soalan** A, B, C |
| See You Again! | Ulang kaji: *My body is mine!* |

### Semakan guru

- Semua watak berpakaian lengkap. Orang yang tidak dikenali ditunjukkan sebagai bidak tanpa wajah.
- Gunakan nada yang tenang dan positif. Tegaskan bahawa murid tidak bersalah.
- Jika murid menceritakan pengalaman yang membimbangkan, ikut prosedur perlindungan murid di sekolah. Talian Kasih: 15999.
- Aplikasi dan video ini sepenuhnya dalam bahasa Inggeris. Suara ialah suara komputer.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../my-body-is-mine/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs my-body-is-mine --satu ../my-body-is-mine/index.html
```
