"""Naskhah dan susunan masa. Isi mengikut buku teks Pendidikan Islam (Transisi Tahun 1), tema Dunia di Sekeliling Saya, Misteri Cuaca, muka surat 34:
Aktiviti 1 Alhamdulillah (cerita cuaca hujan, manfaat hujan, doa semasa hujan) dan Aktiviti 2 Cantiknya Tulisan Saya (perkataan cuaca dalam tulisan Jawi)."""
C, A, S, H, G, P, D = "cikgu", "amir", "aisyah", "sebut", "guru", "guruP", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"; AZ, AH, AS = "ar-SA-ZariyahNeural", "ar-SA-HamedNeural", "ar-JO-SanaNeural"
SUARA = dict(cikgu=(Y, -12, 4, 1), sebut=(Y, -22, 6, 1.02), amir=(O, -24, 16, 1.24), aisyah=(Y, -25, 14, 1.17), guru=(AS, -26, 0, 1), guruP=(AS, -18, 0, 1), bersama=(O, -24, 16, 1.24))
SWT = "Allah Subhanahu Wa Ta'ala"
DOA = "اللَّهُمَّ صَيِّبًا نَافِعًا"; BHG = ("اللَّهُمَّ", "صَيِّبًا", "نَافِعًا"); MK = "Ya Allah, turunkanlah kepada kami hujan yang bermanfaat."
CU = ("panas", "hujan", "mendung"); HR = dict(panas=("pa", "alif", "nun", "sin"), hujan=("ha", "wau", "jim", "nun"), mendung=("mim", "nun", "dal", "wau", "nga"))
MN = [("Menyuburkan tumbuhan.", "Air hujan membantu tumbuhan hidup subur."), ("Membekalkan air.", "Hujan membekalkan air untuk kegunaan manusia dan haiwan."), ("Membantu petani.", "Hujan membantu tanaman petani tumbuh dengan baik."),
      ("Memberikan air kepada haiwan.", "Haiwan juga memerlukan air untuk hidup."), ("Menyegarkan alam.", "Hujan menjadikan alam sekitar lebih segar.")]
B = [("b1", A, "Assalamualaikum, kawan-kawan!"), ("b2", S, "Apa khabar semua?"), ("b3", A, "Hari ini kita akan belajar tentang hujan!"), ("b4", S, f"Tahukah kamu bahawa hujan ialah nikmat daripada {SWT}?"), ("b5", A, "Alhamdulillah! Jom belajar bersama-sama!"),
     ("h1", S, "Amir, lihat! Hujan sedang turun!"), ("h2", A, "Wah! Banyaknya titisan hujan!"), ("h3", S, "Hujan menjadikan bumi basah, dan tumbuhan mendapat air."), ("h4", C, f"Hujan turun dengan izin {SWT}. Hujan merupakan salah satu nikmat Allah kepada semua makhluk."),
     ("q0", C, "Apakah yang kamu nampak apabila hujan turun?"), ("q0j", C, "Bagus! Ada titisan hujan, lopak air, dan daun yang basah.")]
for i, (a, b) in enumerate(MN, 1): B += [(f"m{i}t", H, a), (f"m{i}", C, b)]
B += [("s1", C, "Siapakah yang memberikan nikmat hujan kepada kita?"), ("s2", D, SWT+"!"), ("s3", D, "Alhamdulillah!"),
      ("d1", A, "Apakah doa yang boleh kita baca ketika hujan turun?"), ("d2", S, "Jom kita belajar bersama-sama!"), ("d3", G, DOA), ("d4", C, "Maksudnya: "+MK),
      ("e0", C, "Mari kita sebut satu per satu."), *[(f"e{i}", P, t) for i, t in enumerate(BHG, 1)],
      ("f1", C, "Bacaan pertama. Dengar bacaan guru."), ("f1d", G, DOA), ("f2", C, "Bacaan kedua. Baca bersama-sama."), ("f2d", D, "Allahumma", DOA), ("f3", C, "Bacaan ketiga. Sekarang, giliran kamu!"), ("f4", D, "Jom amalkan doa ketika hujan!"),
      ("k1", S, "Sekarang, mari kita belajar menulis perkataan berkaitan cuaca dalam tulisan Jawi!"), ("k2", H, "Panas."), ("k3", H, "Hujan."), ("k4", H, "Mendung.")]
