# Catat Suhu Cuaca: Jom Catat Suhu Cuaca!

Video animasi 3D interaktif **Matematik Transisi Tahun 1**, tema Dunia di Sekeliling Saya (Misteri Cuaca), buku teks muka surat 33 (Aktiviti 2), bersama **Cikgu Syazone**, Amir dan Awan.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/catat-suhu/`.

## Versi video

`output/catat_suhu.mp4` ialah versi tayangan 1080p (10 minit 38 saat). Setiap soalan memberi masa berfikir sebelum jawapan ditunjukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Selamat datang | Bertemu Amir dan Awan, peneroka cuaca |
| Kenali cuaca | Mendung, hujan dan panas |
| Apakah itu termometer? | Skala nombor, tiub kapilari, cecair penunjuk dan °C; suhu naik dan turun |
| Membaca suhu | Sebut 20, 25, 30, 35 dan 40 darjah Celsius bersama-sama |
| Teka bacaan suhu | 5 soalan, markah dikira automatik |
| Catat suhu cuaca | Pilih simbol cuaca, gerakkan cecair merah, tekan CATAT, dari Isnin hingga Jumaat |
| Banding dan bincangkan | 4 soalan daripada jadual |
| Misi Peneroka Cuaca | 3 cabaran seret dan lepas, satu bintang setiap satu |
| Penutup | *Saya suka belajar Matematik! Saya hebat meneroka cuaca!* |

Jumlah 17 bintang: 5 teka suhu, 5 hari, 4 soalan perbandingan dan 3 cabaran. Markah teka suhu ialah bilangan jawapan yang betul pada cubaan pertama.

### Catatan untuk guru

- Bacaan suhu Isnin hingga Jumaat ialah **contoh latihan**, bukan data sebenar. Murid patut merekod cuaca sebenar selepas itu, pada masa yang sama setiap hari.
- Termometer dalam video dan permainan dilukis mengikut skala: satu senggat ialah 1 °C, dan paras cecair tepat pada bacaannya.
- Nota Guru ada dalam menu babak.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Misi: seret kad dengan tetikus atau jari, atau tekan kad kemudian tekan ruangnya. Termometer: seret cecair merah, atau tekan `+` dan `−`.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `E` atau `1` hingga `5` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi

Suara watak ialah suara sintetik Bahasa Melayu. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; termometer: `../enjin/tiga/nombor.js`, watak cuaca: `../enjin/tiga/cuaca.js`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `kembara`). Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs catat-suhu
sh ../catat-suhu/sumber/ringan.sh   # selepas MP4 siap: mampatkan klip
node bina.mjs catat-suhu --satu ../catat-suhu/index.html
```
