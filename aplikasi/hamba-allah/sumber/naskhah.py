"""Naskhah dan susunan masa. Pendidikan Islam, Transisi Tahun 1, tema Saya Sihat, Saya Selamat (Berhati-hati), muka surat 58: Aktiviti 1 Saya Hamba Allah.
Allah SWT tidak digambarkan; kebesaran-Nya ditunjukkan melalui alam ciptaan-Nya sahaja."""
C, A, S, D = "cikgu", "amir", "aisyah", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"; SWT = "Allah Subhanahu Wa Ta'ala"
SUARA = dict(cikgu=(Y, -10, 6, 1), amir=(O, -22, 16, 1.25), aisyah=(Y, -22, 14, 1.18), bersama=(O, -22, 16, 1.24))
AG = [("mata", "Mata", "Melihat"), ("telinga", "Telinga", "Mendengar"), ("mulut", "Mulut", "Bercakap"), ("tangan", "Tangan", "Menulis"), ("kaki", "Kaki", "Berjalan")]
B = [("b1", C, "Assalamualaikum, adik-adik!"), ("b2", D, "Waalaikumussalam, cikgu!"), ("b3", C, "Hari ini, kita akan belajar tentang diri kita."), ("b4", C, "Siapakah saya?"), ("b5", D, "Saya hamba Allah!"),
     ("c1", C, "Mari dengar cerita ini."), ("c2", C, f"{SWT} menciptakan langit dan bumi."), ("c3", C, f"{SWT} menciptakan haiwan dan tumbuhan."), ("c4", C, f"{SWT} juga menciptakan setiap manusia."), ("c5", C, "Wajah kita berbeza. Tetapi, kita semua hamba Allah."), ("c6", C, "Hamba Allah menyembah Allah, dan mentaati perintah-Nya."), ("c7", A, "Saya hamba Allah."), ("c8", S, "Saya juga hamba Allah."),
     ("a0", C, "Mari kenal anggota badan kita!"), *[(f"a{i}", w, f"Saya ada {x}. Saya boleh {y}.") for i, (w, x, y) in enumerate(((S, "mata", "melihat"), (A, "telinga", "mendengar"), (S, "mulut", "bercakap"), (S, "tangan", "menulis"), (A, "kaki", "berjalan")), 1)], ("a6", C, "Kebolehan kita berbeza. Setiap orang istimewa!"),
     ("k0", C, "Apakah yang boleh kamu lakukan?"), ("k1", S, "Saya boleh membaca buku."), ("k2", A, "Saya boleh bermain bola."), ("k3", S, "Saya boleh melukis."), ("k4", A, "Saya boleh menolong kawan."),
     ("s0", C, "Bagaimanakah cara kita bersyukur kepada Allah?"), ("s1", C, "Ucapkan alhamdulillah."), ("s1d", D, "Alhamdulillah!"), ("s2", C, "Tunaikan solat, dan berdoa."), ("s3", C, "Jaga kebersihan badan kita."), ("s4", C, "Gunakan anggota badan untuk berbuat baik."),
     ("l0", C, "Sekarang, jom lukis gambar diri!"), ("l1", A, "Ini gambar saya! Saya rajin menolong ibu."), ("l2", S, "Ini gambar saya! Saya suka membaca."), ("l3", C, "Apakah keistimewaan kamu? Ceritakan kepada kawan."),
     ("q0", C, "Jom uji minda! Ada lima soalan."),
     ("z1", C, "Syabas, adik-adik!"), ("z2", C, f"{SWT} menciptakan kita dengan sebaik-baiknya."), ("z3", C, "Jagalah diri, dan sentiasa bersyukur."), ("z4", D, "Alhamdulillah! Saya hamba Allah!")]
KUIZ = [("Siapakah yang menciptakan manusia?", ("Cikgu", SWT, "Kawan"), 1, f"{SWT} menciptakan manusia."), ("Kita semua ialah...", ("Hamba Allah", "Robot", "Patung"), 0, "Kita semua hamba Allah."),
        ("Anggota manakah untuk mendengar?", ("Mata", "Kaki", "Telinga"), 2, "Kita mendengar dengan telinga."), ("Apakah ucapan tanda syukur?", ("Selamat pagi", "Alhamdulillah", "Jumpa lagi"), 1, "Kita mengucapkan alhamdulillah."),
        ("Bagaimanakah kita gunakan tangan untuk kebaikan?", ("Menolong kawan", "Memukul kawan", "Membuang sampah merata-rata"), 0, "Gunakan tangan untuk menolong kawan.")]
