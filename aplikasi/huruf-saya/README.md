# Apakah Huruf Saya?

Video animasi 3D interaktif **Transisi Tahun Satu**, tema *Dunia di Sekeliling Saya*, subtema *Misteri Alam Rimba* (Aktiviti 3, muka surat 43). **BERSAMA CIKGU SYAZONE**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/huruf-saya/`.

## Versi video

`output/huruf-saya.mp4` ialah versi tayangan 1920×1080 (4 minit 54 saat). Tiga soalan dengan masa berfikir 5 saat sudah dimasukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Selamat datang ke dunia huruf | Dua peneroka membuka buku ajaib. Tiga huruf bercahaya muncul |
| Alif, Ba dan Ta | Kenal bentuk dan titik setiap huruf, sebut nama huruf dan haiwan: arnab, burung, tikus |
| Jom sebut bersama | Ulang tiga huruf dan tiga haiwan |
| Permainan padankan | **Seret** haiwan ke huruf pertamanya, atau tekan haiwan kemudian tekan huruf |
| Jom uji minda | **3 soalan** A, B, C dengan 5 saat untuk berfikir |
| Cabaran | Sebut huruf dan haiwan yang muncul, kemudian cari huruf yang disebut |
| Penutup | Rumusan dan *Jom belajar sambil bermain!* |

Jumlah 7 bintang. Markah (3) ialah bilangan jawapan yang betul pada cubaan pertama. Markah tidak ditolak apabila masa tamat.

### Semakan guru

- **Sebutan Alif, Ba dan Ta ialah suara sintetik komputer berbahasa Arab.** Sila semak sebutannya dan sebut sendiri sebagai contoh yang betul di dalam kelas.
- Huruf disusun Alif, Ba, Ta dari kiri ke kanan mengikut gambar dalam buku teks.
- Permainan *Di manakah huruf …?* dalam babak Cabaran ialah tambahan kepada aktiviti asal.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik Bahasa Melayu dan Arab. Bunyi haiwan dan semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon tulisan Arab: lihat `sumber/LESEN-FON-Doa-OFL.txt`.

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`, `sumber/haiwan_bunyi.py`. Lakonan 3D: `sumber/adegan.js`. Gambar kad: `node sumber/gambar.mjs`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../huruf-saya/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs huruf-saya --satu ../huruf-saya/index.html
```
