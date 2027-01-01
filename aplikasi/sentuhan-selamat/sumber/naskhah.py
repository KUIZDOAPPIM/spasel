"""Naskhah dan susunan masa. Isi mengikut buku teks Bahasa Melayu (Transisi Tahun 1), tema Saya Sihat, Saya Selamat, subtema Berhati-hati, muka surat 55:
Aktiviti 1 Saya Tahu Sentuhan Selamat! dan Aktiviti 2 Apakah yang Perlu Saya Lakukan? Pendidikan perlindungan diri: positif, tidak menakutkan, tidak menyalahkan murid."""
C = "cikgu"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -13, 4, 1), amir=(O, -22, 16, 1.24), aisyah=(Y, -23, 14, 1.17), bersama=(O, -22, 16, 1.24))
GAB = {"syabas": "Syabas! Kamu memang berani!"}
B = [("b1", C, "Hai, adik-adik! Apa khabar?"), ("b2", C, "Hari ini, kita akan belajar menjaga badan kita."), ("b3", C, "Saya tahu, sentuhan selamat!"),
     ("u1", C, "Lihat! Cikgu ada dua jenis butang."), ("u2", C, "Butang hijau, bermaksud boleh disentuh."), ("u3", C, "Butang merah, bermaksud tidak boleh disentuh."),
     ("g0", C, "Jom letakkan butang pada gambar!"), ("g1", C, "Rambut. Butang hijau."), ("g2", C, "Tangan. Butang hijau."), ("g3", C, "Pipi. Butang hijau."), ("g4", C, "Dada. Butang merah."), ("g5", C, "Perut. Butang merah."),
     ("g6", C, "Anggota sulit ialah bahagian yang ditutup oleh pakaian dalam."), ("g7", C, "Anggota sulit juga tidak boleh disentuh."),
     ("j0", C, "Sekarang, kita buat jadual."), ("j1", C, "Sentuhan selamat. Rambut, tangan, dan pipi."), ("j2", C, "Sentuhan tidak selamat. Dada, dan perut."), ("j3", C, "Ingat! Jika kamu tidak suka disentuh, kamu boleh berkata, tidak!"),
     ("e0", C, "Apakah yang perlu saya lakukan? Mari lihat enam situasi."),
     ("e1", C, "Jika ada orang cuba mengambil gambar kamu semasa kamu tidak berpakaian."), ("r1", "amir", "Tidak! Jangan ambil gambar saya!"),
     ("e2", C, "Jika ada orang meminta kamu membuka pakaian."), ("r2", "aisyah", "Tidak! Saya tidak mahu!"),
     ("e3", C, "Jika ada orang menunjukkan anggota sulitnya kepada kamu."), ("r3", "amir", "Tidak! Saya tidak mahu lihat!"),
     ("e4", C, "Jika ada orang cuba menyentuh anggota sulit kamu."), ("r4", "aisyah", "Tidak! Jangan sentuh saya!"),
     ("e5", C, "Jika ada orang menunjukkan gambar atau video yang tidak sopan."), ("r5", "amir", "Tidak! Saya tidak mahu tengok!"),
     ("e6", C, "Jika ada orang memegang dan mencium kamu, dan kamu tidak suka."), ("r6", "aisyah", "Tidak! Saya tidak suka!"),
     ("t0", C, "Ingat tiga perkara ini!"), ("t1", C, "Satu. Jerit!"), ("t1a", "amir", "Tidak!"), ("t2", C, "Dua. Lari!"), ("t3", C, "Tiga. Beritahu!"), ("t3a", "amir", "Cikgu, saya mahu beritahu sesuatu."), ("t3b", C, "Terima kasih kerana memberitahu cikgu. Kamu berani!"),
     ("t4", C, "Beritahu ibu, ayah, guru, atau orang dewasa yang kamu percayai."), ("t5", C, "Jangan takut. Ini bukan salah kamu."),
     ("c0", C, "Jom uji minda! Ada lima soalan."),
     ("z1", C, "Syabas, adik-adik! Kamu sudah tahu menjaga diri."), ("z2", "amir", "Badan saya, milik saya!"), ("z3", "aisyah", "Saya berani berkata, tidak!"), ("z4", C, "Jerit, lari, dan beritahu!")]
# dimainkan oleh aplikasi (bukan di dalam klip)
KB = {"rambut": "Rambut", "tangan": "Tangan", "pipi": "Pipi", "dada": "Dada", "perut": "Perut"}
QT = [("Ada orang cuba mengambil gambar kamu semasa kamu tidak berpakaian.", "Jerit, dan lari", "Diam sahaja", 0), ("Ada orang meminta kamu membuka pakaian.", "Ikut sahaja", "Kata tidak, dan lari", 1), ("Ada orang menunjukkan anggota sulitnya kepada kamu.", "Lari, dan beritahu guru", "Simpan rahsia", 0),
      ("Ada orang cuba menyentuh anggota sulit kamu.", "Diam sahaja", "Jerit, tidak!", 1), ("Ada orang menunjukkan video yang tidak sopan.", "Jangan tengok, dan beritahu ibu", "Tengok bersama-sama", 0), ("Ada orang mencium kamu, dan kamu tidak suka.", "Simpan rahsia", "Lari, dan beritahu ayah", 1)]
