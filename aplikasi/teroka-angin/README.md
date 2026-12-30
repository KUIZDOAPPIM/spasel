# Misteri Cuaca: Jom Teroka Angin dan Capan Cuaca

Video animasi 3D interaktif **Alam dan Manusia, Transisi Tahun 1**, tema Dunia di Sekeliling Saya, saluran **Cikgu Syazone** (#CikguSyazone).
Isi mengikut buku teks muka surat 37: Aktiviti 1 *Jom Teroka!* dan Aktiviti 2 *Capan Cuaca*.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/teroka-angin/`.

## Versi video

`output/teroka_angin.mp4` ialah versi tayangan (1080p, 4 minit 41 saat) dengan masa berfikir dan kuiz bermasa. Versi interaktif bergantung pada masa murid menjawab dan melukis.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pembukaan: Misteri cuaca | Bertemu Cikgu Syazone, Danish dan Alya: "Bolehkah kita melihat angin?" |
| Aktiviti 1: Jom teroka! | Berdiri diam **30 saat** dengan kira detik, jawab 4 soalan guru, dengar jawapan rakan, ubah angin PERLAHAN atau KUAT |
| Eksperimen mini: Rasa tiupan angin | Basahkan satu jari, angkat tangan, banding jari basah dengan jari kering |
| Aktiviti 2: Capan cuaca | Tonton cara membuat pelangi, awan dan titisan hujan, kemudian hasilkan gambar sendiri di **studio capan** |
| Galeri mini | Lihat karya, kemudian ceritakan karya sendiri (20 saat) |
| Kuiz interaktif | 3 soalan, 2 pilihan bergambar. Betul: bintang dan pujian. Salah: cuba sekali lagi |
| Penutup | Rumusan dan "Belajar sambil bermain, dunia lebih menarik!" |

Jumlah 12 bintang. Empat soalan guru tidak ditanda betul atau salah; murid menjawab secara lisan.

## Studio capan

Sentuh atau seret pada kertas untuk mengecap: **cap jari** (6 warna), **kapas** dan **cap tangan**. Garis panduan pelangi dan awan boleh ditutup. **Simpan** memuat turun gambar PNG ke peranti. Karya tidak dihantar ke mana-mana dan hilang apabila halaman ditutup jika tidak disimpan.

## Fakta sains

Angin tidak dilukis sebagai garisan. Murid mengesannya melalui daun, ranting, rambut, pakaian, bendera, sarung angin dan reben, selaras dengan nota buku teks: angin tidak dapat dilihat tetapi dapat dirasai melalui kulit.

## Kawalan

**MULA** · KEMBALI · **ULANG** · JEDA/SAMBUNG · **SETERUSNYA** · **TAMAT** (menghentikan semua aktiviti; SAMBUNG untuk kembali) · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` / `Page Down` seterusnya · `←` / `Page Up` kembali · `Space` atau `J` jeda · `R` ulang · `A` `B` atau `1` `2` pilih jawapan · `F` skrin penuh · `M` muzik.

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`. Cap jari, kapas dan cap tangan: `sumber/papan.js`. Suara: `sumber/naskhah.py`. Bunyi angin: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; sekolah, studio dan prop: `../enjin/tiga/teroka.js`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md), dengan `sh sumber/gambar.sh` selepas `rakam.mjs`. Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs teroka-angin                                   # versi berbilang fail, diperlukan oleh video.mjs
sh ../teroka-angin/sumber/ringan.sh                          # selepas MP4 siap: mampatkan klip
node bina.mjs teroka-angin --satu ../teroka-angin/index.html # versi satu fail
```
