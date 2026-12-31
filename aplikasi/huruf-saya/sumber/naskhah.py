"""Naskhah dan susunan masa. Transisi Tahun 1, tema Dunia di Sekeliling Saya, Misteri Alam Rimba, muka surat 43: Aktiviti 3 Apakah Huruf Saya?
Alif (arnab), Ba (burung) dan Ta (tikus). Contoh sebutan huruf dibaca oleh suara Arab."""
C, A, S, G, GA, D, U = "cikgu", "amir", "aisyah", "guru", "guruA", "bersama", "burung"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"; AZ, AH, AS = "ar-SA-ZariyahNeural", "ar-SA-HamedNeural", "ar-JO-SanaNeural"
SUARA = dict(cikgu=(Y, -12, 4, 1), amir=(O, -24, 16, 1.24), aisyah=(Y, -25, 14, 1.17), guru=(AZ, -45, 0, 1), guruA=(AS, -28, 0, 1), bersama=(O, -24, 16, 1.24), burung=(Y, -34, 26, 1.40))
# kod huruf, sebutan Arab, nama; haiwan
HR = [("alif", "أَلِفْ", "Alif", "arnab"), ("ba", "بَااا", "Ba", "burung"), ("ta", "تَااا", "Ta", "tikus")]; KP = lambda s: s[0].upper()+s[1:]
B = [("b1", D, "Assalamualaikum, kawan-kawan!"), ("b2", S, "Hari ini kita akan mengembara ke dunia huruf hijaiyah!"), ("b3", C, "Wah! Ada tiga huruf misteri!"), ("b4", C, "Bolehkah kawan-kawan mengenal pasti huruf-huruf ini?"),
     ("a1", C, "Ini ialah huruf Alif!"), ("a1g", GA, HR[0][1]), ("a2", C, "Ini ialah arnab! Cuba sebut bersama-sama."), ("a3", D, "Arnab!"), ("a4", C, "Sebut bunyi huruf pertama."), ("a4g", C, "Ah.", "A"), ("a5", C, "Huruf pertama nama arnab ialah Alif!"),
     ("e1", C, "Ini pula huruf Ba!"), ("e1g", G, HR[1][1]), ("e2", U, "Helo, kawan-kawan!"), ("e3", C, "Ini ialah burung! Cuba sebut bersama-sama."), ("e4", D, "Burung!", "Bu-rung! Burung!"), ("e5", C, "Perhatikan bunyi pertama perkataan burung."), ("e6", C, "Bunyi pertamanya ialah Ba."), ("e6g", G, HR[1][1]),
     ("t1", C, "Hebat! Sekarang kita kenali huruf Ta!"), ("t1g", G, HR[2][1]), ("t2", C, "Ini ialah tikus! Cuba sebut bersama-sama."), ("t3", D, "Tikus!", "Ti-kus! Tikus!"), ("t4", C, "Bunyi pertama perkataan tikus ialah Ta."), ("t4g", G, HR[2][1]),
     ("u0", C, "Jom kita ulang sekali lagi!"), ("u1", D, "Alif untuk arnab!"), ("u2", D, "Ba untuk burung!"), ("u3", D, "Ta untuk tikus!"),
     ("m1", C, "Adik-adik, bolehkah kamu bantu haiwan-haiwan ini, mencari huruf pertama nama mereka?"),
     ("c0", C, "Sekarang kita ada satu cabaran terakhir!"), ("c1", C, "Apakah nama huruf ini?"), ("c2", G, HR[2][1]), ("c3", GA, HR[0][1]), ("c4", G, HR[1][1]), ("c5", C, "Apakah nama haiwan ini, dan huruf pertamanya?"), ("c6", D, "Burung! Ba!"), ("c7", D, "Tikus! Ta!"), ("c8", D, "Arnab! Alif!"),
     ("z1", C, "Wah! Hebatnya kawan-kawan hari ini!"), ("z2", C, "Hari ini kita sudah belajar tiga huruf hijaiyah, iaitu Alif, Ba, dan Ta."), ("z3", C, "Kita juga sudah belajar mengenal arnab, burung, dan tikus."), ("z4", C, "Teruskan belajar, dan jangan lupa berlatih menyebut huruf hijaiyah!"), ("z5", D, "Tahniah, adik-adik!"), ("z6", D, "Jom belajar sambil bermain!"), ("z7", C, "Bersama Cikgu Syazon!", "Bersama Cikgu Syazone!")]