TB = ["Betul! Jerit dan lari.", "Betul! Kata tidak dan lari.", "Betul! Lari dan beritahu guru.", "Betul! Jerit sekuat hati.", "Betul! Jangan tengok, dan beritahu ibu.", "Betul! Lari dan beritahu ayah."]
QK = [("Apakah maksud butang hijau?", ["Boleh disentuh", "Tidak boleh disentuh", "Ambil gambar"], "Betul! Butang hijau bermaksud boleh disentuh."),
      ("Anggota badan manakah yang tidak boleh disentuh oleh orang lain?", ["Tangan", "Dada", "Rambut"], "Betul! Dada tidak boleh disentuh oleh orang lain."),
      ("Ada orang membuat kamu berasa tidak selamat. Apakah yang perlu kamu jerit?", ["Terima kasih", "Selamat jalan", "Tidak"], "Betul! Jerit, tidak!"),
      ("Selepas lari, apakah yang perlu kamu buat?", ["Simpan rahsia", "Beritahu orang dewasa yang dipercayai", "Terus tidur"], "Betul! Beritahu orang dewasa yang dipercayai."),
      ("Siapakah yang boleh kamu beritahu?", ["Ibu, ayah, atau guru", "Orang yang tidak dikenali", "Tiada sesiapa"], "Betul! Beritahu ibu, ayah, atau guru.")]
LEPAS = [("bt_0", C, "Boleh disentuh, atau tidak boleh disentuh? Tekan butang hijau atau merah."), *[("bt_"+k, C, v+".") for k, v in KB.items()], *[("by_"+k, C, f"Betul! {v}, {'tidak boleh disentuh' if k in ('dada', 'perut') else 'boleh disentuh'}.") for k, v in KB.items()], ("bt_9", C, "Syabas! Semua butang sudah diletakkan."),
    ("jd_0", C, "Jom lengkapkan jadual. Sentuhan selamat, atau sentuhan tidak selamat?"), ("jd_x", C, "Cuba jadual yang satu lagi."), ("jd_9", C, "Bijaknya kamu! Jadual sudah lengkap."),
    ("sq_0", C, "Apakah yang perlu kamu lakukan?"), *[(f"s_{i}", C, q) for i, (q, _, _, _) in enumerate(QT, 1)], *[(f"so_{i}{'ab'[n]}", C, x+".") for i, q in enumerate(QT, 1) for n, x in enumerate(q[1:3])], *[(f"sb_{i}", C, t) for i, t in enumerate(TB, 1)],
    ("ss_0", C, "Susun tiga tindakan mengikut urutan."), ("ss_1", C, "Jerit."), ("ss_2", C, "Lari."), ("ss_3", C, "Beritahu."), ("ss_9", C, "Syabas! Jerit, lari, dan beritahu!"),
    *[(f"q_{i}", C, q) for i, (q, _, _) in enumerate(QK, 1)], *[(f"p_{i}{'abc'[n]}", C, x+".") for i, (_, P, _) in enumerate(QK, 1) for n, x in enumerate(P)], *[(f"a_{i}", C, a) for i, (_, _, a) in enumerate(QK, 1)],
    ("hebat", C, "Hebat!"), ("cubaN", C, "Tidak mengapa! Cuba lagi."), ("k_5", C, "Hebat! Semua jawapan kamu betul!"), ("k_3", C, "Bagus! Teruskan usaha!"), ("k_0", C, "Tidak mengapa! Jom cuba lagi!"), ("syabas", "bersama", GAB["syabas"])]
X = {}
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    v("buka"); b("b0"); w(3.2); b("b1"); c("b1", .3); w(.5); b("b2"); c("b2", .3); w(.5); b("b3"); c("b3", .4); w(4.0)
    v("butang"); b("u1"); c("u1", .7); w(.6); b("u2"); c("u2", .4); w(1.0); b("u3"); c("u3", .4); w(1.2)
    v("letak"); b("g0"); c("g0", .7); w(.8)
    for i in range(1, 6): b(f"g{i}"); c(f"g{i}", .5); w(1.1)
    b("g6"); c("g6", .5); w(.5); b("g7"); c("g7", .3); w(1.2)
    v("jadual"); b("j0"); c("j0", .7); w(.5); b("j1"); c("j1", .4); w(1.0); b("j2"); c("j2", .4); w(1.0); b("j3"); c("j3", .4); w(1.3)
    v("situasiA"); b("e0"); c("e0", .7); w(.8)
    for i in (1, 2, 3): b(f"e{i}"); c(f"e{i}", .7); w(.7); b(f"r{i}"); c(f"r{i}", .2); w(1.3)
    v("situasiB")
    for i in (4, 5, 6): b(f"e{i}"); c(f"e{i}", .7); w(.7); b(f"r{i}"); c(f"r{i}", .2); w(1.3)
    v("tindak"); b("t0"); c("t0", .7); w(.7); b("t1"); c("t1", .4); w(.4); b("t1a"); c("t1a", .15); w(1.1); b("t2"); c("t2", .4); w(2.6); b("t3"); c("t3", .4); w(1.0); b("t3a"); c("t3a", .2); w(.4); b("t3b"); c("t3b", .2); w(.8); b("t4"); c("t4", .4); w(1.0); b("t5"); c("t5", .3); w(1.4)
    v("cabar"); b("c0"); c("c0", .6); w(1.3)
    v("tutup"); b("z1"); c("z1", .7); w(.5); b("z2"); c("z2", .3); w(.5); b("z3"); c("z3", .3); w(.6); b("z4"); c("z4", .4); w(4.6)
    for i in ("latarP", "latarG"): v(i); b(i); w(6)
    v("pesta"); b("pesta"); w(5)
