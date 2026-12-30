"""Naskhah dan susunan masa. Aktiviti dikekalkan daripada buku teks: tema Dunia di Sekeliling Saya, Misteri Cuaca, Bahasa Melayu, muka surat 30."""
CUACA = ["ribut", "hujan", "panas"]; HARI = ["Isnin", "Selasa", "Rabu", "Khamis", "Jumaat", "Sabtu", "Ahad"]
P = "pencerita"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(pencerita=(Y, -12, 4, 1), sebut=(Y, -24, 4, 1), aiman=(O, -24, 16, 1.24))
B = [("b1", "aiman", "Hai kawan-kawan! Apa khabar?"), ("b2", "aiman", "Hari ini kita akan menjadi detektif cuaca!"), ("b3", "aiman", "Adakah hari ini panas, hujan atau ribut?"), ("b4", "aiman", "Jom kita siasat bersama-sama!"), ("b5", P, "Misteri Cuaca."),
     ("k1", "aiman", "Mari kita kenali jenis-jenis cuaca!"),
     ("g1", "aiman", "Jom jadi penyiasat cuaca!"), ("g2", P, "Hasilkan buku log cuaca."), ("g3", P, "Perhatikan keadaan cuaca dan catat pemerhatian setiap hari selama satu minggu."), ("g4", P, "Tulis ayat mudah berdasarkan pemerhatian."),
     ("l1", P, "Adakah kamu suka menyanyi?"), ("l2", P, "Jom kita nyanyikan lagu Cuaca!"),
     ("p1", P, "Seret perkataan yang betul kepada gambar cuaca yang sesuai!"),
     ("a1", "aiman", "Apabila cuaca berangin, apakah aktiviti yang boleh kita lakukan?"),
     ("d1", "aiman", "Cabaran detektif cuaca! Jom jawab lima soalan."),
     ("z1", "aiman", "Wah! Hebatnya kamu semua!"), ("z2", "aiman", "Hari ini kita telah belajar tentang jenis-jenis cuaca, mencatat pemerhatian dan mengenal pasti aktiviti yang sesuai mengikut cuaca."),
     ("z3", "aiman", "Jangan lupa catat keadaan cuaca setiap hari!"), ("z4", P, "Tahniah, detektif cuaca!")]
# dimainkan oleh aplikasi (bukan di dalam klip)
LEPAS = [(f"i{i}", P, f"Ini cuaca {k}.") for i, k in enumerate(CUACA, 1)]+[(f"n{i}", "sebut", k.capitalize()+".") for i, k in enumerate(CUACA, 1)] + \
        [(f"m{i}", P, f"Hari ini hari {h}.") for i, h in enumerate(HARI, 1)]+[(f"u{i}", P, f"Hari ini {k}.") for i, k in enumerate(CUACA, 1)]+[
    ("mari", P, "Mari sebut bersama-sama."), ("bagus", P, "Bagus!"),
    ("log", P, "Pilih gambar cuaca, kemudian tulis ayat mudah."), ("lencana", P, "Tahniah! Penyiasat cuaca hebat!"),
    ("tS", P, "Jom menari bersama-sama!"), ("tP", P, "Panas! Buat bulatan besar seperti matahari."), ("tH", P, "Hujan! Gerakkan jari seperti titisan air."), ("tR", P, "Ribut! Goyangkan badan seperti pokok."),
    ("q0", P, "Apakah jenis cuaca yang kamu dengar dalam lagu tadi?"), ("bincang", P, "Bagus! Bincangkan jawapan kamu dengan rakan."),
    ("padan", P, "Seret perkataan yang betul kepada gambar cuaca yang sesuai!"),
    ("betul", P, "Syabas! Kamu memang bijak!"), ("salahP", P, "Cuba lagi. Perhatikan gambar dengan teliti."), ("salah", P, "Tidak mengapa. Cuba sekali lagi!"),
    ("namaA", P, "Mari sebut nama aktiviti ini."), ("e1", "sebut", "Bermain layang-layang."), ("e2", "sebut", "Bermain buih sabun."),
    ("q6", P, "Apakah aktiviti yang sesuai dilakukan ketika cuaca berangin?"), ("sebab", P, "Bagus! Ceritakan sebab kamu memilih jawapan itu."),
    ("cerita", P, "Pilih satu cuaca, kemudian ceritakan aktiviti yang sesuai."), ("v1", P, "Apabila cuaca ribut, saya boleh..."), ("v2", P, "Apabila cuaca hujan, saya boleh..."), ("v3", P, "Apabila cuaca panas, saya boleh..."), ("v4", P, "Apabila cuaca berangin, saya boleh..."),
    ("q1", P, "Apakah cuaca apabila matahari bersinar terang?"), ("q2", P, "Apakah yang turun dari awan ketika hujan?"), ("q3", P, "Apakah yang berlaku apabila angin bertiup kencang?"), ("q4", P, "Apakah alat yang boleh digunakan ketika hujan?"), ("q5", P, "Apakah aktiviti yang sesuai dilakukan ketika cuaca berangin?"),
    ("j1", "sebut", "Panas."), ("j2", "sebut", "Air."), ("j3", "sebut", "Cuaca ribut."), ("j4", "sebut", "Payung."),
    ("h3", P, "Cemerlang! Kamu detektif cuaca yang hebat!"), ("h2", P, "Hebat! Syabas!"), ("h1", P, "Bagus! Teruskan usaha!")]
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def gelung(i, s): v(i); b(i); w(s)
    v("buka"); b("b0"); w(5.6); b("b1"); c("b1", .5); w(.5); c("b2", .2); w(.4); b("b3"); c("b3", .3); w(.5); c("b4", .2); w(.8); b("b5"); c("b5", 1.3); w(2.6)
    v("kenal"); c("k1", .6); w(1.4)
    for i in ("ribut", "hujan", "panas"): gelung(i, 6)
    v("logV"); c("g1", .6); w(.7); b("g2"); c("g2", .4); w(.5); c("g3", .2); w(.5); c("g4", .2); w(1.2)
    gelung("padang", 6)
    v("laguV"); c("l1", .9); w(.5); c("l2", .2); w(1.5)
    for i in ("tariS", "tariP", "tariH", "tariR"): gelung(i, 4)
    v("padanV"); c("p1", .7); w(1.2)
    v("anginV"); c("a1", .8); w(1.2); gelung("layang", 6); gelung("buih", 6)
    v("cabarV"); c("d1", .7); w(1.2); gelung("fikir", 4); gelung("betul", 3); gelung("salah", 3)
    v("tutup"); c("z1", .9); w(.5); c("z2", .3); w(.6); c("z3", .3); w(.8); b("z4"); c("z4", .7); w(5.5)
