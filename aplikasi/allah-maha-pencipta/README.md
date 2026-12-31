# Kisah Kelahiran Nabi Muhammad SAW dan Allah Maha Pencipta

Video animasi 3D interaktif **Pendidikan Islam, Transisi Tahun Satu**, tema *Dunia di Sekeliling Saya* (Aktiviti 1 dan 2). **BERSAMA CIKGU SYAZONE**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/allah-maha-pencipta/`.

## Versi video

`output/allah-maha-pencipta.mp4` ialah versi tayangan 1920×1080 (6 minit 18 saat). Empat soalan dengan masa berfikir 5 saat sudah dimasukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pembukaan | Dua orang murid memberi salam dan mengenalkan dua misi |
| Misi 1: Kisah Tahun Gajah | Kota Makkah, tentera bergajah dan burung Ababil, kemudian **susun empat gambar** mengikut urutan cerita |
| Jom berselawat | Dengar, baca bersama-sama, kemudian selawat **tiga kali** sambil bunga berkembang |
| Misi 2: Allah Maha Pencipta | Singa, zirafah, gajah, zebra dan monyet serta keunikannya, kemudian **5 teka gambar** |
| Jom uji minda | **4 soalan** A, B, C dengan 5 saat untuk berfikir |
| Penutup | Rumusan dan *Jom jadi murid yang baik!* |

Jumlah 11 bintang. Markah (4) ialah bilangan jawapan yang betul pada cubaan pertama. Markah tidak ditolak apabila masa tamat.

### Adab dan kandungan

- **Nabi Muhammad SAW tidak digambarkan** dalam apa-apa bentuk dan tiada dialog atau suara direka bagi baginda. Kelahiran baginda diceritakan melalui suara pencerita, langit malam, fajar dan nama baginda sahaja.
- Kisah tentera bergajah ditunjukkan tanpa kecederaan atau kematian: tentera berpatah balik.
- Rupa Kaabah, kota Makkah dan burung Ababil ialah ilustrasi untuk kanak-kanak, bukan gambaran sejarah yang tepat.

### Semakan guru

- **Bacaan selawat ialah suara sintetik komputer.** Sila semak sebutannya dan pimpin bacaan yang betul di dalam kelas.
- Haiwan monyet, permainan susun cerita, teka gambar dan selawat tiga kali ialah tambahan kepada aktiviti asal.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `F` skrin penuh · `M` muzik.

## Bunyi dan fon

Suara ialah suara sintetik Bahasa Melayu dan Arab. Bunyi haiwan dan semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT). Fon tulisan Arab: lihat `sumber/LESEN-FON-Doa-OFL.txt`.

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Langkah khas (selawat): `sumber/babak.js`, `sumber/gaya-tambahan.css`, `sumber/papan.js`. Suara: `sumber/naskhah.py`. Kesan bunyi: `sumber/bunyi_babak.py`, `sumber/haiwan_bunyi.py`. Lakonan 3D: `sumber/adegan.js`; kota Makkah: `../enjin/tiga/makkah.js`; lembah dan padang: `../enjin/tiga/lembah.js`. Gambar kad: `node sumber/gambar.mjs`. Versi MP4: `sumber/tayang.mjs`. Pemain bersama: `../enjin/web/teras.js`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md). Selepas versi MP4 siap diadun:

```sh
sh ../allah-maha-pencipta/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs allah-maha-pencipta --satu ../allah-maha-pencipta/index.html
```
