# Misteri Alam Rimba: Saya Sayang Haiwan Liar

Video animasi 3D interaktif **Transisi Tahun Satu**, **Pendidikan Moral**, tema *Dunia di Sekeliling Saya*, subtema *Misteri Alam Rimba* (muka surat 44). **BERSAMA CIKGU SYAZONE**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/moral-rimba/`.

## Versi video

`output/moral-rimba.mp4` ialah versi tayangan 1920×1080 (9 minit 39 saat). Susun cerita, teka bunyi dan lima soalan dengan masa berfikir sudah dimasukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Selamat datang | Kenal dua misi: Cerita Teladan dan Haiwan Liar Sahabat Alam |
| Kisah Singa dan Tikus | Singa melepaskan tikus, kemudian tikus menyelamatkan singa daripada jaring |
| Nilai murni | Baik hati, tolong-menolong dan bertimbang rasa |
| Susun cerita | Susun empat gambar mengikut urutan |
| Haiwan liar | Kenal singa, gajah, zirafah, monyet dan buaya, kemudian teka tiga bunyi haiwan |
| Makanan dan habitat | **Seret** haiwan ke makanannya, kemudian ke habitatnya |
| Sayangi haiwan | Lima cara menjaga haiwan liar dan alam |
| Lencana saya | Tulis nama, pilih haiwan dan warna, kemudian **simpan atau cetak** lencana |
| Uji minda | **5 soalan** A, B, C dengan 5 saat untuk berfikir |
| Penutup | Rumusan nilai murni |

Jumlah 12 bintang. Markah (5) ialah bilangan jawapan yang betul pada cubaan pertama. Markah tidak ditolak apabila masa tamat.

### Semakan guru

- Nama yang ditulis pada lencana kekal pada peranti itu dan tidak dihantar ke mana-mana.
- Permainan *Haiwan apakah yang berbunyi begini?*, padanan habitat dan beberapa ayat penghubung ialah tambahan kepada aktiviti asal.
- Zirafah jarang bersuara, jadi hanya bunyi mengunyah daun dimainkan.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik Bahasa Melayu. Bunyi singa, gajah, monyet (cimpanzi) dan tikus ialah rakaman sebenar daripada Tux Paint Stamps (GPL-2, lihat `sumber/bunyi/LESEN.md`). Bunyi buaya dan kesan bunyi lain disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon Baloo 2 (OFL).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Gaya: `sumber/gaya-tambahan.css`, `sumber/papan.js`. Permainan khas: `sumber/babak.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`, `sumber/haiwan_bunyi.py`. Lakonan 3D: `sumber/adegan.js`. Gambar kad: `node sumber/gambar.mjs`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../moral-rimba/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs moral-rimba --satu ../moral-rimba/index.html
```
