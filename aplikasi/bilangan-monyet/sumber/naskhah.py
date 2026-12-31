"""Naskhah dan susunan masa. Matematik Transisi Tahun 1, tema Dunia di Sekeliling Saya, subtema Misteri Alam Rimba.
Aktiviti 1: Berapakah Bilangan Monyet? (operasi tolak dengan cerita Monyet dan Buaya)."""
C, M, B_, D = "cikgu", "momo", "buaya", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
# watak: suara, kadar %, nada Hz, nisbah sampel semula (>1 = lebih muda)
SUARA = dict(cikgu=(Y, -8, 6, 1), momo=(Y, -20, 28, 1.32), miko=(O, -24, 18, 1.36), mimi=(Y, -26, 40, 1.46), buaya=(O, -10, -10, .84), bersama=(Y, -20, 28, 1.32))
B = [("b1", M, "Hello kawan-kawan! Apa khabar?"), ("b2", M, "Jom belajar Matematik bersama saya!"), ("b3", C, "Matematik Transisi Tahun Satu. Berapakah bilangan monyet?"),
     # kenal monyet
     ("n1", C, "Adik-adik, cuba lihat! Ada berapa ekor monyet di atas pokok?"), ("n2", C, "Satu!"), ("n3", C, "Dua!"), ("n4", C, "Tiga!"), ("n5", C, "Satu, tambah satu, tambah satu, bersamaan tiga!"), ("n6", C, "Pandai! Ada tiga ekor monyet semuanya!"),
     # cerita monyet dan buaya
     ("c1", C, "Eh! Dua ekor monyet turun dari pokok,"), ("c2", C, "dan dimakan oleh buaya!"), ("c3", B_, "Nyam, nyam, nyam! Kenyangnya!"), ("c4", C, "Kalau ada tiga ekor monyet, dan dua ekor telah tiada, berapakah monyet yang tinggal?"),
     # jom kira bersama
     ("k1", M, "Jangan risau, kawan-kawan! Kami cuma berlakon!"), ("k2", C, "Jom kira bersama!"), ("k3", C, "Satu."), ("k4", C, "Dua."), ("k5", C, "Tiga."), ("k6", C, "Sekarang, dua ekor monyet pergi."), ("k7", C, "Tinggal seekor sahaja."), ("k8", C, "Betul! Tiga tolak dua, bersamaan satu!"), ("k9", C, "Penolakan bermaksud, bilangan sesuatu benda menjadi semakin sedikit."),
     # lagu asal: setiap baris satu bar, kemudian satu bar untuk murid mengikut (irama.py)
     ("j1", M, "Jom menyanyi bersama-sama!"), *[(f"s{i+1}", D, q) for i, q in enumerate(("Tiga monyet atas pokok!", "Lompat, lompat, goyang ekor!", "Dua monyet turun bawah!", "Sang buaya buka mulut!", "Nyam! Nyam! Nyam!", "Tinggal satu! Tinggal satu!", "Tiga tolak dua, satu!", "Hore! Hore! Pandai kira!"))],
     # bahan maujud
     ("p1", C, "Adik-adik, sekarang kita cuba gunakan boneka monyet!"), ("p2", C, "Kira bersama-sama."), ("p3", D, "Satu!"), ("p4", D, "Dua!"), ("p5", D, "Tiga!"), ("p6", C, "Turunkan dua boneka."), ("p7", C, "Masih tinggal satu boneka. Tiga tolak dua, bersamaan satu."), ("p8", C, "Inilah cara kita belajar penolakan menggunakan bahan maujud!"),
     # cabaran
     ("q0", C, "Cabaran Matematik!"), ("q1", C, "Di atas pokok ada lima ekor monyet."), ("q2", C, "Dua ekor turun bermain."), ("q3", C, "Berapakah monyet yang masih tinggal?"),
     ("r1", C, "Satu."), ("r2", C, "Dua."), ("r3", C, "Tiga."),
     # penutup
     ("z1", C, "Syabas, adik-adik! Hari ini, kita sudah belajar operasi penolakan."), ("z2", C, "Satu, kenal nombor."), ("z3", C, "Dua, kira bilangan objek."), ("z4", C, "Tiga, belajar operasi tolak."), ("z5", D, "Anda hebat Matematik!"), ("z6", C, "Jumpa lagi dalam pembelajaran seterusnya, bersama Cikgu Syazon!", "Jumpa lagi dalam pembelajaran seterusnya, bersama Cikgu Syazone!")]
