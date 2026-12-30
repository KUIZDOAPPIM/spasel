"""Naskhah dan susunan masa. Isi mengikut buku teks Matematik (Transisi Tahun 1), tema Dunia di Sekeliling Saya, Misteri Cuaca, muka surat 32:
Aktiviti 1 Titisan Hujan (kad awan bernombor 1 hingga 10 pada tali, padankan bilangan titis air hujan dengan nombor)."""
C, A, W, H = "cikgu", "amir", "awan", "kira"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -12, 4, 1), kira=(Y, -32, 8, 1.04), amir=(O, -24, 16, 1.24), awan=(Y, -20, 26, 1.30))
NM = ["satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "lapan", "sembilan", "sepuluh"]
B = [("b1", A, "Hai, kawan-kawan! Apa khabar hari ini?"), ("b2", W, "Selamat datang ke dunia titisan hujan!"), ("b3", A, "Hari ini kita akan belajar Matematik bersama-sama!"), ("b4", W, "Mari kita belajar mengira nombor, dari satu hingga sepuluh!"), ("b5", C, "Jom kira titisan hujan!"),
     ("n0", C, "Kenali nombor satu hingga sepuluh. Kira bersama-sama, ya!")]
for i, n in enumerate(NM, 1): B += [(f"n{i}a", C, f"Ini nombor {n}. Mari kira {n} titisan hujan!"), (f"n{i}b", H, ", ".join(NM[:i]).capitalize()+"!"), (f"n{i}c", W, f"{n.capitalize()}!")]
B += [("k1", C, "Aktiviti satu! Berapa banyakkah titisan hujan yang kamu nampak?"), ("p1", A, "Aktiviti dua! Mari gantungkan kad titisan hujan pada nombor yang betul."), ("p2", W, "Kira dahulu, kemudian padankan!"),
      ("s1", W, "Alamak! Nombor kita sudah bercampur!"), ("s2", A, "Ayuh, susun nombor!"), ("t1", W, "Teka nombor tersembunyi! Siapakah saya?"), ("q0", C, "Kuiz Matematik ceria!"),
      ("z1", C, "Tahniah, kawan-kawan!"), ("z2", C, "Hari ini kita telah belajar mengenal nombor satu hingga sepuluh."), ("z3", C, "Kita juga telah belajar mengira titisan hujan, dan memadankan bilangan dengan nombor yang betul."), ("z4", C, "Teruskan belajar, dan teruskan mengira!"),
      ("z5", A, "Saya pandai Matematik!"), ("z6", W, "Saya hebat mengira!"), ("z7", C, "Jumpa lagi, dalam pembelajaran seterusnya!")]
LEPAS = [*[(f"m{i}", H, n.capitalize()+".") for i, n in enumerate(NM, 1)], *[(f"h{i}", H, ", ".join(NM[:i]).capitalize()+"!") for i in range(1, 11)],
    ("tekan", C, "Tekan nombor, kemudian sebut bersama-sama."), ("berapa", C, "Berapa banyakkah titisan hujan yang kamu nampak?"), ("betul", C, "Wah! Pandainya kamu mengira!"), ("salah", C, "Tak mengapa, mari kita kira sekali lagi!"),
    ("padan", C, "Kira titisan hujan pada kad. Kemudian, seret kad kepada nombor yang betul."), ("padanS", C, "Syabas! Semua kad sudah dipadankan!"),
    ("naik", C, "Susun nombor daripada satu hingga sepuluh."), ("turun", C, "Cabaran kedua! Susun nombor daripada sepuluh hingga satu."), ("hebat", C, "Syabas! Kamu memang hebat!"),
    ("t1s", W, "Saya mempunyai lima titisan hujan. Siapakah saya?"), ("t2s", W, "Saya datang selepas nombor tujuh. Siapakah saya?"), ("t3s", W, "Saya datang sebelum nombor tiga. Siapakah saya?"), ("t4s", W, "Saya berada di antara nombor lapan dengan nombor sepuluh. Siapakah saya?"), ("t5s", W, "Saya mempunyai sepuluh titisan hujan. Siapakah saya?"),
    *[(f"sy{i}", W, f"Betul! Saya nombor {NM[i-1]}!") for i in (5, 8, 2, 9, 10)],
    ("q1s", C, "Berapakah bilangan titisan hujan dalam gambar?"), ("q2s", C, "Apakah nombor selepas enam?"), ("q3s", C, "Apakah nombor sebelum sembilan?"), ("q4s", C, "Berapakah bilangan, jika terdapat lapan titisan hujan?"), ("q5s", C, "Nombor manakah mewakili sepuluh titisan hujan?"),
    ("q1j", C, "Betul! Ada enam titisan hujan."), ("q2j", C, "Betul! Selepas enam ialah tujuh."), ("q3j", C, "Betul! Sebelum sembilan ialah lapan."), ("q4j", C, "Betul! Bilangannya ialah lapan."), ("q5j", C, "Betul! Nombor sepuluh mewakili sepuluh titisan hujan."),
    ("g5", C, "Wira Matematik hebat!"), ("g4", C, "Syabas, cemerlang!"), ("g3", C, "Bagus, teruskan usaha!"), ("g0", C, "Jom cuba lagi!"), ("jumpa", C, "Saya pandai mengira! Jumpa lagi!")]
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    v("buka"); b("b0"); w(3.6); b("b1"); c("b1", .3); w(.4); b("b2"); c("b2", .35); w(.4); b("b3"); c("b3", .3); w(.4); b("b4"); c("b4", .3); w(.5); b("b5"); c("b5", .7); w(3.0)
    v("kenal"); c("n0", .6); w(1.0)
    for i in range(1, 11): v(f"n{i}"); b(f"n{i}"); c(f"n{i}a", .5); b(f"n{i}k"); c(f"n{i}b", .45); w(.35); b(f"n{i}s"); c(f"n{i}c", .1); b(f"n{i}u"); w(2.0)
    v("kiraV"); c("k1", .6); w(1.2)
    v("padanV"); b("p1"); c("p1", .6); w(.3); b("p2"); c("p2", .25); w(1.2)
    v("susunV"); b("s1"); c("s1", .6); w(.3); b("s2"); c("s2", .25); w(1.6)
    v("tekaV"); c("t1", .7); w(1.3)
    v("kuizV"); c("q0", .6); w(1.5)
    for i in (3, 5, 7, 9, 10, 6, 8): loop(f"k{i}", 4)
    loop("lapang", 4); loop("sorok", 4); loop("fikir", 4); loop("sorak", 3); loop("cuba", 3); loop("pesta", 5)
    v("tutup"); b("z1"); c("z1", .6); w(.4); b("z2"); c("z2", .3); w(.4); b("z3"); c("z3", .3); w(.4); b("z4"); c("z4", .3); w(.5); b("z5"); c("z5", .4); w(.4); b("z6"); c("z6", .3); w(.5); b("z7"); c("z7", .4); w(3.2)
