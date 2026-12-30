"""Naskhah dan susunan masa. Sembilan frasa mengikut buku teks BM Tahun 2 KSSR, Tema 1 Kekeluargaan, Unit 1 (Mendengar dan Bertutur: Ceria Pagi)."""
F = ["Di atas bumbung.", "Di atas balkoni.", "Menjemur kasut.", "Pili air.", "Membasuh basikal.", "Pokok bunga.", "Atap genting.", "Memesin rumput.", "Pagar batu."]
P = "pencerita"
# suara tambahan (lihat enjin/audio/1_suara.py): suara, kadar %, nada Hz, nisbah sampel semula
Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(pencerita=(Y, -14, 4, 1), sebut=(Y, -30, 4, 1), kakak=(Y, -28, 10, 1.12), abang=(O, -30, 16, 1.24), adikP=(Y, -30, 18, 1.24))
# id, watak, teks disebut
B = [("o1", P, "Selamat datang ke dunia pembelajaran Bahasa Melayu!"), ("o2", P, "Hari ini kita akan mengikuti aktiviti menarik bersama keluarga pada hari minggu."),
     ("k0", P, "Mari kenali keluarga ini."), ("k1", P, "Ini datuk."), ("k2", P, "Ini nenek."), ("k3", P, "Ini ayah."), ("k4", P, "Ini ibu."), ("k5", P, "Ini kakak, abang dan adik-adik."),
     ("g1", P, "Ceria pagi di rumah."), ("g2", "adikP", "Selamat pagi!"),
     ("j1", "kakak", "Dengar dengan teliti."), ("j2", "abang", "Perhatikan gambar."), ("j3", "kakak", "Jom sebut bersama-sama!"),
     *[(f"m{i}", ("abang", "kakak")[i % 2], f) for i, f in enumerate(F, 1)],
     ("t1", P, "Jom main teka gambar! Pilih jawapan yang betul."), ("c1", P, "Cabaran sebutan! Sebut dengan kuat dan jelas."),
     ("z1", P, "Tahniah! Kamu telah berjaya belajar pelbagai frasa tentang aktiviti hari minggu bersama keluarga."), ("z2", P, "Jangan lupa membantu keluarga dan sayangi ahli keluarga kita."), ("z3", "kakak", "Belajar Bahasa Melayu, seronoknya!")]
# dimainkan oleh aplikasi (bukan di dalam klip)
LEPAS = [(f"f{i}", "sebut", f) for i, f in enumerate(F, 1)] + [
    ("dengar", P, "Dengar dengan teliti."), ("lihat", P, "Perhatikan gambar."), ("jom", P, "Jom sebut bersama-sama!"), ("bagus", P, "Bagus!"),
    ("qa", P, "Apakah aktiviti yang sedang dilakukan oleh abang?"), ("qk", P, "Apakah aktiviti yang sedang dilakukan oleh kakak?"), ("qy", P, "Apakah aktiviti yang sedang dilakukan oleh ayah?"),
    ("qb", P, "Di manakah burung-burung itu hinggap?"), ("qd", P, "Di manakah adik berdiri?"), ("qn", P, "Apakah yang kamu lihat dalam gambar ini?"), ("qg", P, "Dengar frasa ini. Pilih gambar yang betul."),
    ("betul", P, "Syabas! Pandainya kamu!"), ("salah", P, "Cuba lagi. Dengar dan perhatikan gambar dengan teliti."),
    ("cab", P, "Sebut frasa untuk gambar ini."), ("sentuh", P, "Sentuh ahli keluarga."), ("datuk", P, "Datuk."), ("nenek", P, "Nenek."), ("ayah", P, "Ayah."), ("ibu", P, "Ibu."), ("kakak", P, "Kakak."), ("abang", P, "Abang."), ("adik", P, "Adik."),
    ("h3", P, "Cemerlang! Semua bintang untuk kamu!"), ("h2", P, "Hebat! Syabas!"), ("h1", P, "Bagus! Teruskan usaha!")]
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    v("buka"); b("o1"); c("o1", 2.4); w(.7); b("o2"); c("o2", .5); w(1.2)
    v("kenal"); b("k0"); c("k0", .6); w(.4); b("k1"); c("k1", .4); w(.7); b("k2"); c("k2", .4); w(.7); b("k3"); c("k3", .4); w(.7); b("k4"); c("k4", .4); w(.7); b("k5"); c("k5", .4); w(1.0)
    v("tamu"); b("tamu"); w(6)
    v("pagi"); b("g1"); c("g1", 1.0); w(.7); b("g2"); c("g2", .5); w(1.2)
    for i in range(1, 10): v(f"f{i}"); b(f"f{i}"); w(6)
    v("jom"); b("j1"); c("j1", .7); w(.25); b("j2"); c("j2", .3); w(.25); b("j3"); c("j3", .3); w(1.0)
    for i in range(1, 10): v(f"m{i}"); b(f"m{i}"); c(f"m{i}", .45); w(.5)
    v("dgrK"); b("dgrK"); w(4); v("dgrA"); b("dgrA"); w(4)
    v("teka"); b("t1"); c("t1", .9); w(1.0); v("betul"); b("betul"); w(3); v("salah"); b("salah"); w(3)
    v("cabar"); b("c1"); c("c1", .9); w(1.0)
    v("tutup"); b("z1"); c("z1", 1.0); w(.4); b("z2"); c("z2", .4); w(.5); b("z3"); c("z3", .5); w(5.5)
