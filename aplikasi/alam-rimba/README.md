# Misteri Alam Rimba

Video animasi 3D interaktif **Alam dan Manusia, Transisi Tahun Satu**, tema Dunia di Sekeliling Saya, bersama **Cikgu Syazone**, Danish dan Alya.
Isi mengikut buku teks muka surat 46: Aktiviti 1 *Tapak Kakiku* dan Aktiviti 2 *Kok, Kok, Kok*.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/alam-rimba/`.

## Versi video

`output/alam_rimba.mp4` ialah versi tayangan (1080p, 6 minit 59 saat) dengan teka dan kuiz bermasa. Versi interaktif bergantung pada masa murid menjawab, melakar dan membuat eksperimen.

## Isi

| Babak | Murid buat apa |
|---|---|
| Selamat datang | Bertemu Cikgu Syazone, Danish dan Alya, kemudian menemui tapak kaki misteri |
| Aktiviti 1: Tapak Kakiku | Lihat tapak kaki beruang, kambing, ayam, itik dan kuda satu demi satu |
| Teka tapak kaki | 5 pusingan: satu tapak, tiga gambar haiwan, 5 saat |
| Lakar tapak kaki | Seret jari mengikut garis putus-putus; 5 tapak, 6 warna |
| Tiru pergerakan haiwan | Jalan seperti ayam dan itik, lompat seperti arnab, kepakkan tangan seperti burung |
| Aktiviti 2: Kok, kok, kok | Dengar ayam jantan, ayam betina dan anak ayam; papan bunyi |
| Eksperimen cawan kertas | 5 langkah dengan masa membuat bersama-sama, kemudian makmal bunyi: ubah saiz cawan dan jenis benang |
| Cabaran saintis cilik | 4 soalan A/B/C bergambar |
| Penutup | Rumusan, *Belajar • Bermain • Meneroka* |

Jumlah 13 bintang. Jawapan salah tidak memotong bintang; murid mencuba lagi. Jika 5 saat tamat, satu pilihan yang salah dibuang dan murid meneka tanpa had masa.

**Keselamatan:** guru menebuk lubang pada cawan (Langkah 1).

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` / `Page Down` seterusnya · `←` / `Page Up` kembali · `Space` atau `J` mula/pause · `R` ulang · `A` `B` `C` atau `1` `2` `3` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi

Ayam jantan, ayam betina, reban, itik, beruang, kambing, kuda dan kucing ialah **rakaman sebenar** berlesen bebas; sumber dan lesen dalam [`sumber/bunyi/LESEN.md`](sumber/bunyi/LESEN.md). Bunyi anak ayam, sayap, rimba dan cawan kertas disintesis. Suara watak ialah suara sintetik Bahasa Melayu. Muzik asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`. Bentuk tapak kaki: `sumber/papan.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; haiwan: `../enjin/tiga/haiwan.js`; rimba, ladang dan eksperimen: `../enjin/tiga/rimba.js`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `kembara`), dengan dua langkah tambahan:

```sh
python sumber/bunyi_babak.py KERJA .          # rakaman haiwan untuk papan bunyi dan permainan
sh sumber/gambar.sh                           # 21 gambar pilihan, selepas rakam.mjs
```

Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs alam-rimba                                 # versi berbilang fail, diperlukan oleh video.mjs
sh ../alam-rimba/sumber/ringan.sh                        # selepas MP4 siap: mampatkan klip
node bina.mjs alam-rimba --satu ../alam-rimba/index.html # versi satu fail
```
