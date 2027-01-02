"""Naskhah 'Empat Jabatan, Satu Pesakit': peranan patient care departments dalam perkhidmatan perioperatif (nota pengguna).
Satu pencerita (Jururawat Aina) supaya mudah diganti dengan suara lain. Setiap baris: (suara, sari kata[, {sebut, jeda}])."""
N = "aina_j"
def b(t, s=None, j=.5): return (N, t, dict(jeda=j, **({"sebut": s} if s else {})))
V = {"jabatan": dict(tajuk="Empat Jabatan, Satu Pesakit", nilai="", warna=["#4fa39b"], babak=[
 ("buka", "Pembuka", [
  b("Hai! Saya Jururawat Aina. Selamat datang ke hospital kertas kita!"),
  b("Hari ini, kita belajar peranan jabatan penjagaan pesakit dalam perkhidmatan perioperatif."),
  b("Perioperatif bermaksud sebelum, semasa dan selepas pembedahan.", j=.7),
  b("Ada empat jabatan. A, Patient Care Division. B, Emergency Department. C, Outpatient Department. D, Intensive Care Unit.", "Ada empat jabatan. A, Peisyen Care Division. B, Emergency Department. C, Autpeisyen Department. D, Intensive Care Unit."),
  b("Jom masuk, satu demi satu!", j=.3)]),
 ("sA", "Patient Care Division", [
  b("Jabatan A, Patient Care Division, iaitu wad pesakit.", "Jabatan A, Peisyen Care Division, iaitu wad pesakit."),
  b("Pertama, wad menerima pesakit sebelum dan selepas pembedahan.", j=.6),
  b("Kedua, menyediakan pesakit untuk prosedur pembedahan.", j=.7),
  b("Ketiga, memastikan ujian dan persediaan praoperatif sudah lengkap.", j=.7),
  b("Keempat, menyampaikan sejarah perubatan, keadaan pesakit dan keperluan kejururawatan kepada staf dewan bedah.", j=.6),
  b("Kelima, memantau dan merawat pesakit selepas pembedahan.", j=.7),
  b("Keenam, mengekalkan kesinambungan penjagaan semasa pesakit dipindahkan antara jabatan.", j=.7),
  b("Ringkasnya: terima, sedia, lengkapkan, maklum, pantau, sambung.", "Ringkasnya, terima, sedia, lengkapkan, maklum, pantau, sambung.", .7)]),
 ("sB", "Emergency Department / Trauma Center", [
  b("Jabatan B, Emergency Department, atau Trauma Center. Di sini, setiap saat penting!"),
  b("Pertama, memberi penilaian dan rawatan segera kepada pesakit kecemasan.", j=.7),
  b("Kedua, menstabilkan keadaan awal pesakit yang tenat atau cedera.", j=.7),
  b("Ketiga, memberi resusitasi kecemasan apabila perlu.", j=.8),
  b("Keempat, menyelaras dengan pasukan dewan bedah jika pembedahan kecemasan diperlukan.", j=.7),
  b("Kelima, menyerahkan maklumat penting pesakit kepada pasukan perioperatif.", j=.7),
  b("Ringkasnya: nilai, stabilkan, resusitasi, selaras, serah.", "Ringkasnya, nilai, stabilkan, resusitasi, selaras, serah.", .7)]),
 ("sC", "Outpatient / Ambulatory Care Department", [
  b("Jabatan C, Outpatient, atau Ambulatory Care Department. Pesakit datang dan pulang pada hari yang sama.", "Jabatan C, Autpeisyen, atau Ambiuletori Care Department. Pesakit datang dan pulang pada hari yang sama."),
  b("Pertama, menerima pesakit untuk day surgery, iaitu pembedahan harian.", j=.7),
  b("Kedua, melengkapkan penilaian dan persediaan praoperatif.", j=.7),
  b("Ketiga, memberi arahan kepada pesakit tentang pembedahan dan penjagaan selepas pembedahan.", j=.7),
  b("Keempat, menyelaras pemindahan pesakit ke dewan bedah.", j=.8),
  b("Kelima, memerhati pesakit selepas pembedahan sebelum pesakit dibenarkan pulang.", j=.7),
  b("Ringkasnya: terima, lengkapkan, ajar, pindah, perhati.", "Ringkasnya, terima, lengkapkan, ajar, pindah, perhati.", .7)]),
 ("sD", "Intensive Care Unit (ICU)", [
  b("Jabatan D, Intensive Care Unit, atau ICU, iaitu unit rawatan rapi.", "Jabatan D, Intensive Care Unit, atau ai-si-yu, iaitu unit rawatan rapi."),
  b("Pertama, memberi penjagaan khusus kepada pesakit kritikal.", j=.7),
  b("Kedua, memantau tanda vital dan fungsi fisiologi yang penting.", j=.8),
  b("Ketiga, memberi bantuan ventilasi dan sokongan hayat lain apabila diperlukan.", j=.7),
  b("Keempat, menyediakan pesakit yang memerlukan pembedahan kecemasan atau berisiko tinggi.", j=.7),
  b("Kelima, memantau secara berterusan pesakit selepas pembedahan yang memerlukan rawatan rapi.", j=.7),
  b("Ringkasnya: jaga, pantau, sokong, sedia, teruskan.", "Ringkasnya, jaga, pantau, sokong, sedia, teruskan.", .7)]),
 ("banding", "Kata kunci", [
  b("Macam mana nak bezakan keempat-empatnya? Ingat kata kuncinya."),
  b("Wad, kesinambungan.", j=.4), b("Kecemasan, segera.", j=.4), b("Outpatient, pembedahan harian.", "Autpeisyen, pembedahan harian.", .4), b("ICU, pemantauan rapi.", "Ai-si-yu, pemantauan rapi.", .6)]),
 ("ingat", "Cara ingat", [
  b("Nak ingat susunannya? Sebut ayat ini.", j=.4),
  b("Pak Elias Order Ikan!", j=.7),
  b("P, Patient Care. E, Emergency. O, Outpatient. I, Intensive Care.", "P, Peisyen Care. E, Emergency. O, Autpeisyen. I, Intensive Care.", .6),
  b("Sebut sekali lagi! Pak Elias Order Ikan!", j=.8)]),
 ("k1", "Kuiz 1", [b("Masa untuk uji diri! Jabatan mana yang menerima pesakit day surgery?", j=3.9), b("Jawapannya C, Outpatient atau Ambulatory Care.", "Jawapannya C, Autpeisyen atau Ambiuletori Care.")]),
 ("k2", "Kuiz 2", [b("Soalan kedua. Jabatan mana yang memberi resusitasi kecemasan?", j=3.9), b("Jawapannya B, Emergency Department.")]),
 ("k3", "Kuiz 3", [b("Soalan ketiga. Jabatan mana yang memberi bantuan ventilasi?", j=3.9), b("Jawapannya D, Intensive Care Unit.")]),
 ("k4", "Kuiz 4", [b("Soalan terakhir. Jabatan mana yang mengekalkan kesinambungan penjagaan antara jabatan?", j=3.9), b("Jawapannya A, Patient Care Division.", "Jawapannya A, Peisyen Care Division.")]),
 ("tutup", "Penutup", [
  b("Empat jabatan, satu matlamat. Pesakit selamat sebelum, semasa dan selepas pembedahan."),
  b("Selamat mengulang kaji, dan semoga berjaya dalam peperiksaan!", j=2.2)])])}
