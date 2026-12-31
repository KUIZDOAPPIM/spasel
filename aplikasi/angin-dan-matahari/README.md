# Angin dan Matahari

Video animasi 3D interaktif **Pendidikan Moral Transisi Tahun 1**, buku teks muka surat 35 (Aktiviti 1: Angin dan Matahari). Sebuah kisah penuh pengajaran tentang kelembutan, kesabaran dan sikap hormat-menghormati. **CikguSyazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/angin-dan-matahari/`.

## Versi video

`output/angin-dan-matahari.mp4` ialah versi tayangan 1080p (9 minit 4 saat). Masa untuk berfikir dan menjawab sudah dimasukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pembukaan | Bertemu Angin dan Matahari |
| Pertandingan bermula | Siapa yang mampu membuat pengembara menanggalkan jaketnya? |
| Giliran Angin | FUUUUUSH! Pengembara memegang jaketnya dengan lebih erat |
| Giliran Matahari | Pengembara berasa panas dan menanggalkan jaketnya sendiri. **Uji kuasa:** tekan Angin atau Matahari dan bandingkan kesannya |
| Pengajaran cerita | Kelembutan, kesabaran, hormat-menghormati, elakkan sikap sombong |
| Kuiz | 5 soalan, markah dikira automatik |
| Refleksi | 3 soalan, 10 saat untuk berfikir atau berbincang sebelum jawapan |
| Pilih tindakan yang baik | 3 situasi; tindakan yang baik ditayangkan selepas murid memilihnya |
| Penutup | *Jadilah insan yang baik hati! Kelembutan itu kekuatan!* |

Jumlah 13 bintang: 2 uji kuasa, 5 kuiz, 3 refleksi dan 3 situasi moral. Markah kuiz ialah bilangan jawapan yang betul pada cubaan pertama.

### Catatan untuk guru

- Soalan refleksi **tidak dinilai**. Pilihan YA atau TIDAK tidak ditanda betul atau salah; pencerita berkongsi jawapan contoh selepas masa berfikir.
- Ingatkan murid supaya tidak memandang terus ke arah matahari.
- Nota Guru ada dalam menu babak, termasuk cadangan main peranan.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` atau `1` hingga `3` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi

Suara watak ialah suara sintetik Bahasa Melayu. Semua kesan bunyi (termasuk hembusan Angin) disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`, `sumber/papan.js`. Suara: `sumber/naskhah.py`, kemudian `sumber/gabung.py` (suara beramai-ramai). Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; Angin, Matahari, jaket dan desa: `../enjin/tiga/moral.js`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `cuaca`). Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs angin-dan-matahari
sh ../angin-dan-matahari/sumber/ringan.sh   # selepas MP4 siap: mampatkan klip
node bina.mjs angin-dan-matahari --satu ../angin-dan-matahari/index.html
```
