# Saya Hamba Allah

Video animasi 3D interaktif **Transisi Tahun 1**, **Pendidikan Islam**, tema *Saya Sihat, Saya Selamat* (muka surat 58). **Cikgu Syazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/hamba-allah/`.

## Versi video

`output/hamba-allah.mp4` ialah versi tayangan 1920×1080 (6 minit 2 saat). Tiga soalan gambar dan lima soalan cabaran dimasukkan dengan masa untuk berfikir.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pengenalan | Murid mengagumi alam ciptaan Allah SWT |
| Cerita ciptaan Allah | Allah SWT menciptakan langit, tumbuhan, haiwan dan setiap manusia |
| Anggota badan saya | **Tunjuk anggota badan** pada gambar Amir; **3 soalan** teka |
| Saya boleh! | Perkara yang boleh dilakukan; padankan anggota badan dengan kegunaannya |
| Cara bersyukur | **Cara saya bersyukur hari ini**: tekan bintang |
| Gambar diri saya | **Lukis gambar diri** pada skrin, pilih keistimewaan dan simpan gambar |
| Cabaran minda | **5 soalan** A, B, C |
| Penutup | *Saya hamba Allah* |

### Semakan guru

- Allah SWT tidak digambarkan. Kebesaran-Nya ditunjukkan melalui alam ciptaan-Nya.
- **Sila semak isi agama** sebelum digunakan di dalam kelas.
- Lukisan dan rekod murid tidak dihantar ke mana-mana.
- Raikan perbezaan kebolehan murid, termasuk murid berkeperluan khas.
- Kegunaan setiap anggota, contoh cara bersyukur, permainan dan soalan cabaran ialah tambahan kepada arahan buku teks.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../hamba-allah/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs hamba-allah --satu ../hamba-allah/index.html
```
