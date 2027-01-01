"""Naskhah dan susunan masa. Matematik, Transisi Tahun 1, tema Saya Sihat, Saya Selamat (Makanan Pilihanku), muka surat 51:
Aktiviti 4 Maju ke Depan, Undur ke Belakang."""
C, A, L, D = "cikgu", "danish", "alya", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -6, 10, 1), danish=(O, -20, 16, 1.25), alya=(Y, -20, 14, 1.18), bersama=(O, -22, 16, 1.24))
NO = ("tengah", "satu", "dua", "tiga", "empat", "lima", "enam", "tujuh", "lapan", "sembilan", "sepuluh")
bil = lambda n: ", ".join(NO[1:n+1]).capitalize()+"."
# giliran permainan contoh: (pemain, mata dadu, kedudukan selepas bergerak; negatif = petak hijau, positif = petak biru)
GILIR = [("d", 4, -4), ("a", 6, 2), ("d", 5, -3), ("a", 3, 0), ("d", 6, -6), ("a", 2, -4), ("d", 6, -10)]
B = [("b1", C, "Hai adik-adik! Jom bermain bersama Cikgu!"), ("b2", C, "Hari ini kita akan bermain permainan dadu yang sangat menyeronokkan!"), ("b3", D, "Maju ke depan, undur ke belakang!"),
     ("s0", C, "Mari sediakan bahan permainan."), ("s1", C, "Sebiji dadu."), ("s2", C, "Satu model buah. Kita guna oren!"), ("s3", C, "Dan papan permainan."), ("s4", C, "Di sebelah kiri, ada sepuluh petak hijau."), ("s5", C, "Di sebelah kanan, ada sepuluh petak biru."),
     ("s6", A, "Hijau kawasan saya!"), ("s7", L, "Biru kawasan saya!"), ("s8", C, "Letakkan oren di tengah. Kita sudah bersedia!"),
     ("t0", C, "Jom kenali dadu. Dadu ada enam muka. Mari bilang titiknya!"), *[(f"e{i}", C, f"{NO[i].capitalize()} titik.") for i in range(1, 7)],
     ("g0", C, "Sekarang, belajar maju dan undur."), ("g1", C, "Maju ke depan, tiga petak. Satu, dua, tiga."), ("g2", C, "Oren berada di petak tiga."), ("g3", C, "Undur ke belakang, dua petak. Satu, dua."), ("g4", C, "Oren berada di petak satu."),
     ("m0", C, "Jom mulakan permainan! Baling dadu secara bergilir-gilir."),
     ("r1a", A, "Giliran saya!"), ("r1b", C, "Empat titik! "+bil(4)), ("r1c", C, "Oren bergerak ke arah Danish, ke petak hijau nombor empat."),
     ("r2a", L, "Giliran saya pula!"), ("r2b", C, "Enam titik! "+bil(6)), ("r2c", C, "Wah! Oren sudah berada di petak biru nombor dua."),
     ("r3b", C, "Danish dapat lima. "+bil(5)), ("r3c", C, "Petak hijau nombor tiga."),
     ("r4b", C, "Alya dapat tiga. "+bil(3)), ("r4c", C, "Oren kembali ke tengah!"),
     ("r5b", C, "Danish dapat enam. "+bil(6)), ("r5c", C, "Petak hijau nombor enam."),
     ("r6b", C, "Alya dapat dua. "+bil(2)), ("r6c", C, "Oren undur ke petak hijau nombor empat."),
     ("r7a", A, "Saya perlukan enam!"), ("r7b", C, "Wah, enam titik! "+bil(6)), ("r7c", C, "Petak sepuluh! Oren sampai ke kawasan Danish!"),
     ("w1", C, "Danish menang!"), ("w2", L, "Tahniah, Danish!"), ("w3", A, "Terima kasih, Alya! Jom main lagi!"), ("w4", C, "Menang atau kalah, kita tetap berkawan. Main dengan jujur, dan ikut giliran."),
     ("i0", C, "Sekarang, giliran adik-adik pula!"),
     ("c0", C, "Jom uji minda! Ada lima soalan."),
     ("z1", C, "Syabas, adik-adik!"), ("z2", C, "Hari ini kita sudah belajar membilang titik dadu, maju ke depan, dan undur ke belakang."), ("z3", C, "Ajak rakan kamu bermain di dalam kelas."), ("z4", D, "Jom baling dadu!")]
