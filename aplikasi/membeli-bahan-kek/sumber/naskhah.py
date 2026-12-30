"""Naskhah dan susunan masa. Teks cerita dikekalkan daripada buku teks BM Tahun 2 KSSR, muka surat 4 (Membaca: Membeli Bahan Kek)."""
KATA = ["telur", "mentega", "gula", "esen vanila", "tepung gandum", "belon", "topeng", "kek", "troli", "kaunter"]
AYAT = ["Encik Jamil membawa anak-anaknya ke Kedai Kek Aneka.", "Mereka hendak membeli bahan untuk membuat kek.", "Hana dan kakaknya mencari telur, mentega, gula, esen vanila dan tepung gandum.",
        "Mereka juga membeli belon dan topeng.", "Kesemua barang itu dimasukkan ke dalam troli.", "Kemudian, mereka ke kaunter untuk membuat bayaran."]
P = "pencerita"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(pencerita=(Y, -12, 4, 1), cerita=(Y, -20, 4, 1), perlahan=(Y, -36, 4, 1), suku=(Y, -48, 4, 1), sebut=(Y, -22, 4, 1), jamil=(O, -8, -4, .98), hana=(Y, -26, 18, 1.24), kakak=(Y, -26, 10, 1.12), abang=(O, -28, 16, 1.24), juruwang=(Y, -6, -6, .95))
B = [("b1", "jamil", "Hari ini kita akan pergi ke Kedai Kek Aneka untuk membeli bahan membuat kek!"), ("b2", "hana", "Wah! Seronoknya! Saya suka makan kek!"), ("b3", P, "Membeli Bahan Kek."),
     ("k1", "juruwang", "Selamat datang ke Kedai Kek Aneka!"), ("k2", P, "Mari kenali perkataan."), ("r1", "hana", "Jom membaca cerita!"),
     *[(f"a{i}", "cerita", t) for i, t in enumerate(AYAT, 1)],
     ("l0", "hana", "Jom kita membaca bersama-sama!"), ("t1", "abang", "Jom main teka perkataan!"), ("c1", "kakak", "Cabaran pembaca cilik! Baca dengan kuat dan jelas."),
     ("z1", P, "Syabas! Kamu telah berjaya belajar membaca perkataan dan ayat dengan sebutan yang betul."), ("z2", P, "Teruskan membaca setiap hari!"), ("z3", "hana", "Tahniah, pembaca cilik!")]
# dimainkan oleh aplikasi (bukan di dalam klip): i = Ini ialah..., s = perlahan ikut suku kata, n = biasa, d = bacaan ayat, p = bacaan ayat perlahan
LEPAS = [(f"i{i}", P, f"Ini ialah {k}.") for i, k in enumerate(KATA, 1)]+[(f"s{i}", "suku", k.capitalize()+".") for i, k in enumerate(KATA, 1)]+[(f"n{i}", "sebut", k.capitalize()+".") for i, k in enumerate(KATA, 1)] + \
        [(f"d{i}", "cerita", t) for i, t in enumerate(AYAT, 1)]+[(f"p{i}", "perlahan", t) for i, t in enumerate(AYAT, 1)]+[
    ("mari", P, "Mari sebut bersama-sama."), ("giliran", P, "Giliran kamu pula!"), ("bagus", P, "Bagus!"),
    ("mod1", P, "Dengar bacaan ini."), ("mod2", P, "Mari baca bersama-sama."), ("mod3", P, "Sekarang, baca sendiri."),
    ("q1", P, "Apakah nama objek ini?"), ("q2", P, "Apakah objek yang digunakan untuk membawa barang?"), ("q3", P, "Di manakah keluarga membuat bayaran?"), ("q4", P, "Apakah bahan untuk membuat kek?"), ("q5", P, "Apakah yang dibeli oleh keluarga selain bahan membuat kek?"),
    ("j5", "sebut", "Belon dan topeng."), ("betul", P, "Tahniah! Kamu memang hebat!"), ("salah", P, "Tidak mengapa. Cuba sekali lagi!"),
    ("cab", P, "Baca perkataan ini."), ("cabA", P, "Sekarang, baca ayat ini."),
    ("h3", P, "Cemerlang! Semua bintang untuk kamu!"), ("h2", P, "Hebat! Syabas!"), ("h1", P, "Bagus! Teruskan usaha!")]
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def gelung(i, s): v(i); b(i); w(s)
    v("buka"); b("b1"); c("b1", 1.0); w(.5); b("b2"); c("b2", .3); w(.7); b("b3"); c("b3", 1.3); w(2.4)
    v("kenal"); b("k1"); c("k1", .8); w(.6); b("k2"); c("k2", .5); w(1.0)
    for i in range(1, 11): gelung(f"o{i}", 5)
    v("masuk"); b("r1"); c("r1", .7); w(1.1)
    for i, z in enumerate((1.4, 1.4, 1.5, 1.6, 2.4, 1.8), 1): v(f"a{i}"); b(f"a{i}"); c(f"a{i}", .7); w(z)
    v("latih"); b("l0"); c("l0", .7); w(1.0)
    for i in ("dgr", "ikut", "sdr"): gelung(i, 4)
    v("teka"); b("t1"); c("t1", .8); w(1.2); gelung("fikir", 4); gelung("betul", 3); gelung("salah", 3)
    v("cabar"); b("c1"); c("c1", .8); w(1.0); gelung("rak", 8)
    v("tutup"); b("z1"); c("z1", 1.0); w(.5); b("z2"); c("z2", .5); w(.8); b("z3"); c("z3", .6); w(5.5)
