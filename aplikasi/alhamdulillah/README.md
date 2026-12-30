# Alhamdulillah

Video animasi 3D interaktif **Pendidikan Islam Transisi Tahun 1**, tema Dunia di Sekeliling Saya (Misteri Cuaca), buku teks muka surat 34 (Aktiviti 1: Alhamdulillah, Aktiviti 2: Cantiknya Tulisan Saya), bersama Amir dan Aisyah. **CikguSyazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/alhamdulillah/`.

## Versi video

`output/alhamdulillah.mp4` ialah versi tayangan 1080p (10 minit 16 saat). Setiap aktiviti memberi masa untuk membaca, menulis atau berfikir sebelum jawapan ditunjukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Selamat datang | Bertemu Amir dan Aisyah di kampung |
| Cerita hujan | Melihat hujan turun dan menjawab "Apakah yang kamu nampak apabila hujan turun?" |
| Manfaat hujan | Lima manfaat: tumbuhan, air, petani, haiwan, alam. Alhamdulillah! |
| Doa ketika hujan | Dengar guru, baca bersama, baca sendiri. Tekan mana-mana perkataan untuk mendengar bahagian itu |
| Tulis Jawi | ڤانس، هوجن، مندوڠ: eja huruf, surih dengan jari atau tetikus, kemudian tulis sendiri |
| Teka simbol cuaca | 5 soalan: panas, hujan atau mendung |
| Kenali tulisan Jawi | Seret gambar kepada perkataan Jawi yang betul |
| Saya anak yang bersyukur | 5 soalan kuiz, markah dikira automatik |
| Penutup | *Hujan membawa manfaat. Bersyukurlah atas nikmat Allah.* |

Jumlah 17 bintang: 1 doa, 3 perkataan Jawi, 5 teka cuaca, 3 padanan dan 5 kuiz. Markah kuiz ialah bilangan jawapan yang betul pada cubaan pertama.

### Catatan untuk guru

- **Bacaan doa ialah suara komputer.** Guru perlu mendengarnya dahulu, memperdengarkan bacaan sendiri dan membetulkan sebutan murid.
- Teks doa dan ejaan ڤانس mengikut buku teks. Ejaan هوجن dan مندوڠ disemak dengan kamus dalam talian; sahkan dengan daftar kata Jawi sekolah.
- Surihan memeriksa sama ada jari mengikut laluan pena dari kanan ke kiri. "Tulis sendiri" tidak dinilai.
- Nota Guru ada dalam menu babak.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Padanan: seret gambar dengan tetikus atau jari, atau tekan gambar kemudian tekan ruangnya. Surih: mula pada bulatan hijau dan ikut tulisan; tekan **Tunjuk cara** untuk melihat contoh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` atau `1` hingga `3` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi

Suara watak ialah suara sintetik Bahasa Melayu, dan bacaan doa ialah suara sintetik bahasa Arab. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT).

## Fon

Doa: Noto Naskh Arabic. Tulisan Jawi: Scheherazade New. Kedua-duanya berlesen SIL OFL 1.1 (`sumber/LESEN-FON-*.txt`).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`. Suara: `sumber/naskhah.py`, kemudian `sumber/gabung.py` (bacaan beramai-ramai). Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; rumah, kampung, tingkap dan bilik darjah: `../enjin/tiga/kampung.js`. Laluan pena Jawi: `sumber/jawi.json`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `cuaca`). Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs alhamdulillah
sh ../alhamdulillah/sumber/ringan.sh   # selepas MP4 siap: mampatkan klip
node bina.mjs alhamdulillah --satu ../alhamdulillah/index.html
```
