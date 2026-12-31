# Tiru Pergerakan Saya & Pemburu dan Haiwan Rimba

Video animasi 3D interaktif **Transisi Tahun Satu**, **Pendidikan Jasmani**, tema *Dunia di Sekeliling Saya*, subtema *Misteri Alam Rimba* (muka surat 45). **BERSAMA CIKGU SYAZONE**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/tiru-pergerakan/`.

## Versi video

`output/tiru-pergerakan.mp4` ialah versi tayangan 1920×1080 (8 minit 19 saat). Cabaran Ikut Arahan (lima arahan, setiap satu 5 saat) dan lima soalan sudah dimasukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Jom bergerak! | Adam dan Lia mengajak murid bersedia |
| Stesen 1 hingga 4 | Tiru arnab melompat, burung mengepakkan sayap, harimau berlari dan kuda mencongklang |
| Ikut arahan! | **Enam arahan rawak**, 7 saat setiap satu, muzik semakin laju |
| Pemburu dan Haiwan Rimba | Kumpulan, tiga kawasan, lima langkah dan peraturan keselamatan |
| Jom bermain! | Contoh permainan dan pertukaran peranan |
| Uji kecekapan | **5 soalan** A, B, C dengan 5 saat untuk berfikir |
| Penutup | Rumusan pergerakan dan keselamatan |

Jumlah 6 bintang. Markah (5) ialah bilangan jawapan yang betul pada cubaan pertama. Markah tidak ditolak apabila masa tamat.

### Semakan guru

- Pastikan kawasan lapang, rata, kering dan tiada halangan. Jarakkan murid sekurang-kurangnya sedepa.
- Murid yang penat atau kurang sihat boleh bergerak perlahan atau berehat.
- Langkah pergerakan yang dibaca satu demi satu serta pilihan jawapan A dan C bagi soalan 4 ialah tambahan kepada aktiviti asal.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik Bahasa Melayu. Bunyi haiwan dan semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`, `sumber/haiwan_bunyi.py`. Rentak semakin laju dalam versi MP4: `sumber/laju.py`. Lakonan 3D: `sumber/adegan.js`. Gambar kad: `node sumber/gambar.mjs`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../tiru-pergerakan/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs tiru-pergerakan --satu ../tiru-pergerakan/index.html
```
