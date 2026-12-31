"""Naskhah dan susunan masa. Pendidikan Islam, Transisi Tahun 1, tema Dunia di Sekeliling Saya, Misteri Alam Rimba, muka surat 42:
Aktiviti 1 Peristiwa Kelahiran Nabi Muhammad SAW dan Aktiviti 2 Allah Maha Pencipta. Nabi Muhammad SAW tidak digambarkan dan tiada dialog bagi baginda."""
C, A, S, G, D = "cikgu", "amir", "aisyah", "guru", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"; AZ, AH, AS = "ar-SA-ZariyahNeural", "ar-SA-HamedNeural", "ar-JO-SanaNeural"
SUARA = dict(cikgu=(Y, -12, 4, 1), amir=(O, -24, 16, 1.24), aisyah=(Y, -25, 14, 1.17), guru=(AS, -30, 0, 1), bersama=(O, -24, 16, 1.24))
SWT = "Allah Subhanahu Wa Ta'ala"; NB = "Nabi Muhammad, sallallahu alaihi wasallam"; AS_ = "alaihissalam"
SEL = "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدْ"   # dibaca berhenti (waqaf): "Allahumma solli 'ala Muhammad"
# kod, nama, keunikan
HAIWAN = [("si", "singa", "surai yang cantik"), ("zi", "zirafah", "leher yang panjang"), ("ga", "gajah", "belalai yang istimewa"), ("ze", "zebra", "belang hitam dan putih"), ("mo", "monyet", "")]
KP = lambda s: s[0].upper()+s[1:]
B = [("b1", A, "Assalamualaikum, kawan-kawan!"), ("b2", S, "Hari ini kita akan belajar dua perkara yang sangat menarik."), ("b3", D, "Jom belajar bersama-sama!"), ("b4", C, f"Misi satu. Peristiwa kelahiran {NB}."), ("b5", C, "Misi dua. Allah Maha Pencipta."),
     ("k1", C, "Pada zaman dahulu, di sebuah kota bernama Makkah, lahirlah seorang insan yang sangat istimewa."), ("k2", C, f"Baginda ialah {NB}."), ("k3", C, "Baginda dilahirkan pada Tahun Gajah."), ("k4", A, "Mengapa dinamakan Tahun Gajah?"), ("k5", C, "Jom kita dengar kisahnya!"),
     ("g1", C, "Pada Tahun Gajah, tentera bergajah datang untuk menyerang Kaabah."), ("g2", C, f"Namun, {SWT} melindungi rumah-Nya."), ("g3", C, "Allah mengutuskan burung-burung Ababil, yang membawa batu-batu kecil, untuk menggagalkan tentera tersebut."), ("g4", C, "Tentera itu gagal, dan Kaabah tetap selamat."), ("g5", C, "Allah Maha Berkuasa!"),
     ("s1", C, f"Kawan-kawan, marilah kita berselawat ke atas {NB}, bersama-sama."), ("s2", C, "Dengar dahulu."), ("s2g", G, SEL), ("s3", C, "Sekarang, baca bersama-sama."), ("s3d", D, "Allahumma", SEL), ("s4", C, "Giliran kamu!"),
     ("r1", C, "Subhanallah! Cantiknya alam semesta ini."), ("r2", C, f"Tahukah kawan-kawan? Semua ini ialah ciptaan {SWT}."), ("r3", C, "Allah Maha Pencipta!"),
     ("h0", C, "Setiap haiwan mempunyai bentuk badan, warna, dan keunikan yang berbeza."),
     *[q for k, n, u in HAIWAN for q in ((f"n{k}", C, KP(n)+"!"), (f"u{k}", C, f"{KP(n)} mempunyai {u}." if u else "Monyet pandai bergayut pada dahan pokok."))], ("h9", C, f"Semua haiwan ini ialah ciptaan {SWT}."),
     ("i1", C, "Setiap ciptaan Allah mempunyai keistimewaan tersendiri."), ("i2", C, "Allah mencipta pelbagai jenis haiwan, dengan bentuk dan keunikan yang berbeza."), ("i3", C, "Kita hendaklah bersyukur, dan menyayangi semua makhluk ciptaan Allah."), ("i4", D, "Subhanallah! Indahnya ciptaan Allah!"),
     ("c1", A, "Cabaran mini! Jom uji minda!"),
     ("z1", C, f"Alhamdulillah! Hari ini kita sudah belajar tentang kelahiran {NB}, kisah tentera bergajah, dan keindahan ciptaan {SWT}."), ("z2", C, f"Ingatlah, kawan-kawan. Kita hendaklah sentiasa berselawat kepada {NB}, bersyukur kepada Allah, dan menyayangi semua makhluk ciptaan-Nya."), ("z3", D, "Jom jadi murid yang baik!"), ("z4", C, "Bersama Cikgu Syazon!", "Bersama Cikgu Syazone!")]
KUIZ = [("Siapakah nama nabi yang dilahirkan pada Tahun Gajah?", (f"Nabi Musa, {AS_}.", NB+".", f"Nabi Ibrahim, {AS_}."), f"Jawapannya ialah {NB}!"),
        ("Apakah nama burung yang diutuskan Allah dalam kisah tentera bergajah?", ("Burung Ababil.", "Burung merpati.", "Burung helang."), "Jawapannya ialah burung Ababil!"),
        ("Siapakah yang mencipta semua haiwan?", ("Manusia.", SWT+".", "Haiwan lain."), f"Jawapannya ialah {SWT}!"),
        ("Apakah keunikan zirafah?", ("Belalai panjang.", "Leher panjang.", "Belang hitam putih."), "Jawapannya ialah leher panjang!")]