SONG = [(q[0], q[2]) for q in B if q[0][0] == "s"]; BAR = 2.4   # empat ketukan, 100 ketukan seminit
AK = ("", "satu", "dua", "tiga", "empat", "lima"); EK = lambda n: "seekor" if n == 1 else AK[n]+" ekor"; KP = lambda s: s[0].upper()+s[1:]
TOLAK, KUIZ = ((3, 2), (4, 1), (5, 3)), ((5, 2), (3, 1), (4, 2), (5, 4), (4, 1))   # (ada, pergi)
LEPAS = [*[(f"n_{i}", C, KP(AK[i])+".") for i in range(1, 6)], *[(f"t_{a}{b}", C, f"Ada {EK(a)} monyet. Tekan {EK(b)} untuk turunkan.") for a, b in TOLAK], ("tinggal", C, "Pandai! Sekarang, kira yang tinggal."), *[(f"j_{a}{b}", C, f"{KP(AK[a])} tolak {AK[b]}, bersamaan {AK[a-b]}!") for a, b in sorted({*TOLAK, *KUIZ})],
    *[(f"q_{a}{b}", C, f"Di atas pokok ada {EK(a)} monyet. {KP(EK(b))} turun bermain. Berapakah monyet yang masih tinggal?") for a, b in KUIZ[1:]], ("m_5", C, "Lima daripada lima! Anda hebat Matematik!"), ("m_3", C, "Bagus! Teruskan usaha!"), ("m_0", C, "Tak mengapa! Jom cuba lagi!"), ("soal", C, "Lima tolak dua. Berapakah monyet yang masih tinggal?"), ("hebat", C, "Hebat! Jawapan betul!"), ("takapa", C, "Tak mengapa! Mari kita kira sekali lagi!"), ("syabas", C, "Syabas! Anda hebat Matematik!")]
GAB = {q[0]: q[2] for q in B+LEPAS if q[1] == D and q[0][0] != 's'}   # disebut serentak oleh tiga ekor monyet (gabung.py)
TAMBAH = []
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    # 1 pembukaan
    v("buka"); b("b0"); w(3.6); b("b1"); c("b1", .5); w(.3); b("b2"); c("b2", .2); w(.7); b("b3"); c("b3", 1.0); w(2.2)
    # 2 jom kenal monyet
    v("kenal"); b("n1"); c("n1", 1.0); w(2.4); b("n2"); c("n2", .7); w(.9); b("n3"); c("n3", .5); w(1.1); b("n4"); c("n4", .5); w(1.1); b("n5"); c("n5", .4); w(.7); b("n6"); c("n6", .2); w(1.4)
    # 3 cerita monyet dan buaya; kemudian 5 saat berfikir
    v("cerita"); b("c1"); c("c1", .8); w(1.3); b("c2"); c("c2", .5); w(2.6); b("c3"); c("c3", .3); w(1.0); b("c4"); c("c4", .4); w(.5)
    loop("fikir", 4)
    # 4 jom kira bersama
    v("kira"); b("k1"); c("k1", 1.0); w(.5); b("k2"); c("k2", .4); w(.6); b("k3"); c("k3", .5); w(.6); b("k4"); c("k4", .3); w(.6); b("k5"); c("k5", .3); w(.9); b("k6"); c("k6", .3); w(2.2); b("k7"); c("k7", .2); w(.9); b("k8"); c("k8", .5); w(2.4); b("k9"); c("k9", .5); w(2.0)
    # lagu
    v("lagu"); b("j1"); c("j1", .6); w(.3); b("lagu0"); t0 = g.kini()+.05; w(.05+2*BAR)
    for i in range(8): b(f"s{i+1}"); g.pada(f"s{i+1}", t0+(2+2*i)*BAR); w(t0+(4+2*i)*BAR-g.kini())
    b("laguZ"); w(2*BAR)
    # 5 bahan maujud
    v("boneka"); b("p1"); c("p1", 1.2); w(.7); b("p2"); c("p2", .2); w(.3); b("p3"); c("p3", .4); w(.5); b("p4"); c("p4", .3); w(.5); b("p5"); c("p5", .3); w(.9); b("p6"); c("p6", .3); w(3.0); b("p7"); c("p7", .3); w(1.4); b("p8"); c("p8", .3); w(1.4)
    # 6 cabaran Matematik
    v("cabaran"); b("q0"); c("q0", .6); w(.9); b("q1"); c("q1", .4); w(1.4); b("q2"); c("q2", .3); w(2.0); b("q3"); c("q3", .3); w(.6)
    loop("kuiz", 4)
    v("semak"); b("r0"); w(.6); b("r1"); c("r1", .3); w(.5); b("r2"); c("r2", .3); w(.5); b("r3"); c("r3", .3); w(1.3)
    loop("pesta", 6)
    # 7 penutup
    v("tutup"); b("z1"); c("z1", .9); w(.7); b("z2"); c("z2", .3); w(.5); b("z3"); c("z3", .3); w(.5); b("z4"); c("z4", .3); w(.9); b("z5"); c("z5", .4); w(1.5); b("z6"); c("z6", .4); w(3.6)
    loop("pokok", 4)   # latar permainan: pokok tanpa monyet (di hujung supaya masa klip lain tidak berubah)
