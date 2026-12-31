"""Naskhah dan susunan masa. Isi mengikut buku teks Pendidikan Jasmani (Transisi Tahun 1), tema Dunia di Sekeliling Saya, Misteri Cuaca, muka surat 36:
Aktiviti 1 Lompat Lopak Air dan Aktiviti 2 Bergerak Ikut Cuaca. Aktiviti ribut ialah simulasi di dalam dewan, bukan di luar semasa ribut sebenar."""
C, A, S, W, H, D = "cikgu", "amir", "aisyah", "awan", "sebut", "bersama"; Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
SUARA = dict(cikgu=(Y, -8, 5, 1), sebut=(Y, -16, 8, 1.02), amir=(O, -22, 16, 1.24), aisyah=(Y, -22, 14, 1.17), awan=(Y, -18, 26, 1.30), bersama=(O, -22, 16, 1.24))
WARNA = ("merah", "kuning", "hijau", "biru", "ungu"); CU = ("panas", "hujan", "angin", "ribut"); NM = dict(panas="panas", hujan="hujan", angin="berangin", ribut="ribut")
B = [("b1", A, "Assalamualaikum, kawan-kawan!"), ("b2", S, "Hai semua! Sudah bersedia untuk bergerak hari ini?"), ("b3", W, "Hari ini, kita ada satu misi istimewa!"), ("b4", A, "Misi apa tu?"), ("b5", W, "Kita akan menjadi Peneroka Cuaca!"), ("b5x", W, "Kita akan melompat, dan bergerak mengikut cuaca!"), ("b6", C, "Jom bergerak ikut cuaca!"),
     ("l1", S, "Wah! Banyaknya lopak air!"), ("l2", A, "Bagaimana kita hendak melepasi lopak air ini?"), ("l3", W, "Kita perlu melompat dengan berhati-hati!"),
     ("s0", C, "Sebelum melompat, pastikan kawasan selamat."), ("s1", C, "Kawasan lapang."), ("s2", C, "Lantai tidak licin."), ("s3", C, "Tiada halangan."),
     ("d0", C, "Perhatikan cara Amir melompat!"), ("d1", C, "Satu. Berdiri di belakang gelung."), ("d2", C, "Dua. Bengkokkan sedikit lutut."), ("d3", C, "Tiga. Hayunkan tangan."), ("d4", C, "Empat. Lompat menggunakan kedua-dua kaki."), ("d5", C, "Lima. Mendarat dengan kedua-dua kaki."), ("d5x", C, "Pastikan badan seimbang semasa mendarat."), ("d6", C, "Enam. Terus bergerak ke gelung seterusnya."), ("d7", C, "Jom kita cuba bersama-sama!"),
     ("g1", C, "Sekarang, giliran kamu pula!"), ("g2", C, "Bangun daripada tempat duduk, dan cari ruang yang selamat."), ("g3", C, "Bayangkan ada lopak air di hadapan kamu."), ("g4", C, "Jom melompat!"),
     ("n1", H, "Satu."), ("n2", H, "Dua."), ("n3", H, "Tiga."), ("n4", H, "Lompat!"),
     ("k1", W, "Adakah kamu tahu, setiap cuaca mempunyai pergerakan yang berbeza?"), ("k2", A, "Wah! Jom kita cuba!"),
     ("p0", C, "Misi satu. Cuaca panas!"), ("p1", C, "Apabila cuaca panas, kita berjalan sambil mengipas tangan."), ("p2", C, "Berjalan perlahan-lahan."), ("p3", C, "Gerakkan tangan seperti mengipas."), ("p4", C, "Buat muka kepanasan!"), ("p5", S, "Fuh, panasnya!"),
     ("h0", C, "Misi dua. Cuaca hujan!"), ("h1", S, "Alamak! Hujan! Cepat, cari tempat berteduh!"), ("h2", C, "Apabila hujan turun, kita berlari kecil mencari tempat berteduh."), ("h3", C, "Berlari setempat perlahan-lahan."), ("h4", C, "Letakkan tangan di atas kepala."), ("h5", C, "Pandang kiri dan kanan. Cari tempat berteduh!"),
     ("a0", C, "Misi tiga. Cuaca berangin!"), ("a1", A, "Wah! Anginnya kuat!"), ("a2", C, "Apabila angin bertiup, kita menggerakkan badan ke kiri dan ke kanan."), ("a3", C, "Berdiri tegak."), ("a4", C, "Gerakkan badan ke kiri."), ("a5", C, "Gerakkan badan ke kanan."), ("a6", C, "Hayunkan kedua-dua tangan."), ("a7", W, "Jom bergerak seperti pokok ditiup angin!"),
     ("r0", C, "Misi empat. Cuaca ribut!"), ("r1", C, "Apabila berlaku ribut, kita perlu berhati-hati. Masuk ke dalam bangunan yang selamat."), ("r2", C, "Sekarang, kita berlakon sahaja, di dalam dewan."), ("r3", C, "Berlari pantas di tempat sendiri."), ("r4", W, "Apabila dengar bunyi guruh, berhenti!"), ("r5", C, "Berdiri tegak, dan kekalkan keseimbangan."),
     ("t0", W, "Cuaca apa? Jom bergerak!"), ("c1", A, "Sekarang, kita masuk ke cabaran terakhir!"), ("c2", S, "Adakah kawan-kawan bersedia?"), ("w1", C, "Tahniah! Kamu wira peneroka cuaca!"), ("w2", D, "Hore!"), ("q0", S, "Jom jawab lima soalan!"),
     ("z1", A, "Hari ini, kita sudah belajar melompat melepasi lopak air!"), ("z2", S, "Kita juga sudah belajar bergerak mengikut cuaca!"), ("z3", W, "Jangan lupa bersenam, dan sentiasa menjaga keselamatan!"), ("z4", D, "Badan sihat, badan cergas!"), ("z5", D, "Saya suka bergerak!"), ("z6", D, "Saya suka Pendidikan Jasmani!")]
