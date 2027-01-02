"""Naskhah 'Siapa Menilai Produk Baharu?': lapan peranan ahli jawatankuasa (nota pengguna, Berry & Kohn Bab 6 m/s 96-97).
Setiap baris: (suara, sari kata[, {sebut, jeda}]). Ayat mata 1-3 setiap peranan mengikut nota."""
N = "aina_j"
def peranan(k, w, kenal, mata, kunci, sebut=None):
    return (f"s{k}", kenal, [(N, kenal, dict(jeda=.3, **({"sebut": sebut} if sebut else {})))]+[(w, m, dict(jeda=.45)) for m in mata]+[(N, kunci, dict(jeda=.5))])
V = {"panel": dict(tajuk="Siapa Menilai Produk Baharu?", nilai="", warna=["#7a5cc9"], babak=[
 ("buka", "Pembuka", [
  (N, "Hai! Saya Jururawat Aina. Produk baharu sudah sampai ke hospital. Siapa yang patut menilainya?", dict(jeda=.45)),
  (N, "Bukan seorang, tetapi satu jawatankuasa!", dict(jeda=.5)),
  (N, "Ini soalannya. Terangkan peranan ahli jawatankuasa yang terlibat dalam penilaian produk dan peralatan baharu, dalam perkhidmatan penjagaan pesakit perioperatif.", dict(jeda=.6)),
  (N, "Ada lapan peranan. Jom kenal satu demi satu!")]),
 peranan(1, "farmasi", "Peranan pertama, Pharmacists, iaitu ahli farmasi.", ["Saya menilai keselamatan dan kesesuaian produk ubat-ubatan.", "Saya memastikan produk memenuhi keperluan penggunaan klinikal.", "Saya juga memberi penerangan tentang penyimpanan dan pengendalian produk."], "Kata kuncinya, ubat."),
 peranan(2, "pendidik", "Kedua, Nurse Educators, iaitu jururawat pendidik.", ["Saya memberikan latihan kepada kakitangan mengenai cara penggunaan produk yang betul.", "Saya memastikan pengguna memahami fungsi dan langkah keselamatan peralatan."], "Kata kuncinya, latihan."),
 peranan(3, "biomed", "Ketiga, Biomedical Staff, iaitu kakitangan biomedikal.", ["Saya menilai fungsi, prestasi dan keselamatan teknikal peralatan.", "Saya memastikan peralatan berfungsi dengan baik.", "Saya juga menilai keperluan penyelenggaraan dan pembaikan peralatan."], "Kata kuncinya, teknikal."),
 peranan(4, "luka", "Keempat, Wound Care Team Members, iaitu pasukan penjagaan luka.", ["Saya menilai keberkesanan produk dalam penjagaan dan rawatan luka.", "Saya memastikan produk sesuai dengan keperluan pesakit.", "Saya juga memberikan maklum balas tentang kualiti produk."], "Kata kuncinya, luka.", "Keempat, Wuun Care Team Members, iaitu pasukan penjagaan luka."),
 peranan(5, "infeksi", "Kelima, Infection Control Nurses, iaitu jururawat kawalan infeksi.", ["Saya menilai risiko jangkitan yang berkaitan dengan penggunaan peralatan atau produk.", "Saya memastikan produk mematuhi amalan pencegahan dan kawalan infeksi.", "Saya juga menilai kesesuaian produk dari aspek kebersihan, disinfeksi dan pensterilan."], "Kata kuncinya, infeksi."),
 peranan(6, "terapi", "Keenam, Occupational Therapy dan Physical Therapy, iaitu pasukan terapi cara kerja dan fisioterapi.", ["Saya menilai kesesuaian produk berdasarkan aspek fungsi dan keselamatan pesakit.", "Saya memastikan peralatan membantu pergerakan dan pemulihan pesakit.", "Saya juga memberikan pandangan tentang keselesaan serta ergonomik penggunaan peralatan."], "Kata kuncinya, pergerakan.", "Keenam, Okiupeisyenel Therapy dan Physical Therapy, iaitu pasukan terapi cara kerja dan fisioterapi."),
 peranan(7, "pengurus", "Ketujuh, Nurse Managers, iaitu pengurus jururawat.", ["Saya menyelaras proses penilaian produk dalam jabatan.", "Saya mengumpul maklum balas daripada kakitangan kejururawatan.", "Saya juga memastikan produk memenuhi keperluan perkhidmatan dan peruntukan kewangan."], "Kata kuncinya, selaras."),
 peranan(8, "wad", "Kelapan, Nurses from Postsurgical Areas, iaitu jururawat kawasan selepas pembedahan.", ["Saya menilai kesesuaian produk berdasarkan keperluan penjagaan pesakit selepas pembedahan.", "Saya memberikan maklum balas tentang keberkesanan produk dalam penjagaan pesakit.", "Saya juga mengenal pasti sebarang masalah yang mungkin berlaku selepas penggunaan produk."], "Kata kuncinya, selepas bedah.", "Kelapan, Nurses from Post-surjikel Areas, iaitu jururawat kawasan selepas pembedahan."),
 ("ringkas", "Ringkasan", [(N, "Jom ulang kaji pantas!", dict(jeda=.3))]+[(N, t, dict(jeda=.22, **({"sebut": s} if s else {}))) for t, s in (("Pharmacists, ubat.", 0), ("Nurse Educators, latihan.", 0), ("Biomedical Staff, teknikal.", 0), ("Wound Care Team, luka.", "Wuun Care Team, luka."), ("Infection Control Nurses, infeksi.", 0), ("Terapi, pergerakan.", 0), ("Nurse Managers, selaras.", 0), ("Postsurgical Nurses, selepas bedah.", "Post-surjikel Nurses, selepas bedah."))]),
 ("ingat", "Cara ingat", [
  (N, "Susah nak ingat susunannya? Guna ayat ini.", dict(jeda=.4)),
  (N, "Puan Ema Buka Warung, Ikan Tongkol Menu Popular!", dict(jeda=.7)),
  (N, "Huruf pertama setiap perkataan mewakili satu peranan.", dict(jeda=.4)),
  (N, "Sebut sekali lagi! Puan Ema Buka Warung, Ikan Tongkol Menu Popular!", dict(jeda=.8))]),
 ("rumus", "Cara jawab", [
  (N, "Untuk menghuraikan tugas, ingat tiga kata kerja ini. Menilai, memastikan dan memberi.", dict(jeda=.5)),
  (N, "Contohnya, Pharmacists menilai keselamatan produk ubat, memastikan keperluan klinikal dipenuhi, dan memberi penerangan.", dict(jeda=.5)),
  (N, "Tetapi tidak semua peranan sama. Nurse Managers menyelaras proses dan mengumpul maklum balas.", dict(jeda=.5))]),
 ("k1", "Kuiz 1", [(N, "Masa untuk uji diri! Siapa saya? Saya menilai risiko jangkitan daripada penggunaan produk.", dict(jeda=3.9)), (N, "Jawapannya B, Infection Control Nurses.", dict(jeda=.5))]),
 ("k2", "Kuiz 2", [(N, "Soalan kedua. Saya menilai keperluan penyelenggaraan dan pembaikan peralatan.", dict(jeda=3.9)), (N, "Jawapannya A, Biomedical Staff.", dict(jeda=.5))]),
 ("k3", "Kuiz 3", [(N, "Soalan terakhir. Saya menyelaras proses penilaian produk dalam jabatan.", dict(jeda=3.9)), (N, "Jawapannya C, Nurse Managers.", dict(jeda=.5))]),
 ("tutup", "Penutup", [
  (N, "Setiap ahli melihat produk dari sudut yang berbeza. Gabungan mereka membantu menjaga keselamatan pesakit.", dict(jeda=.5)),
  (N, "Selamat mengulang kaji, dan semoga berjaya dalam peperiksaan!", dict(jeda=2.2))])])}
