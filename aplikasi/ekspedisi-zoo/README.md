# Ekspedisi Zoo: Jom Kenali dan Bilang Haiwan!

Video animasi 3D interaktif **Matematik Tahun 1**, Aktiviti 2: *Ekspedisi Zoo*. Murid mengenali tujuh jenis haiwan, membilang satu demi satu, menjawab cabaran dan mencari jumlah semua haiwan. **BERSAMA CIKGU SYAZONE**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/ekspedisi-zoo/`.

## Versi video

`output/ekspedisi-zoo.mp4` ialah versi tayangan 1920×1080 (5 minit 5 saat). Empat soalan dengan masa berfikir 5 saat sudah dimasukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pembukaan | Pintu gerbang zoo, maskot mengalu-alukan murid, kamera masuk ke dalam zoo |
| Misi 1: Kenali haiwan | Tujuh haiwan muncul dengan cara dan bunyi masing-masing, kemudian **4 pusingan** “Di manakah …?” (tekan gambar) |
| Misi 2: Jom membilang | Haiwan dibilang satu demi satu bersama maskot; selepas setiap haiwan, **giliran murid** menyentuh dan mengira |
| Misi 3: Cabaran jom kira | **6 soalan** A, B, C dengan 5 saat untuk berfikir. Soalan pertama: zebra, A 4, B 5, C 6 |
| Misi 4: Jumlah semua haiwan | 3 + 3 + 4 + 5 + 5 + 6 + 6 = **32**, kemudian satu soalan akhir dan papan markah |
| Penutup | Tahniah, rumusan dan *Jom belajar sambil bermain!* |

Jumlah 18 bintang: 4 gambar, 7 aktiviti sentuh dan 7 soalan. Markah (7) ialah bilangan jawapan yang betul pada cubaan pertama. Jika jawapan salah, haiwan dikira seekor demi seekor dan murid boleh memilih semula. Markah tidak ditolak apabila masa tamat.

### Catatan untuk guru

- Bilangan di dalam video: singa 3, zirafah 3, gajah 4, monyet 5, itik putih 5, anak itik kuning 6, zebra 6.
- **Gambar buku teks menunjukkan 4 ekor monyet dan 5 ekor zebra.** Bilangan 5 dan 6 dipilih supaya jumlahnya 32 seperti di dalam arahan video. Jika murid membilang terus daripada buku, jawapan bagi dua haiwan itu berbeza.
- Soalan selain zebra, pusingan “Di manakah …?” dan aktiviti sentuh ialah latihan tambahan yang tiada di dalam buku teks.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `1` hingga `6` sentuh haiwan · `F` skrin penuh · `M` muzik.

## Bunyi

Suara ialah suara sintetik Bahasa Melayu. Bunyi haiwan dan semua kesan bunyi disintesis, bukan rakaman haiwan sebenar. Muzik asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`, `sumber/papan.js`. Suara dan bilangan haiwan: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`, `sumber/haiwan_bunyi.py`. Lakonan 3D: `sumber/adegan.js`; singa, zirafah dan set zoo: `../enjin/tiga/zoo.js`; kedudukan haiwan dan kamera (dikongsi dengan butang sentuh): `../enjin/tiga/zoo_tempat.js`. Gambar kad: `node sumber/gambar.mjs`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `ceria`). Selepas versi MP4 siap diadun:

```sh
sh ../ekspedisi-zoo/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs ekspedisi-zoo --satu ../ekspedisi-zoo/index.html
```
