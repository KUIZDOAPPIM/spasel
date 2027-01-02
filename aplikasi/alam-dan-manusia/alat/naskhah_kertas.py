"""Skrip video 7 Alam dan Manusia Tahun 1 KP 2027 (buku teks m/s 14-15), gaya potongan kertas. Narator: robot Deta.
Arahan aktiviti dan dialog "Terima kasih, mak" / "Rajinnya anak ayah" ikut halaman; dialog lain, kuiz dan cabaran ditulis asal."""
d = "deta"
V = dict(sayang=dict(tajuk="Sayang Keluarga", nilai="", warna="#ef7f64", sumber="Rujukan: Buku teks Alam dan Manusia Tahun 1 (KP 2027), m/s 14 dan 15", babak=[
 ("buka", "", [(d, "Bip bop! Hai kawan-kawan! Hari ini, dunia Deta diperbuat daripada kertas!"), (d, "Ada rumah kertas, pokok kertas, dan keluarga kertas."), (d, "Jom belajar cara sayang keluarga!", dict(jeda=1.5))]),
 ("s1", "Cari Persamaan", [(d, "Aktiviti pertama. Cari persamaan antara kamu dengan ibu, bapa, nenek dan datuk."), ("adam", "Saya pandang cermin. Kemudian, saya buka album keluarga."),
   ("adam", "Rambut saya lurus, sama seperti ibu!", dict(jeda=.9)), ("adam", "Senyuman saya, sama seperti ayah!", dict(jeda=.9)), ("adam", "Lesung pipit saya, sama seperti nenek!", dict(jeda=.9)), ("adam", "Saya suka berkebun, sama seperti datuk!", dict(jeda=.9)),
   (d, "Persamaan boleh ada pada rupa, suara, atau perkara yang kita suka.", dict(jeda=.7))]),
 ("s2", "Ceritakan kepada Rakan", [(d, "Aktiviti kedua. Ceritakan persamaan itu kepada rakan."), ("adam", "Hai kawan-kawan! Ini gambar keluarga saya."), ("adam", "Saya suka berkebun, macam datuk."), ("kavi", "Saya pula suka menyanyi, macam nenek saya!"),
   (d, "Semasa kawan bercerita, kita dengar dengan baik.", dict(jeda=.7))]),
 ("s3", "Tunjukkan Rasa Sayang", [(d, "Ayuh, tunjukkan rasa sayang kepada ahli keluarga!"), ("mei", "Terima kasih, mak.", dict(jeda=.7)), (d, "Mia ucap terima kasih. Itu tanda sayang.", dict(jeda=.7)), ("ayah", "Rajinnya anak ayah.", dict(jeda=.7)),
   (d, "Adam tolong ayah kumpul daun kering. Itu pun tanda sayang.", dict(jeda=.8))]),
 ("s4", "Filem Sayang", [(d, "Ada banyak lagi cara. Jom tonton filem kertas ini!"), (d, "Satu, bermain bersama-sama."), ("adam", "Yeay! Saya naik tangga!", dict(jeda=.8)), ("mei", "Ini bunga dan kad, untuk ibu!"), ("ibu", "Terima kasih, sayang."),
   (d, "Dua, beri bunga dan kad buatan sendiri.", dict(jeda=.7)), ("adam", "Saya sayang ayah!"), (d, "Tiga, peluk ahli keluarga kita.", dict(jeda=.9))]),
 ("s5", "Giliran Kamu", [(d, "Sekarang giliran kamu! Ceritakan cara kamu menunjukkan rasa sayang kepada ahli keluarga.", dict(jeda=5.2)), (d, "Kita boleh salam tangan, kemas rumah, dan dengar nasihat mereka.", dict(jeda=.8))]),
 ("kuiz", "", [(d, "Jom fikir! Ibu sedang melipat baju. Apa yang patut kamu buat?", dict(jeda=3.6)), (d, "Betul! Kita tolong ibu melipat baju.", dict(jeda=.9))]),
 ("ulang", "", [(d, "Jom ingat lima tanda sayang."), (d, "Ucap terima kasih."), (d, "Tolong keluarga."), (d, "Main bersama-sama."), (d, "Beri kad dan bunga."), (d, "Peluk dengan kasih sayang.", dict(jeda=1))]),
 ("tutup", "", [(d, "Cabaran hari ini: buat satu kad kertas untuk keluarga kamu!", dict(jeda=.8)), (d, "Jangan lupa like, share dan subscribe channel Cikgu SYAZONE!", dict(sebut="Jangan lupa laik, syer dan sabskraib channel Cikgu Syazon!", jeda=1)), ("semua", "Kami sayang keluarga!", dict(jeda=2.2))])]))