for q, i in (("panas", "p"), ("hujan", "u"), ("mendung", "n")):
    B += [(i+"1", C, dict(panas="Lihat gambar matahari. Ini cuaca panas.", hujan="Lihat gambar hujan. Ini cuaca hujan.", mendung="Lihat gambar awan. Ini cuaca mendung.")[q]), (i+"2", C, "Perhatikan. Tulisan Jawi ditulis dari kanan ke kiri." if i == "p" else "Perhatikan cara menulisnya."), *[(f"{i}h{j}", H, h.capitalize()+".") for j, h in enumerate(HR[q])], (i+"3", D, q.capitalize()+"!")]
B += [("t0", S, "Jom teka simbol cuaca!"), ("g0", A, "Saya anak yang bersyukur! Jom jawab lima soalan!"),
      ("z1", A, "Hari ini kita sudah belajar tentang manfaat hujan."), ("z2", S, "Kita juga sudah belajar doa ketika hujan, dan tulisan Jawi!"), ("z3", A, f"Jangan lupa bersyukur kepada {SWT}."), ("z4", D, "Alhamdulillah!"), ("z5", C, "Hujan membawa manfaat. Bersyukurlah atas nikmat Allah."), ("z6", D, "Syabas, kawan-kawan! Jumpa lagi!")]
SEB = {h for v in HR.values() for h in v}
LEPAS = [("doa", G, DOA), ("doaS", D, "Allahumma", DOA), *[(f"doa{i}", P, t) for i, t in enumerate(BHG, 1)], ("maksud", C, "Maksudnya: "+MK), *[("l_"+h, H, h.capitalize()+".") for h in sorted(SEB)], *[("w_"+q, H, q.capitalize()+".") for q in CU],
    ("aD", C, "Jom hafal doa ketika hujan. Dengar bacaan guru, baca bersama-sama, kemudian baca sendiri."), ("aD3", C, "Sekarang, baca doa ini sendiri."), ("doaOk", C, "Alhamdulillah! Kamu sudah membaca doa ketika hujan!"),
    ("eja", C, "Tekan setiap huruf dan sebut namanya, dari kanan ke kiri."), ("surih", C, "Sekarang, surih tulisan ini. Mula pada bulatan hijau."), ("tulis", C, "Sekarang, salin sendiri perkataan ini."), ("cantik", C, "Masya-Allah! Cantiknya tulisan kamu!"), ("surihL", C, "Teruskan menyurih sampai habis."),
    ("teka", C, "Apakah cuaca ini?"), ("betul", C, "Hebat! Jawapan kamu betul!"), ("salah", C, "Tidak mengapa, cuba sekali lagi!"), ("padan", C, "Jom kenali tulisan Jawi! Padankan gambar dengan tulisan Jawi yang betul."), ("pandai", C, "Masya-Allah! Pandainya kamu!"),
    ("k_1", C, "Siapakah yang menurunkan hujan?"), ("k_2", C, "Yang manakah manfaat hujan?"), ("k_3", C, "Apakah doa yang dibaca ketika hujan?"), ("k_4", C, "Apakah maksud doa ketika hujan?"), ("k_5", C, "Yang manakah ejaan panas dalam tulisan Jawi?"),
    ("r_1", C, f"Betul! {SWT} yang menurunkan hujan."), ("r_2", C, "Betul! Hujan menyuburkan tumbuhan."), ("r_3", C, "Betul! Inilah doa ketika hujan."), ("r_4", C, "Betul! "+MK), ("r_5", C, "Betul! Pa, alif, nun, sin. Panas."),
    ("m_5", C, "Lima daripada lima! Kamu wira cilik Pendidikan Islam!"), ("m_4", C, "Syabas, cemerlang!"), ("m_3", C, "Bagus, teruskan belajar!"), ("m_0", C, "Jom ulang kaji dan cuba lagi!"), ("markah", C, "Berapakah markah kamu?"), ("jumpa", C, "Alhamdulillah! Syabas, kawan-kawan! Jumpa lagi!")]
