"""Jana suara (edge-tts ms-MY). Ibu, penjual dan Nabila: kadar TTS dilaras, kemudian disampel semula supaya nada dan formant berubah bersama tanpa vokoder (tidak robotik).
python 1_suara.py FOLDER_KERJA -> FOLDER/<id>.wav (48 kHz mono) + FOLDER/kata.json (masa setiap perkataan)"""
import asyncio, json, os, subprocess, sys, numpy as np, edge_tts, soundfile as sf
K = sys.argv[1]; os.makedirs(K, exist_ok=True); PX = os.environ.get("HTTPS_PROXY"); Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
# watak: suara, kadar %, nada Hz, nisbah sampel semula (>1 = lebih muda)
W = dict(pencerita=(Y, -8, 4, 1), cikgu=(O, -8, 3, 1), ibu=(Y, -6, -4, .925), nabila=(Y, -25, 14, 1.17), penjual=(Y, -14, 2, 1.055))
# id, watak, teks yang disebut, teks sari kata (jika berbeza: nama huruf dieja mengikut sebutan)
B = [("n1", "pencerita", "Selamat datang ke Kota A Famosa, Melaka!"), ("n2", "pencerita", "Bahasa Melayu Tahun Tiga. Unit satu, Keluarga Cergas.", "Bahasa Melayu Tahun 3. Unit 1: Keluarga Cergas."), ("n3", "pencerita", "Kemahiran menulis. Butang Kenangan."),
("n4", "pencerita", "Ketika melawat ke Kota A Famosa, Nabila tertarik akan keunikan bentuk huruf pada butang yang dijual."),
("d0", "penjual", "Selamat datang! Silakan lihat butang huruf ini."), ("d1", "nabila", "Cantiknya butang huruf ini!"), ("d2", "ibu", "Pilihlah huruf yang kamu suka."), ("d3", "nabila", "Terima kasih, ibu."),
("c1", "cikgu", "Hai murid-murid! Hari ini kita akan belajar menulis huruf menggunakan tulisan berangkai."), ("c2", "cikgu", "Tulisan berangkai mempunyai bentuk huruf yang bersambung."),
("c3", "cikgu", "Lihat! Huruf ai, bi dan yu disambungkan menjadi perkataan, ibu.", "Lihat! Huruf i, b dan u disambungkan menjadi perkataan ibu."), ("c4", "cikgu", "Jom mulakan misi kita! Kumpulkan semua butang huruf!"),
("k0", "cikgu", "Misi pertama, huruf kecil. Perhatikan gerakan pensel."), ("k1", "nabila", "Wah, sepuluh butang!"), ("k2", "nabila", "Lagi tujuh butang!"), ("k9", "cikgu", "Syabas! Dua puluh enam huruf kecil sudah lengkap!"),
("b0", "cikgu", "Misi kedua, huruf besar. Huruf besar tinggi, sampai ke garisan merah di atas."), ("b1", "nabila", "Sepuluh huruf besar!"), ("b2", "nabila", "Sikit sahaja lagi!"), ("b9", "cikgu", "Hebat! Semua butang huruf sudah dikumpulkan!"),
("e1", "cikgu", "Sekarang, mari kita lihat dengan lebih dekat."), ("e2", "cikgu", "Garisan merah ialah panduan atas dan bawah. Garisan biru ialah panduan tengah."), ("e3", "cikgu", "Ikut arah anak panah, satu demi satu."),
("e4", "cikgu", "Huruf ei ditulis di antara dua garisan biru.", "Huruf a ditulis di antara dua garisan biru."), ("e5", "cikgu", "Huruf bi naik hingga ke garisan merah di atas.", "Huruf b naik hingga ke garisan merah di atas."), ("e6", "cikgu", "Huruf ji turun hingga ke garisan merah di bawah.", "Huruf g turun hingga ke garisan merah di bawah."), ("e7", "cikgu", "Huruf besar ei bermula dari garisan biru, naik ke garisan merah.", "Huruf besar A bermula dari garisan biru, naik ke garisan merah."),
("g0", "cikgu", "Masa untuk bermain! Cari huruf yang betul!"), ("q1", "cikgu", "Soalan satu. Pilih huruf kecil tulisan berangkai bagi huruf ei.", "Soalan 1: Pilih huruf kecil tulisan berangkai bagi huruf A."), ("q2", "cikgu", "Soalan dua. Pilih huruf besar tulisan berangkai bagi huruf bi.", "Soalan 2: Pilih huruf besar tulisan berangkai bagi huruf b."), ("q3", "cikgu", "Soalan tiga. Padankan huruf besar dengan huruf kecil.", "Soalan 3: Padankan huruf besar dengan huruf kecil."), ("q4", "cikgu", "Soalan empat. Cari huruf yang sama seperti contoh.", "Soalan 4: Cari huruf yang sama seperti contoh."),
("r1", "nabila", "Tahniah! Jawapan anda betul!"), ("r0", "nabila", "Cuba lagi! Anda pasti boleh!"), ("r2", "nabila", "Tahniah! Jawapan anda betul!"), ("r3", "cikgu", "Tahniah! Jawapan anda betul!"), ("r4", "cikgu", "Tahniah! Jawapan anda betul!"),
("t0", "cikgu", "Jom cuba tulis! Sediakan pensel dan buku kamu."), ("t1", "cikgu", "Tulis huruf kecil ei, bi, si, di, i.", "Tulis huruf kecil a, b, c, d, e."), ("t2", "cikgu", "Bagus! Sekarang, tulis huruf besar ei, bi, si, di, i.", "Bagus! Sekarang, tulis huruf besar A, B, C, D, E."), ("t3", "cikgu", "Hebat! Kamu sudah mencuba."),
("z1", "cikgu", "Tahniah! Hari ini kita sudah belajar menulis huruf menggunakan tulisan berangkai."), ("z2", "cikgu", "Teruskan berlatih supaya tulisan kamu semakin cantik dan kemas!"), ("z3", "nabila", "Saya pandai menulis!")]
SEBUT = dict(zip("abcdefghijklmnopqrstuvwxyz", "ei bi si di i ef ji H ai jei kei el em en o pi kiu ar es ti yu vi dabliu eks wai zet".split()))
B += [(f"h_{c}", "cikgu", s.capitalize()+".", c) for c, s in SEBUT.items()]
B = [b if len(b) == 4 else (*b, b[2]) for b in B]
G = asyncio.Semaphore(4)
async def satu(i, w, t):
    v, r, p, _ = W[w]; ck = f"{K}/{i}.kata"; tanda = [v, r, p, t]
    if os.path.exists(ck) and (q := json.load(open(ck)))[0] == tanda: return i, q[1]
    for c in range(7):
        try:
            a, kt = b"", []
            async with G, asyncio.timeout(20):
              async for m in edge_tts.Communicate(t, v, rate=f"{r:+d}%", pitch=f"{p:+d}Hz", proxy=PX, boundary="WordBoundary").stream():
                if m["type"] == "audio": a += m["data"]
                elif m["type"] == "WordBoundary": kt.append([m["text"], m["offset"]/1e7, m["duration"]/1e7])
            assert a and kt; open(f"{K}/{i}.mp3", "wb").write(a); json.dump([tanda, kt], open(ck, "w")); return i, kt
        except Exception as e: await asyncio.sleep(1.5*(c+1)); err = e
    raise err
