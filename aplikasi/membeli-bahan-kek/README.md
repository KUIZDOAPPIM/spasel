# Membeli Bahan Kek: BM Tahun 2

Aplikasi PdPC interaktif **Bahasa Melayu Tahun 2 KSSR**, saluran **Cikgu Syazone** (#CikguSyazone).
Tema: Kekeluargaan · Kemahiran Membaca · Standard Pembelajaran 2.1.1 (i) dan (ii).
Aktiviti: membaca perkataan dan ayat dengan sebutan yang betul dan intonasi yang sesuai.

Perkataan: telur · mentega · gula · esen vanila · tepung gandum · belon · topeng · kek · troli · kaunter

## Cara buka

1. Muat turun **seluruh folder** `membeli-bahan-kek` (fail `index.html` memerlukan folder `media`).
2. Klik dua kali `index.html`. Ia dibuka dalam Chrome, Edge, Safari atau Firefox. Tidak perlu internet dan tidak perlu dipasang.
3. Tekan **MULA**.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/membeli-bahan-kek/`.

## Versi video

`output/membeli_bahan_kek.mp4` ialah versi tayangan (1080p, 9 minit 44 saat). Kuiz dan cabaran berjalan sendiri dengan kira detik.

## Isi

| Babak | Murid buat apa |
|---|---|
| 1. Jom ke kedai kek! | Encik Jamil membawa anak-anaknya ke Kedai Kek Aneka |
| 2. Kenali perkataan | 10 perkataan: gambar 3D, sebutan ikut suku kata, sebutan biasa, kemudian 3 saat untuk murid mengulang |
| 3. Jom membaca cerita! | 6 ayat, satu demi satu. Perkataan diserlahkan ikut suara dan gambar barang muncul apabila disebut. Diakhiri teks penuh; tekan mana-mana ayat untuk mendengarnya |
| 4. Latihan membaca | Setiap ayat dalam tiga mod: **DENGAR**, **IKUT BACA**, **BACA SENDIRI** (8 saat tanpa suara) |
| 5. Teka perkataan | 5 soalan, 3 pilihan. Boleh cuba lagi: 10, 5 atau 2 markah |
| 6. Cabaran pembaca cilik | 5 perkataan rawak (5 saat setiap satu) dan satu ayat (8 saat) dibaca sebelum audio dimainkan. Guru tekan **Betul!** atau **Cuba lagi** |
| 7. Penutup | Keputusan murid, kemudian ucapan tahniah |

28 bintang dikumpul: perkataan 10, cerita 1, latihan 6, teka perkataan 5, cabaran 6.
Nama murid pada paparan keputusan tidak disimpan atau dihantar ke mana-mana.

Aplikasi ini **tidak menilai sebutan secara automatik**. Bintang perkataan dan latihan diberi apabila latihan selesai; Babak 6 dinilai oleh guru.

## Kawalan

KEMBALI · ULANG AUDIO · JEDA/SAMBUNG · SETERUSNYA · MAIN SEMULA · Babak · sari kata · muzik · suara · skrin penuh.
JEDA menghentikan semuanya sekali gus: video, suara, muzik, animasi dan kira detik.
Papan kekunci atau alat tukar slaid: `→` / `Page Down` seterusnya · `←` / `Page Up` kembali · `Space` atau `J` jeda · `R` ulang audio · `1` `2` `3` pilih jawapan atau mod bacaan · `F` skrin penuh · `M` muzik.

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain dan butang: `sumber/pemain.js`, `sumber/gaya-tambahan.css`. Suara: `sumber/naskhah.py`, kemudian `sumber/sukukata.py` (sela suku kata dan masa serlahan). Lakonan 3D: `sumber/adegan.js`; kedai dan barang: `../enjin/tiga/kedai.js`. Versi MP4: `sumber/tayang.mjs`. Enjin bersama dan langkah membina semula: [`../enjin/README.md`](../enjin/README.md).

Bina semula ikut langkah enjin, dengan dua langkah tambahan: `python sumber/sukukata.py KERJA .` selepas `2_jadual.py`, dan `sh sumber/gambar.sh` selepas `rakam.mjs`.
