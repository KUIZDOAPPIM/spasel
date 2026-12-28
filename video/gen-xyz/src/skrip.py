"""Skrip suara: satu-satunya sumber bagi suara, sari kata dan masa syot. (id, teks, kadar %, nada Hz, jeda selepas dalam saat)"""
import re
BARIS = [
 ("h1", "Kalau kau lahir zaman kaset, kau Gen X.", 19, 3, 0.1),
 ("h2", "Kalau membesar dengan Friendster, kau Gen Y.", 20, 4, 0.1),
 ("h3", "Kalau tak boleh hidup tanpa TikTok, kau mungkin Gen Z!", 21, 6, 0.18),
 ("h4", "Tapi ada 5 fakta menarik yang korang wajib tahu!", 20, 5, 0.32),
 ("x1", "Fakta satu: Gen X. Lahir 65 sampai 80.", 16, 1, 0.12),
 ("x2", "Membesar masa dunia beralih, dari analog ke digital.", 18, 1, 0.12),
 ("x3", "Kaset tergulung? Pusing guna pensel. TV bersemut? Ketuk sikit!", 18, 5, 0.22),
 ("x4", "Dari surat ke e-mel. Nak borak? Jumpa terus!", 18, 2, 0.32),
 ("y1", "Fakta dua: Gen Y, Millennials. Lahir 81 sampai 96.", 18, 2, 0.12),
 ("y2", "Membesar bersama internet. Friendster, MySpace, Facebook.", 19, 3, 0.14),
 ("y3", "Telefon Nokia pula? Kalau jatuh, lantai yang retak.", 17, 5, 0.3),
 ("y4", "Merekalah jambatan, dari CD dan MP3, sampai ke streaming.", 18, 2, 0.32),
 ("z1", "Fakta tiga: Gen Z. Lahir 97 sampai 2012.", 19, 4, 0.12),
 ("z2", "Membesar dengan telefon pintar. TikTok, Instagram, YouTube, memang makanan harian.", 21, 4, 0.14),
 ("z3", "Aplikasi baru? Sekejap dah mahir. Juruteknik IT rasmi keluarga!", 19, 6, 0.32),
 ("b1", "Fakta empat: beza paling ketara!", 18, 4, 0.12),
 ("b2", "Gen X, telefon rumah. Gen Y, telefon Nokia. Gen Z, smartphone.", 18, 3, 0.16),
 ("b3", "Muzik pula? Kaset. CD, MP3. Spotify, YouTube Music.", 18, 3, 0.32),
 ("s1", "Tapi fakta kelima, satu persamaan.", 9, -1, 0.14),
 ("s2", "Setiap generasi ada nostalgia, pengalaman, dan cara tersendiri melihat dunia.", 10, -1, 0.32),
 ("c1", "Jadi, anda generasi apa?", 17, 5, 0.14),
 ("c2", "Tinggalkan tahun kelahiran anda di ruang komen!", 18, 4, 0.14),
 ("c3", "Like, share, dan subscribe CikguSyazone!", 17, 5, 0),
]
V0, EKOR = .15, 2.6
LAFAZ = {"Gen": "Jen", "X": "Eks", "Y": "Wai", "Z": "Zee", "Friendster": "Frenster", "TikTok": "Tiktok", "MySpace": "Maispes", "Facebook": "Fesbuk", "Millennials": "Milenials", "CD": "Sidi", "MP3": "Empitri", "streaming": "striming",
         "YouTube": "Yutiub", "IT": "Aiti", "TV": "Tivi", "smartphone": "smartfon", "Spotify": "Spotifai", "Music": "Miusik", "Like": "Laik", "share": "syer", "subscribe": "sabskraib", "CikguSyazone": "Cikgu Syazon", "5": "lima",
         "65": "enam puluh lima", "80": "lapan puluh", "81": "lapan puluh satu", "96": "sembilan puluh enam", "97": "sembilan puluh tujuh", "2012": "dua ribu dua belas", "Aplikasi": "Aplikasi"}
def sebut(k): m = re.match(r"^(\W*)(.*?)(\W*)$", k); return m[1]+LAFAZ.get(m[2], m[2])+m[3]
SEBUT = lambda s: " ".join(sebut(k) for k in s.split()); TULIS = lambda s: s
