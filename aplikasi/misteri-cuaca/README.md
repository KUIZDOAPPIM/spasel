# Misteri Cuaca: Bahasa Melayu, Dunia di Sekeliling Saya

Aplikasi PdPC interaktif Bahasa Melayu sekolah rendah, saluran **Cikgu Syazone** (#CikguSyazone).
Murid menjadi detektif cuaca bersama Aiman: mengenal cuaca **ribut, hujan dan panas**, mengisi buku log seminggu, menyanyi, memadankan kad dan menceritakan aktiviti mengikut cuaca.

## Cara buka

1. Muat turun **seluruh folder** `misteri-cuaca` (fail `index.html` memerlukan folder `media`).
2. Klik dua kali `index.html`. Ia dibuka dalam Chrome, Edge, Safari atau Firefox dan tidak perlu dipasang. Hanya pautan lagu di YouTube memerlukan internet.
3. Tekan **MULA**. Pada hari lain, tekan **BUKU LOG** untuk terus mencatat cuaca hari itu.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/misteri-cuaca/`.

## Versi video

`output/misteri_cuaca.mp4` ialah versi tayangan (1080p, 7 minit 24 saat). Buku log diisi sebagai contoh; padanan dan kuiz berjalan sendiri dengan kira detik.

## Isi

| Babak | Murid buat apa |
|---|---|
| 1. Dunia misteri cuaca | Berkenalan dengan Aiman, detektif cuaca |
| 2. Kenali jenis-jenis cuaca | RIBUT, HUJAN, PANAS: dengar, sebut bersama, kemudian 3 saat giliran murid |
| 3. Buku log cuaca | Isnin hingga Ahad: pilih gambar cuaca dan tulis ayat mudah. Lencana **Penyiasat Cuaca Hebat** apabila 7 hari siap |
| 4. Jom nyanyi lagu Cuaca! | Buka lagu, menari ikut watak, kemudian pilih cuaca yang didengar |
| 5. Padankan kad cuaca | Seret perkataan kepada gambar: 10, 5 atau 2 markah |
| 6. Aktiviti yang sesuai | Bermain layang-layang, bermain buih sabun; murid memberi sebab dan bercerita |
| 7. Cabaran detektif cuaca | 5 soalan, 3 pilihan: 10, 5 atau 2 markah |
| 8. Misi selesai! | Keputusan murid dan ucapan tahniah |

Jumlah: 80 markah dan 18 bintang.

## Buku log

Catatan disimpan dalam pelayar peranti yang sama supaya boleh diisi setiap hari selama seminggu. Ia tidak dihantar ke mana-mana. Satu peranti menyimpan satu buku log. **Cetak** menghasilkan jadual seminggu; **Kosongkan** (tekan dua kali) memulakan minggu baharu. Mod penyamaran atau memadam data pelayar akan memadam catatan.

## Lagu Cuaca

Lagu dalam buku teks dibuka di YouTube melalui pautan kod QR buku: `https://www.youtube.com/watch?v=Ct4vxdxrpKs`. Lagu itu tidak disalin ke dalam aplikasi dan liriknya tidak dipaparkan kerana hak cipta. Pilihan lain:

- **Fail lagu saya**: mainkan fail MP3 atau MP4 guru sendiri. Fail itu tidak dimuat naik.
- **Muzik iringan**: muzik asal tanpa nyanyian, boleh digunakan tanpa internet.

## Dinilai oleh guru

Dua soalan tidak ditanda betul atau salah secara automatik: jenis cuaca dalam lagu (Babak 4) dan aktiviti ketika berangin (Babak 6). Semua jawapan diterima, kemudian murid berbincang dan memberi sebab.

## Kawalan

KEMBALI · ULANG · JEDA/SAMBUNG · SETERUSNYA · MAIN SEMULA · Babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` / `Page Down` seterusnya · `←` / `Page Up` kembali · `Space` atau `J` jeda · `R` ulang · `1` `2` `3` pilih jawapan · `F` skrin penuh · `M` muzik.

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`. Suara: `sumber/naskhah.py`. Bunyi cuaca: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; watak dan kesan cuaca: `../enjin/tiga/cuaca.js`. Versi MP4: `sumber/tayang.mjs`. Enjin bersama dan langkah membina semula: [`../enjin/README.md`](../enjin/README.md), dengan `sh sumber/gambar.sh` selepas `4_klip.py`.