LEPAS = [*[(f"q_{i}", C, q) for i, (q, _, _) in enumerate(KUIZ, 1)], *[(f"p_{i}{'abc'[j]}", C, x) for i, (_, p, _) in enumerate(KUIZ, 1) for j, x in enumerate(p)], *[(f"a_{i}", C, a) for i, (_, _, a) in enumerate(KUIZ, 1)],
    *[(f"w_{k}", C, f"Haiwan manakah yang mempunyai {u}?" if u else "Haiwan manakah yang pandai bergayut pada dahan pokok?") for k, n, u in HAIWAN], *[(f"y_{k}", C, f"Betul! {KP(n)} mempunyai {u}." if u else "Betul! Monyet pandai bergayut.") for k, n, u in HAIWAN],
    ("t_0", C, "Jom susun cerita! Tekan gambar, mengikut urutan cerita."), ("t_1", C, "Tentera bergajah datang ke Makkah."), ("t_2", C, "Burung Ababil datang membawa batu-batu kecil."), ("t_3", C, "Tentera bergajah gagal, lalu berpatah balik."), ("t_4", C, "Kaabah tetap selamat."), ("t_9", C, "Syabas! Kamu pandai menyusun cerita!"),
    ("l_0", C, "Jom berselawat tiga kali. Baca selawat, kemudian tekan bunga."), ("selG", G, SEL), ("selD", D, "Allahumma", SEL), ("l_9", C, "Masya-Allah! Kamu sudah berselawat tiga kali."),
    ("hebat", A, "Hebat!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("m_4", C, "Alhamdulillah! Semua jawapan kamu betul!"), ("m_2", C, "Bagus! Teruskan usaha!"), ("m_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", D, "Alhamdulillah! Kamu memang hebat!")]
# dibaca serentak oleh Amir dan Aisyah (dicampur oleh gabung.py)
GAB = {q[0]: q[-1] for q in B+LEPAS if q[1] == D}
def susun(g):
    g.X["langit"] = ["fajar", "malam"]   # langit tambahan selain suria
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    # 1 pembukaan
    v("buka"); b("b0"); w(4.4); b("b1"); c("b1", .5); w(.4); b("b2"); c("b2", .2); w(.3); b("b3"); c("b3", .2); w(.7); b("b4"); c("b4", .6); w(.5); b("b5"); c("b5", .3); w(1.6)
    # 2 Kota Makkah dan Tahun Gajah
    v("makkah"); b("k0"); w(4.6); b("k1"); c("k1", .3); w(.6); b("k2"); c("k2", .5); w(2.4); b("k3"); c("k3", .3); w(1.6); b("k4"); c("k4", .3); w(.2); b("k5"); c("k5", .2); w(.9)
    # 3 tentera bergajah
    v("gajah"); b("g0"); w(2.6); b("g1"); c("g1", .2); w(1.6); b("g2"); c("g2", .4); w(1.0); b("g3"); c("g3", .5); w(3.6); b("g4"); c("g4", .3); w(1.0); b("g5"); c("g5", .8); w(3.2)
    # 4 selawat
    v("selawat"); b("s0"); w(1.0); b("s1"); c("s1", .3); w(.6); b("s2"); c("s2", .2); b("s2g"); c("s2g", .7); w(1.1); b("s3"); c("s3", .3); b("s3d"); c("s3d", .7); w(1.1); b("s4"); c("s4", .3); b("s4u"); w(6.0); b("s5"); w(1.6)
    # 5 rimba
    v("rimba"); b("r0"); w(5.2); b("r1"); c("r1", .2); w(1.0); b("r2"); c("r2", .3); w(.8); b("r3"); c("r3", .5); w(2.6)
    # 6 lima haiwan
    for i, (k, _, _) in enumerate(HAIWAN):
        v("h"+k)
        if not i: b("h0"); c("h0", .8); w(.7)
        b("n"+k); c("n"+k, (2.0, 2.0, 2.2, 2.2, 1.8)[i]); w((1.0, .7, .5, .6, .6)[i]); b("u"+k); c("u"+k, .3); w((1.8, 1.6, 2.6, 1.6, 1.9)[i])
    v("ramai"); b("h9"); c("h9", .9); w(1.8)
    # 7 keindahan ciptaan
    v("indah"); b("i1"); c("i1", 1.2); w(1.2); b("i2"); c("i2", .3); w(1.2); b("i3"); c("i3", .3); w(1.0); b("i4"); c("i4", .4); w(2.6)
    # 8 kuiz
    v("cabar"); b("c1"); c("c1", .8); w(1.6)
    # 9 penutup
    v("tutup"); b("z1"); c("z1", 1.0); w(.6); b("z2"); c("z2", .3); w(.7); b("z3"); c("z3", .3); w(.9); b("z4"); c("z4", .4); w(3.8)
    # latar bergelung
    for i in ("latarM", "latarB", "latarR", "latarZ", "latarT"): loop(i, 4)
    loop("pesta", 5)
