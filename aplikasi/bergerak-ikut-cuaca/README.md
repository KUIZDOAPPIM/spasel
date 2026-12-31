# Jom Bergerak Ikut Cuaca

Video animasi 3D interaktif **Pendidikan Jasmani Transisi Tahun 1**, tema Dunia di Sekeliling Saya (Misteri Cuaca), buku teks muka surat 36 (Aktiviti 1: Lompat Lopak Air, Aktiviti 2: Bergerak Ikut Cuaca), bersama Amir, Aisyah dan Awan. **CikguSyazone**.

## Cara buka

`index.html` ialah **satu fail lengkap**: video, suara, muzik dan fon semuanya di dalamnya. Muat turun fail itu sahaja, klik dua kali dan tekan **MULA**. Tidak perlu internet dan tidak perlu dipasang.

Untuk pautan awam, hidupkan GitHub Pages (Settings → Pages) dan buka `aplikasi/bergerak-ikut-cuaca/`.

## Versi video

`output/bergerak-ikut-cuaca.mp4` ialah versi tayangan 1080p (12 minit 56 saat). Masa untuk melompat, bergerak, berehat dan berfikir sudah dimasukkan.

## Isi

| Babak | Murid buat apa |
|---|---|
| Selamat datang | Bertemu Amir, Aisyah dan Awan |
| Lompat lopak air | Semak keselamatan, lihat enam langkah, bantu Amir melompat ke lima gelung, kemudian melompat sendiri lima kali dengan rehat |
| Bergerak ikut cuaca | Empat misi (panas, hujan, berangin, ribut), 10 saat setiap satu; skrin "Pilih cuaca" untuk guru |
| Cuaca apa? Jom bergerak! | Empat kad misteri secara rawak, 5 saat setiap satu |
| Cabaran pergerakan cuaca | Empat pusingan berturut-turut, 10 saat setiap satu |
| Kuiz ringkas | 5 soalan, markah dikira automatik |
| Penutup | *Badan sihat, badan cergas!* |

Jumlah 28 bintang: 5 gelung, 5 lompatan, 4 misi, 1 pilih cuaca, 4 kad, 4 cabaran dan 5 kuiz. Markah kuiz ialah bilangan jawapan yang betul pada cubaan pertama.

### Keselamatan

- **Jangan buat aktiviti di luar ketika hujan lebat, ribut atau petir sebenar.** Aktiviti ribut hanya simulasi di dalam dewan atau bilik darjah.
- Pilih kawasan yang lapang dan tidak licin. Jarak antara murid sekurang-kurangnya satu depa.
- Aplikasi **tidak mengesan pergerakan murid**. Bintang aktiviti diberi selepas masa tamat, jadi guru perlu memerhati dan membetulkan gerakan.
- Skrin menunjukkan arah seperti cermin: apabila Aisyah menyebut "kiri", murid bergerak ke arah yang sama seperti pada skrin.

## Kawalan

`‹` kembali · **MULA** · **PAUSE** · **ULANG** · **SETERUSNYA** · babak · sari kata · muzik · suara · skrin penuh.
Papan kekunci atau alat tukar slaid: `→` seterusnya · `←` kembali · `Space` mula atau pause · `R` ulang · `A` hingga `E` atau `1` hingga `5` pilih jawapan, cuaca atau kad · `F` skrin penuh · `M` muzik.

## Bunyi

Suara watak ialah suara sintetik Bahasa Melayu. Semua kesan bunyi disintesis. Muzik asal, dimainkan dengan FluidR3 GM (MIT).

## Ubah suai

Teks dan soalan: `sumber/apl.mjs`. Pemain: `sumber/pemain.js`, `sumber/gaya-tambahan.css`, `sumber/papan.js`. Suara: `sumber/naskhah.py`, kemudian `sumber/gabung.py` (suara beramai-ramai). Kesan bunyi: `sumber/bunyi_babak.py`. Lakonan 3D: `sumber/adegan.js`; gerakan senaman: `../enjin/tiga/gerakan.js`. Versi MP4: `sumber/tayang.mjs`.

Langkah membina semula ada dalam [`../enjin/README.md`](../enjin/README.md) (muzik `cuaca`). Aplikasi ini berakhir dengan versi satu fail:

```sh
node bina.mjs bergerak-ikut-cuaca
sh ../bergerak-ikut-cuaca/sumber/ringan.sh   # selepas MP4 siap: mampatkan klip
node bina.mjs bergerak-ikut-cuaca --satu ../bergerak-ikut-cuaca/index.html
```