LEPAS = [("mL", C, "Tolong Amir melompat! Tekan butang lompat."), *[("lg_"+c, H, f"Lompat ke gelung {c}!") for c in WARNA], ("sy1", S, "Hebatnya, Amir!"), ("sy2", S, "Bagus! Teruskan melompat!"), ("sy3", A, "Yay! Saya berjaya!"),
    ("gm", C, "Pastikan kawasan kamu selamat. Tekan setiap tanda, kemudian tekan mula."), ("rehat", C, "Bagus! Rehat sebentar. Tarik nafas."), ("sekali", C, "Sekali lagi!"), ("hebat5", C, "Syabas! Kamu sudah melompat lima kali!"),
    ("i_panas", C, "Jom ikut Amir! Berjalan sambil mengipas tangan."), ("i_hujan", C, "Jom ikut Amir! Berlari setempat, dan cari tempat berteduh."), ("i_angin", C, "Jom ikut Amir! Gerakkan badan ke kiri dan ke kanan."), ("i_ribut", C, "Jom ikut Amir! Berlari setempat. Dengar bunyi guruh, berhenti!"),
    *[("w_"+q, H, f"Cuaca {NM[q]}!") for q in CU], ("berhenti", W, "Berhenti!"), ("bagus", C, "Bagus!"), ("hebat", C, "Hebat! Pandainya kamu bergerak!"),
    ("pilih", C, "Pilih cuaca. Watak akan bergerak, dan kamu ikut!"), ("kad", C, "Pilih satu kad misteri. Buat pergerakan yang betul!"), ("kadL", C, "Pilih kad seterusnya."), ("kadS", C, "Syabas! Semua kad sudah dibuka!"),
    *[(f"pu{i}", C, f"Pusingan {n}!") for i, n in enumerate(("satu", "dua", "tiga", "empat"), 1)], ("sedia", H, "Sedia! Mula!"),
    ("k_1", C, "Apakah yang perlu dilakukan apabila cuaca panas?"), ("k_2", C, "Apakah pergerakan ketika cuaca hujan?"), ("k_3", C, "Bagaimanakah kita bergerak apabila cuaca berangin?"), ("k_4", C, "Apakah yang perlu dilakukan apabila mendengar bunyi guruh dalam aktiviti ini?"), ("k_5", C, "Apakah yang perlu kita lakukan sebelum aktiviti melompat?"),
    ("r_1", C, "Betul! Berjalan sambil mengipas tangan."), ("r_2", C, "Betul! Berlari kecil mencari tempat berteduh."), ("r_3", C, "Betul! Gerakkan badan ke kiri dan ke kanan."), ("r_4", C, "Betul! Berhenti."), ("r_5", C, "Betul! Pastikan kawasan selamat."),
    ("betul", C, "Hebat! Jawapan kamu betul!"), ("salah", C, "Tidak mengapa, cuba sekali lagi!"), ("m_5", C, "Lima daripada lima! Kamu juara Pendidikan Jasmani!"), ("m_4", C, "Syabas, cemerlang!"), ("m_3", C, "Bagus, teruskan bergerak!"), ("m_0", C, "Jom cuba lagi!"), ("markah", C, "Berapakah markah kamu?"), ("jumpa", C, "Syabas, kawan-kawan! Badan sihat, badan cergas! Jumpa lagi!")]