# dibaca serentak oleh Amir dan Aisyah (dicampur oleh gabung.py)
GAB = {q[0]: q[-1] for q in B+LEPAS if q[1] == D}
TL = dict(panas=(3.4, 4.6), hujan=(4.6, 4.2), mendung=(4.6, 2.6, 3.6))   # masa menulis setiap larikan (saat)
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    v("buka"); b("b0"); w(2.6); b("b1"); c("b1", .3); w(.3); b("b2"); c("b2", .3); w(.4); b("b3"); c("b3", .3); w(.4); b("b4"); c("b4", .3); w(.5); b("b5"); c("b5", .4); w(.4); b("b6"); w(4.4)
    v("cerita"); b("h0"); w(4.2); b("h1"); c("h1", .3); w(.4); b("h2"); c("h2", .3); w(.6); b("h3"); c("h3", .4); w(1.0); b("h4"); c("h4", .6); w(1.0)
    v("nampak"); b("q0"); c("q0", .6); b("q0u"); w(5.2); b("q0j"); c("q0j", .3); w(1.2)
    for i in range(1, 6): v(f"m{i}"); b(f"m{i}"); c(f"m{i}t", .9 if i > 1 else 1.5); w(.5); b(f"m{i}b"); c(f"m{i}", .2); w(1.5)
    v("syukur"); b("s1"); c("s1", .6); b("s1u"); w(3.2); b("s2"); c("s2", .3); w(.8); b("s3"); c("s3", .5); w(2.4)
    v("doaV"); b("d1"); c("d1", .7); w(.4); b("d2"); c("d2", .3); w(.7); b("d3"); c("d3", 1.0); w(1.2); b("d4"); c("d4", .4); w(1.4)
    v("doaB"); b("e0"); c("e0", .5); w(.4)
    for i in (1, 2, 3): b(f"e{i}"); c(f"e{i}", .6); b(f"e{i}u"); w(2.6)
    v("doaL"); b("f1"); c("f1", .5); c("f1d", .7); w(1.0); b("f2"); c("f2", .4); c("f2d", .8); w(1.0); b("f3"); c("f3", .4); b("f3u"); w(6.4); b("f4"); c("f4", .4); w(1.6)
    v("kelasV"); b("k1"); c("k1", .7); w(.6)
    for i in ("k2", "k3", "k4"): b(i); c(i, .5); w(.9)
    for q, i in (("panas", "p"), ("hujan", "u"), ("mendung", "n")):
        v("tulis_"+q); b(i+"1"); c(i+"1", .6); w(.5); b(i+"2"); c(i+"2", .3); w(.2); b(i+"w"); w(sum(TL[q])+.5*(len(TL[q])-1)+.4+.45*dict(panas=4, hujan=2, mendung=4)[q]+.9); b(i+"e")
        for j in range(len(HR[q])): b(f"{i}h{j}"); c(f"{i}h{j}", .45)
        w(.3); b(i+"3"); c(i+"3", .4); w(1.6)
    v("tekaV"); b("t0"); c("t0", .7); w(1.3)
    v("kuizV"); b("g0"); c("g0", .7); w(1.5)
    for q in CU: loop("g_"+q, 4)
    loop("doaG", 4); loop("kelasG", 4); loop("lapang", 4); loop("sorak", 3); loop("cuba", 3); loop("pesta", 5)
    v("tutup"); b("z0"); w(1.2); b("z1"); c("z1", .3); w(.4); b("z2"); c("z2", .3); w(.4); b("z3"); c("z3", .3); w(.5); b("z4"); c("z4", .4); w(1.0); b("z5"); c("z5", .4); w(.7); b("z6"); c("z6", .4); w(4.0)
