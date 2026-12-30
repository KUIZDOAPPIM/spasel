# Badan Saya Kepunyaan Saya

Video animasi 3D interaktif **Alam dan Manusia: Pembelajaran Bersepadu, Transisi Tahun 1**, tema Saya Sihat, Saya Selamat, bersama Amir, Aina, Cikgu, ibu, ayah dan doktor.
Isi mengikut buku teks muka surat 61: badan saya kepunyaan saya, sentuhan selamat dan sentuhan tidak selamat. Nadanya positif: tiada babak menakutkan dan tiada nada mengaibkan.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/badan-saya/`.

## Versi video

`output/badan_saya.mp4` ialah versi tayangan 1080p (7 minit 28 saat) dengan permainan dan soal jawab bermasa.

## Isi

| Babak | Murid buat apa |
|---|---|
| Selamat datang | Bertemu Amir dan Aina |
| Kenali badan saya | Sembilan anggota badan |
| Mana mata kamu? | Tunjuk mata, hidung dan tangan sendiri |
| Badan saya hak saya | Bahagian peribadi: dilindungi oleh pakaian dalam atau pakaian renang |
| Siapa boleh menyentuh badan saya? | Ibu, doktor, dan masa untuk berkata TIDAK |
| Tiga langkah melindungi diri | Katakan TIDAK, jauhkan diri, beritahu orang dewasa yang dipercayai |
| Permainan: Selamat atau tidak selamat? | 5 situasi, markah penuh 50 |
| Soal jawab | 4 soalan, 5 saat berfikir setiap satu |
| Penutup | *Saya berani. Saya bijak. Saya selamat!* |

Jumlah 9 bintang: 5 situasi dan 4 soalan.

### Catatan untuk guru

- Buku teks meminta guru memperkenalkan anggota seksual dengan nama yang betul. Video ini sengaja tidak menyebut atau menunjukkannya. Senarai nama dan cadangan cara menyampaikannya ada dalam **Nota Guru** (menu babak).
- “Seseorang” yang meminta perkara tidak selamat ditunjukkan sebagai bidak tanpa wajah, kerana orang itu boleh jadi sesiapa sahaja, termasuk orang yang dikenali.
- Nota Guru juga menerangkan tindakan jika murid bercerita tentang sentuhan tidak selamat: dengar dengan tenang, jangan salahkan murid, maklumkan kepada pihak sekolah dan hubungi Talian Kasih 15999.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` `B` atau `1` `2` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi

Suara watak ialah suara sintetik Bahasa Melayu. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks, soalan dan Nota Guru: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; dunia pelangi dan bidak: `../enjin/tiga/selamat.js`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs badan-saya                                 # versi berbilang fail, diperlukan oleh video.mjs
sh ../badan-saya/sumber/ringan.sh                        # selepas MP4 siap: mampatkan klip
node bina.mjs badan-saya --satu ../badan-saya/index.html # versi satu fail
```