async def main():
    h = dict(await asyncio.gather(*[satu(*b[:3]) for b in B])); out = {}
    for i, w, t, papar in B:
        k = W[w][3]; fl = f"asetrate={round(24000*k)},aresample=48000:resampler=soxr:precision=28" if k != 1 else "aresample=48000"
        x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{K}/{i}.mp3", "-af", fl.replace(":resampler=soxr:precision=28", ""), "-f", "f64le", "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float64).copy()
        q = np.abs(x) > .012*np.abs(x).max(); a, b = np.argmax(q), len(q)-np.argmax(q[::-1]); a = max(0, a-1200); b = min(len(x), b+3600); x = x[a:b]; x *= .1/np.sqrt((x**2).mean()); x *= min(1, .95/np.abs(x).max())
        f = min(len(x), 960); x[:240] *= np.linspace(0, 1, 240); x[-f:] *= np.linspace(1, 0, f); sf.write(f"{K}/{i}.wav", x.astype(np.float32), 48000); out[i] = dict(w=w, teks=papar, tempoh=len(x)/48000, kata=[[c, s/k-a/48000, d/k] for c, s, d in h[i]]); print(i, w, round(len(x)/48000, 2), len(h[i]), t)
    json.dump(out, open(f"{K}/kata.json", "w"), ensure_ascii=False, indent=0)
asyncio.run(main())