# soalan dadu: bilangan titik dan tiga pilihan
DADU = [(5, (4, 5, 6)), (3, (3, 2, 4)), (6, (5, 4, 6))]
# langkah pada garis petak: (mula, bilangan petak, tambah = maju, tolak = undur)
LANGKAH = [(2, 3), (6, -2), (5, 4), (8, -5)]
KUIZ = [("Berapakah bilangan titik pada dadu ini?", ("Tiga", "Empat", "Lima"), 1, "Ada empat titik."), ("Dadu yang manakah mempunyai titik paling banyak?", ("Dadu merah", "Dadu biru", "Dadu hijau"), 1, "Dadu biru ada enam titik."),
        ("Oren di petak tiga. Maju ke depan dua petak. Oren berada di petak berapa?", ("Empat", "Lima", "Enam"), 1, "Oren berada di petak lima."), ("Oren di petak tujuh. Undur ke belakang tiga petak. Oren berada di petak berapa?", ("Empat", "Lima", "Sepuluh"), 0, "Oren berada di petak empat."),
        ("Bagaimanakah cara bermain yang betul?", ("Ikut giliran", "Berebut dadu", "Tukar titik dadu"), 0, "Kita bermain mengikut giliran.")]
LEPAS = [*[(f"no_{i}", C, NO[i].capitalize()+".") for i in range(1, 11)], *[(f"dt_{i}", C, f"{NO[i].capitalize()} titik!") for i in range(1, 7)],
    ("t_0", C, "Cuba teka! Berapakah bilangan titik pada dadu?"), *[(f"tb_{n}", C, f"Ya! Ada {NO[n]} titik.") for n, _ in DADU],
    *[(f"lk_{i}", C, f"Oren di petak {NO[a]}. {'Maju ke depan' if d > 0 else 'Undur ke belakang'} {NO[abs(d)]} petak.") for i, (a, d) in enumerate(LANGKAH, 1)], *[(f"lb_{i}", C, f"Betul! Petak {NO[a+d]}.") for i, (a, d) in enumerate(LANGKAH, 1)],
    ("lk_q", C, "Oren berada di petak berapa?"), ("lk_t", C, "Tekan petak yang betul."), ("pd_0", C, "Padankan dadu dengan bilangan buah yang sama."), ("pd_x", C, "Cuba kira titik dadu dan buah sekali lagi."), ("pd_9", D, "Bijaknya kamu!"),
    ("lk_x", C, "Cuba kira semula, satu petak demi satu petak."),
    ("gm_0", C, "Jom bermain! Seorang pemain hijau, seorang pemain biru."), ("gm_h", C, "Giliran pemain hijau. Tekan dadu!"), ("gm_b", C, "Giliran pemain biru. Tekan dadu!"), ("gm_g", C, "Gerakkan oren. Tekan petak yang betul."), ("gm_mh", D, "Tahniah! Pemain hijau menang!"), ("gm_mb", D, "Tahniah! Pemain biru menang!"),
    *[(f"q_{i}", C, q[0]) for i, q in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x+".") for i, q in enumerate(KUIZ, 1) for j, x in enumerate(q[1])], *[(f"a_{i}", C, "Syabas! "+q[3]) for i, q in enumerate(KUIZ, 1)],
    ("hebat", D, "Syabas!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Tahniah! Kamu memang hebat!")]
LEPAS = list({q[0]: q for q in LEPAS}.values())
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def kata(i, a=.3, z=.5): b(i); c(i, a); w(z)
    v("buka"); w(5.4); kata("b1"); kata("b2"); b("b3"); c("b3", .4); w(4.0)
    v("sedia"); kata("s0", .9, .4); kata("s1", .5, .7); kata("s2", .5, .6); kata("s3", .9, .9); kata("s4", .3, 1.3); kata("s5", .3, 1.3); kata("s6", .2, .3); kata("s7", .2, .4); kata("s8", .3, 1.8)
    v("dadu"); kata("t0", .9, .5)
    for i in range(1, 7): kata(f"e{i}", .5, .7)
    w(1.2)
    v("maju"); kata("g0", .9, .5); kata("g1", .3, .6); kata("g2", .1, .9); kata("g3", .3, .6); kata("g4", .1, 1.7)
    v("main"); kata("m0", .9, .5)
    for i, (p, n, k) in enumerate(GILIR, 1):
        b(f"r{i}")
        if i in (1, 2, 7): c(f"r{i}a", .2); w(.1)
        b(f"l{i}"); w(1.7); kata(f"r{i}b", .1, .2); kata(f"r{i}c", .1, .7)
    v("menang"); kata("w1", .5, .9); kata("w2", .2, .4); kata("w3", .2, .6); kata("w4", .3, 1.6)
    v("giliran"); kata("i0", .8, 1.4)
    v("cabar"); kata("c0", .8, 1.3)
    v("tutup"); kata("z1", .9, .5); kata("z2", .2, .6); kata("z3", .2, .6); b("z4"); c("z4", .2); w(4.2)
    for i in ("latarD", "latarL", "latarG", "pesta"): loop(i, 4)