GAB = {q[0]: q[-1] for q in B+LEPAS if q[1] == D}   # disebut serentak oleh Amir, Aisyah dan Awan (gabung.py)
SELA = 1.05   # jarak kiraan 1, 2, 3, lompat
def susun(g):
    c, w, b, v = g.cakap, g.tunggu, g.babak, g.video
    def loop(i, s): v(i); b(i); w(s)
    def baris(L, awal=.5, sela=.45, akhir=1.0):
        for j, i in enumerate(L): b(i); c(i, awal if j == 0 else .3); w(akhir if i == L[-1] else sela)
    v("buka"); b("b0"); w(2.9); baris(("b1", "b2"), .2, .4, .3); b("aw"); w(1.3); baris(("b3", "b4", "b5"), .1, .35, .15); b("b5x"); c("b5x", .1); w(.5); b("b6"); c("b6", 1.0); w(2.8)
    v("lopak"); b("l0"); w(2.4); baris(("l1", "l2", "l3"), .2, .4, 1.0)
    v("selamatV"); baris(("s0", "s1", "s2", "s3"), .5, .7, 1.3)
    v("demo"); baris(("d0", "d1", "d2"), .5, .7, .9); b("d3"); c("d3", .3); w(1.1); b("d4"); c("d4", .3); w(.3); b("d4u"); w(1.5); b("d5"); c("d5", .3); w(.4); b("d5x"); c("d5x", .3); w(.8); b("d6"); c("d6", .3); w(.3); b("d6u"); w(3.4); b("d7"); c("d7", .4); w(.8)
    for i in range(6): loop(f"id{i}", 2)
    for i in range(1, 6): loop(f"lo{i}", 2.4)
    v("giliranV"); baris(("g1", "g2", "g3", "g4"), .5, .5, .9)
    v("kira"); b("n0"); w(.3)
    for i in range(1, 5): b(f"n{i}"); g.pada(f"n{i}", g.B[f"n0"]+.3+(i-1)*SELA)
    w(1.9); loop("rehat", 4)
    v("kadV"); b("k0"); w(.9); baris(("k1", "k2"), .2, .5, 1.1)
    v("panasV"); baris(("p0", "p1"), .5, .5, .8); baris(("p2", "p3", "p4", "p5"), .5, 1.5, 1.2); loop("panasG", 4)
    v("hujanV"); baris(("h0", "h1"), .5, .5, 2.2); baris(("h2",), .5, 0, .9); baris(("h3", "h4", "h5"), .4, 1.5, 1.6); loop("hujanG", 4)
    v("anginV"); baris(("a0", "a1", "a2"), .5, .6, .8); baris(("a3", "a4", "a5", "a6"), .4, 1.2, 1.7); baris(("a7",), .3, 0, 2.6); loop("anginG", 4)
    v("ributV"); baris(("r0", "r1"), .5, .5, .8); baris(("r2", "r3"), .4, .5, 1.9); b("r4"); c("r4", .3); w(1.0); b("bum"); w(1.4); b("r5"); c("r5", .2); w(1.6); loop("ributG", 4); loop("ributS", 4)
    v("gameV"); b("t0"); c("t0", .8); w(1.8)
    v("cabarV"); baris(("c1", "c2"), .6, .4, 1.3)
    for q in CU: loop("c_"+q, 4)
    loop("c_henti", 4)
    v("wiraV"); b("w0"); w(.4); b("w1"); c("w1", .4); b("w2"); c("w2", .2); w(3.0)
    v("kuizV"); b("q0"); c("q0", .7); w(1.3)
    loop("lapang", 4); loop("dewanG", 4); loop("cuba", 3); loop("pesta", 6)
    v("tutup"); b("z0"); w(.8); baris(("z1", "z2", "z3"), .3, .4, .5); b("z4"); c("z4", .4); w(1.4); b("z5"); c("z5", .3); w(.5); b("z6"); c("z6", .3); w(4.4)
