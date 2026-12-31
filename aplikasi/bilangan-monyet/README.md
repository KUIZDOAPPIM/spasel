# Berapakah Bilangan Monyet?

Video animasi 3D interaktif **Matematik, Program Transisi Tahun Satu**. Tema *Dunia di Sekeliling Saya*, subtema *Misteri Alam Rimba*, Aktiviti 1. Momo, Miko, Mimi dan seekor buaya lucu membantu murid mengira dan memahami operasi tolak. **CIKGU SYAZONE · #CikguSyazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik, gambar dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/bilangan-monyet/`.

## Versi video

`output/bilangan-monyet.mp4` ialah versi tayangan 1920×1080 (4 minit 26 saat). Dua masa berfikir 5 saat sudah dimasukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Pembukaan | Momo muncul dari sebalik pokok dan mengajak belajar Matematik |
| Jom kenal monyet! | Kira monyet di atas pokok: 1 + 1 + 1 = 3 |
| Monyet dan buaya | Cerita: dua ekor turun dan dimakan buaya (kepulan awan kartun sahaja). 3 – 2 = ? dengan 5 saat untuk berfikir |
| Jom kira bersama! | Kira 1, 2, 3; dua ekor pergi; 3 – 2 = 1 (TIGA, DUA, SATU) dan maksud penolakan |
| Jom menyanyi! | Lagu asal ringkas; selepas setiap baris, giliran murid mengikut lirik |
| Jom guna boneka! | Tangan guru dengan tiga boneka jari, kemudian **3 aktiviti**: tekan monyet untuk menurunkannya (3 – 2, 4 – 1, 5 – 3) |
| Cabaran Matematik! | **5 soalan** dengan papan markah dan bintang. Soalan pertama: 5 – 2, pilihan A 2, B 3, C 4 |
| Penutup ceria | Tiga isi penting dan *Anda hebat Matematik!* |

Jumlah 8 bintang: 3 aktiviti dan 5 soalan. Markah ialah bilangan jawapan yang betul pada cubaan pertama. Jika jawapan salah, monyet yang tinggal dikira seekor demi seekor dan murid boleh memilih semula. Masa 5 saat hanya untuk berfikir; markah tidak ditolak apabila masa tamat.

### Catatan untuk guru

- Lagu di dalam aplikasi ialah lagu baharu dengan jalan cerita yang sama. Lagu “Monyet dan Buaya” seperti di dalam buku teks tidak disertakan; guru boleh memainkannya berasingan.
- Babak buaya hanya lakonan. Selepas itu kedua-dua monyet muncul semula dengan selamat.
- Aktiviti 4 – 1 dan 5 – 3 serta soalan kuiz kedua hingga kelima ialah latihan tambahan yang tiada di dalam buku teks.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `C` pilih jawapan · `1` hingga `5` tekan monyet · `F` skrin penuh · `M` muzik.

## Bunyi

Suara ialah suara sintetik Bahasa Melayu. Semua kesan bunyi disintesis. Muzik dan lagu asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`, `sumber/papan.js`. Suara: `sumber/naskhah.py`, `sumber/gabung.py` (suara beramai-ramai) dan `sumber/irama.py` (lagu). Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; monyet, buaya, pokok dan boneka: `../enjin/tiga/monyet.js`. Gambar permainan: `node sumber/gambar.mjs` menghasilkan `sumber/gambar.js`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `makanan`). Dari `audio/`, susunannya ialah `1_suara.py`, `gabung.py`, `irama.py`, `2_jadual.py`, `3_muzik.py`, kemudian klip dan `4_klip.py`. Selepas versi MP4 siap diadun:

```sh
sh ../bilangan-monyet/sumber/ringan.sh          # dari enjin/; mampatkan klip untuk versi satu fail
node bina.mjs bilangan-monyet --satu ../bilangan-monyet/index.html
```
