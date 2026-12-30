# Makanan Pilihanku

Video animasi 3D interaktif **Alam dan Manusia: Pembelajaran Bersepadu, Transisi Tahun 1**, tema Saya Sihat, Saya Selamat, bersama **Cikgu Syazone**, Danish, Alya dan maskot buah-buahan.
Isi mengikut buku teks muka surat 54: Aktiviti 1 *Menu Harian Saya* (kad gambar makanan, tiga templat menu, bincang, bentangkan).

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/makanan-pilihanku/`.

## Versi video

`output/makanan_pilihanku.mp4` ialah versi tayangan (1080p, 5 minit 41 saat) dengan demo seret kad dan kuiz bermasa.

## Isi

| Babak | Murid buat apa |
|---|---|
| Selamat datang | Bertemu Danish, Alya dan Epal di dunia makanan |
| Tiga waktu makan | Kenal sarapan, makan tengah hari dan makan malam |
| Menu sarapan | Roti dan telur, sandwic, mi goreng, susu, nasi lemak, roti canai, kuih-muih |
| Menu makan tengah hari | Nasi dan ikan, nasi dan ayam, sayur-sayuran, hidangan seimbang |
| Menu makan malam | Nasi dan ikan, sup, sayur-sayuran, makan malam yang ringan |
| Aktiviti 1: Menu harian saya | Seret 9 kad makanan ke tiga menu, kemudian bentangkan |
| Permainan: Makanan ini untuk bila? | 6 soalan A/B/C bergambar, markah penuh 60 |
| Masa berfikir | 3 soalan, 5 saat berfikir setiap satu |
| Penutup | Rumusan, *Hebatnya kamu! Jumpa lagi!* |

Jumlah 10 bintang: 3 menu, 6 soalan dan 1 masa berfikir. Betul pada cubaan pertama 10 markah; selepas mencuba lagi 5 markah.

### Catatan untuk guru

Banyak makanan sesuai untuk lebih daripada satu waktu. Dalam aktiviti seret, nasi dan ayam, nasi dan ikan, sayur serta sup diterima untuk makan tengah hari **atau** makan malam, dan mi goreng diterima untuk ketiga-tiganya. Setiap menu ada had ruang supaya tiada menu yang kosong. Dalam permainan, langit di luar tingkap (matahari rendah, matahari tinggi atau bulan) ialah petunjuk waktunya.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Aktiviti seret: seret kad dengan tetikus atau jari, atau tekan kad kemudian tekan menu.
Papan kekunci atau alat tukar slaid: `→` / `Page Down` seterusnya · `←` / `Page Up` kembali · `Space` atau `J` mula/pause · `R` ulang · `A` `B` `C` atau `1` `2` `3` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi

Suara watak ialah suara sintetik Bahasa Melayu. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks, kad dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; makanan dan maskot: `../enjin/tiga/makanan.js`; dunia makanan, ruang makan dan meja: `../enjin/tiga/makanan_set.js`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `makanan`), dengan langkah tambahan `sh sumber/gambar.sh` selepas `rakam.mjs` (18 gambar pilihan). Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs makanan-pilihanku                                        # versi berbilang fail, diperlukan oleh video.mjs
sh ../makanan-pilihanku/sumber/ringan.sh                               # selepas MP4 siap: mampatkan klip
node bina.mjs makanan-pilihanku --satu ../makanan-pilihanku/index.html # versi satu fail
```
