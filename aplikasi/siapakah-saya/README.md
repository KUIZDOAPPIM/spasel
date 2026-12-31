# Siapakah Saya? Makanan Kegemaran Saya!

Video animasi 3D interaktif **Bahasa Melayu Transisi Tahun 1**, subtema Misteri Alam Rimba, buku teks muka surat 38 (Aktiviti 1: Siapakah Saya? dan Aktiviti 2: Makanan Kegemaran Saya!). Amir, Aisyah dan Rimba si awan meneroka alam rimba dan mengenali enam haiwan. **CikguSyazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/siapakah-saya/`.

## Versi video

`output/siapakah-saya.mp4` ialah versi tayangan 1080p (14 minit 15 saat). Masa untuk meneka, menjawab dan membaca sudah dimasukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pembukaan | Bertemu Amir, Aisyah dan Rimba; misi *Siapakah Saya?* bermula |
| Siapakah saya? | 6 misi: dengar tiga petunjuk, teka dalam 5 saat, kemudian sebut nama haiwan mengikut suku kata |
| Jom teka nama haiwan | 6 bayang-bayang dalam susunan rawak, 3 pilihan jawapan |
| Ciri-ciri haiwan | Pilih kad haiwan dan tonton ciri-cirinya |
| Makanan kegemaran saya | Makanan enam haiwan |
| Kraf haiwan | 6 langkah membuat ikan kertas yang boleh membuka mulut |
| Siapa makan apa? | Seret haiwan kepada makanannya (atau tekan haiwan, kemudian makanan) |
| Bina ayat | 5 ayat; pilih perkataan, lihat ayat lengkap dan baca dengan kuat |
| Kuiz akhir | 5 soalan, markah dikira automatik, kemudian Sijil Pengembara Cilik Alam Rimba (nama boleh ditaip dan sijil boleh dicetak) |
| Penutup | *Kenali haiwan, sayangi alam! Saya hebat berbahasa Melayu!* |

Jumlah 28 bintang: 6 teka nama, 6 ciri-ciri, 6 padanan, 5 ayat dan 5 kuiz. Markah kuiz ialah bilangan jawapan yang betul pada cubaan pertama.

### Catatan untuk guru

- **Gunting digunakan dengan pengawasan guru sahaja.** Tekan PAUSE pada setiap langkah kraf supaya murid sempat menyiapkannya.
- Bacaan murid dalam Bina Ayat **tidak dinilai** oleh aplikasi; guru yang mendengar dan membimbing.
- Nama pada sijil tidak disimpan dan tidak dihantar ke mana-mana.
- Makanan kura-kura dan burung berbeza mengikut spesies. Dalam padanan, setiap haiwan ada satu kad makanan yang ditetapkan, walaupun ada haiwan yang berkongsi makanan.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` atau `1` hingga `3` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi

Suara watak dan haiwan ialah suara sintetik Bahasa Melayu. Semua kesan bunyi (termasuk suasana hutan, ngauman dan bunyi gajah) disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`, `sumber/papan.js`. Suara: `sumber/naskhah.py`, kemudian `sumber/gabung.py` (suara beramai-ramai). Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; haiwan, makanan, hutan dan alat kraf: `../enjin/tiga/hutan.js` dan `../enjin/tiga/hutan_set.js`. Gambar kad dan bayang-bayang: `node sumber/gambar.mjs` menghasilkan `sumber/gambar.js`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `kembara`). Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs siapakah-saya
sh ../siapakah-saya/sumber/ringan.sh   # selepas MP4 siap: mampatkan klip
node bina.mjs siapakah-saya --satu ../siapakah-saya/index.html
```