TK = [("Anggota manakah untuk melihat?", "Betul! Mata untuk melihat."), ("Anggota manakah untuk menulis?", "Betul! Tangan untuk menulis."), ("Anggota manakah untuk berjalan?", "Betul! Kaki untuk berjalan.")]
SY = [("ucap", "Ucap alhamdulillah."), ("solat", "Solat dan berdoa."), ("bersih", "Jaga kebersihan badan."), ("tolong", "Tolong orang lain.")]
IST = [("baca", "Saya suka membaca."), ("tolong", "Saya suka menolong."), ("lukis", "Saya pandai melukis."), ("sukan", "Saya suka bersukan."), ("senyum", "Saya suka senyum."), ("kemas", "Saya rajin mengemas.")]
LEPAS = [*[(f"al_{k}", C, t+".") for k, t, _ in AG], *[(f"gu_{k}", C, t+".") for k, _, t in AG], *[(f"tj_{k}", C, f"Di manakah {t.lower()}?") for k, t, _ in AG], ("tj_0", C, "Tekan anggota badan yang betul."), ("tj_9", C, "Bijak! Semua ini pemberian Allah. Alhamdulillah!"), ("tj_x", C, "Cuba cari lagi."),
    *[(f"tk_{i}", C, q[0]) for i, q in enumerate(TK, 1)], *[(f"tb_{i}", C, q[1]) for i, q in enumerate(TK, 1)],
    ("pd_0", C, "Apakah kegunaan anggota badan ini? Padankan."), ("pd_9", D, "Bijaknya kamu!"), ("pd_x", C, "Cuba tempat yang lain."),
    ("rk_0", C, "Tekan gambar, bagi cara bersyukur yang sudah kamu lakukan hari ini."), *[(f"sy_{k}", C, t) for k, t in SY], ("rk_9", C, "Alhamdulillah! Teruskan amalan yang baik."),
    ("lk_0", C, "Lukis gambar diri kamu. Pilih warna yang kamu suka."), ("lk_1", C, "Cantiknya! Sekarang, pilih keistimewaan kamu."), ("lk_9", C, "Inilah kamu, hamba Allah yang istimewa!"), *[(f"is_{k}", C, t) for k, t in IST],
    *[(f"q_{i}", C, q[0].replace("...", ".")) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Syabas! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
LEPAS = list({q[0]: q for q in LEPAS}.values())
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def kata(i, a=.3, z=.5): b(i); c(i, a); w(z)
    v("buka"); w(4.4); kata("b1"); kata("b2", .2, .6); kata("b3", .2, .6); kata("b4", .3, .8); b("b5"); c("b5", .3); w(4.2)
    v("cerita"); kata("c1", .8, .8); kata("c2", .5, 1.8); kata("c3", .4, 1.8); kata("c4", .4, 1.4); kata("c5", .4, 1.0); kata("c6", .3, 1.0); kata("c7", .3, .8); kata("c8", .3, 1.6)
    v("anggota"); kata("a0", .8, .5)
    for i in range(1, 6): kata(f"a{i}", .4, 1.5)
    kata("a6", .3, 1.7)
    v("boleh"); kata("k0", .8, .7)
    for i in range(1, 5): kata(f"k{i}", .4, 1.8)
    v("syukur"); kata("s0", .8, .7); kata("s1", .3, .3); kata("s1d", .1, 1.0); kata("s2", .4, 2.2); kata("s3", .4, 1.8); kata("s4", .4, 2.0)
    v("lukis"); kata("l0", .8, 1.6); kata("l1", .4, .9); kata("l2", .4, .9); kata("l3", .3, 1.7)
    v("cabar"); kata("q0", .8, 1.3)
    v("tutup"); kata("z1", .9, .5); kata("z2", .2, .9); kata("z3", .3, .7); b("z4"); c("z4", .2); w(4.4)
    for i in ("latarT", "latarS", "latarL", "pesta"): loop(i, 4)