LEPAS = [*[(f"q_{i}", C, f"{KP(h)} bermula dengan huruf apa?") for i, (_, _, _, h) in enumerate(HR, 1)], *[(f"s_{k}", GA if k == "alif" else G, a) for k, a, _, _ in HR], *[(f"a_{k}", C, f"{n}! Syabas! Pandai!") for k, _, n, _ in HR],
    ("p_0", C, "Cari pasangan saya! Seret haiwan ke huruf pertamanya."), *[(f"p_{k}", C, f"{KP(h)}. {n}!") for k, _, n, h in HR], ("p_9", C, "Syabas! Pandai! Semua haiwan sudah bertemu hurufnya."),
    *[(f"w_{k}", C, f"Di manakah huruf {n}?") for k, _, n, _ in HR], *[(f"y_{k}", C, f"Betul! Ini huruf {n}.") for k, _, n, _ in HR],
    ("hebat", D, "Syabas! Pandai!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_3", C, "Hebat! Semua jawapan kamu betul!"), ("k_2", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
# sebutan mengikut suku kata oleh kanak-kanak: perkataan yang sama dibaca perlahan, dibelah pada sempadan suku kata (saat, bagi setiap suara dicari sendiri), kemudian disebut penuh
SUKU = dict(e4=("Bu", "rung"), t3=("Ti", "kus"))
PENDEK = [i for i, w, t, *_ in B+LEPAS if w == G and "ااا" in t]   # vokal panjang tanpa hentian di tengah
LAMBAT = ("a3",)
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    # 1 dunia huruf
    v("buka"); b("b0"); w(4.6); b("b1"); c("b1", .4); w(.4); b("b2"); c("b2", .2); w(.5); b("bk"); w(3.0); b("b3"); c("b3", .2); w(.4); b("b4"); c("b4", .2); w(.7); b("bt"); w(3.0)
    # 2 Alif
    v("alif"); b("a0"); w(2.3); b("a1"); c("a1", .2); b("a1g"); c("a1g", .5); w(1.2); b("a2h"); w(2.8); b("a2"); c("a2", .2); b("a3"); c("a3", .3); w(.9); b("a4"); c("a4", .3); b("a4g"); c("a4g", .5); w(.9); b("a5"); c("a5", .3); w(2.6)
    # 3 Ba
    v("ba"); b("e0"); w(2.6); b("e1"); c("e1", .2); b("e1g"); c("e1g", .5); w(1.7); b("e2h"); w(1.9); b("e2"); c("e2", .2); w(.5); b("e3"); c("e3", .2); b("e4"); c("e4", .3); w(.9); b("e5"); c("e5", .3); w(.4); b("e6"); c("e6", .2); b("e6g"); c("e6g", .5); b("ez"); w(2.9)
    # 4 Ta
    v("ta"); b("t0"); w(4.4); b("t1"); c("t1", .2); b("t1g"); c("t1g", .5); w(1.7); b("t2"); c("t2", .3); b("t3"); c("t3", .3); w(.9); b("t4"); c("t4", .3); b("t4g"); c("t4g", .5); b("tz"); w(2.9)
    # 5 ulang kaji
    v("ulang"); b("u0"); c("u0", .8); w(1.2)
    for i in (1, 2, 3): b(f"u{i}"); c(f"u{i}", .5); w(1.3)
    b("uz"); w(1.6)
    # 6 cari pasangan
    v("main"); b("m0"); w(2.4); b("m1"); c("m1", .3); w(1.4)
    # 7 cabaran akhir: masa menjawab empat saat, kemudian jawapan
    v("cabar"); b("cb"); w(2.2); b("c0"); c("c0", .3); w(.6); b("c1"); c("c1", .3)
    for i in (2, 3, 4): b(f"h{i}"); w(3.6); b(f"c{i}"); c(f"c{i}", .1); w(1.3)
    b("c5"); c("c5", .4)
    for i in (6, 7, 8): b(f"h{i}"); w(4.2); b(f"c{i}"); c(f"c{i}", .1); w(1.4)
    # 8 penutup
    v("tutup"); b("z1"); c("z1", .9); w(.5); b("z2"); c("z2", .3); w(.6); b("z3"); c("z3", .3); w(.6); b("z4"); c("z4", .3); w(.6); b("z5"); c("z5", .2); w(.7); b("z6"); c("z6", .2); w(.7); b("z7"); c("z7", .3); w(3.8)
    for i in ("latarA", "latarB", "latarT", "latarP"): loop(i, 4)
    loop("pesta", 5)
