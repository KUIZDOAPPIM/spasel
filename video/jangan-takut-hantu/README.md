# JANGAN TAKUT HANTU! Apa sebenarnya yang kita takutkan?

Video seram Islamik, 120 saat, 16:9, 24 fps, Bahasa Melayu Malaysia.

| Fail | Kegunaan |
|---|---|
| `jangan-takut-hantu-4k.mp4` | Versi utama 3840x2160 |
| `jangan-takut-hantu-1080p.mp4` | Versi ringan untuk WhatsApp / pratonton |
| `jangan-takut-hantu.srt` | Sarikata berasingan (sarikata juga sudah dibakar dalam video) |

## Babak dan skrip suara

| Masa | Visual | Suara |
|---|---|---|
| 0:00 | Rumah kampung, kabus, kelibat di tingkap; **kejutan 1 (0:15)**; tajuk | Tengah malam. Sebuah rumah lama di hujung kampung. Kata orang, rumah ini berhantu. Cuba lihat, tingkap itu. |
| 0:20 | Aiman terjaga, lorong gelap, tapak kaki; **kejutan 2 (0:41)** | Tiba-tiba, ada suara memanggil nama anda. Dari hujung lorong yang gelap. Kemudian, bunyi tapak kaki. Semakin dekat. Semakin dekat. Jangan toleh. |
| 0:45 | Pelita, al-Quran, kucing, langsir ditiup angin, lorong yang rupanya kosong | Berhenti. Apa sebenarnya yang kita takutkan? Islam mengakui kewujudan jin. Ia disebut di dalam al-Quran. Tetapi, bukan semua kejadian pelik berpunca daripada makhluk halus. Mungkin cuma angin. Kayu lama. Atau minda kita sendiri. Jangan mudah percaya cerita hantu. |
| 1:11 | Membaca al-Quran, berdoa, berzikir | Apabila takut datang, kembalilah kepada Allah. Bacalah Ayat Kursi. Surah Al-Ikhlas. Al-Falaq. Dan An-Nas. Amalkan doa, zikir, dan bacaan al-Quran. Jauhi khurafat, tahyul, dan syirik. Mohonlah perlindungan hanya kepada Allah Subhanahu wa Taala. |
| 1:40 | Subuh, cahaya matahari, kredit | Subuh tiba. Kegelapan pun berlalu. Jangan takut kepada hantu. Takutlah kepada Allah. Kerana Allah bersama orang yang bertakwa. |

## Rujukan agama

Tiada hadis digunakan dan tiada ayat dipetik secara langsung; video hanya menyebut rujukan:
kewujudan jin (Surah Al-Jinn, 72; Az-Zariyat 51:56), Ayat Kursi (Al-Baqarah 2:255), Al-Ikhlas (112), Al-Falaq (113), An-Nas (114),
Allah bersama orang yang bertakwa (An-Nahl 16:128). Sila minta orang yang berautoriti menyemak sebelum siaran rasmi.

## Cara dibuat (`src/`)

`skrip.py` (skrip dan masa), `1_suara.py` (suara AI ms-MY-OsmanNeural, didalamkan), `prom.py` + `2_teks.py` + `3*_*.py` (imej Z-Image Turbo),
`5_plat.py` (naik taraf dan peta kedalaman), `4_audio.py` + `4b_kuasai.sh` (muzik dan kesan bunyi disintesis sendiri), `6_video.py` (komposit, sarikata), `7_gabung.sh` (render akhir).

Imej sumber dijana pada 1536x864 lalu dinaik taraf; teks, kabus, debu dan bijirin dirender terus pada 4K.
