"""Jana suara (edge-tts ms-MY). Ibu dan Nabila: kadar TTS dilaras, kemudian disampel semula supaya nada dan formant berubah bersama tanpa vokoder (tidak robotik).
python 1_suara.py FOLDER_KERJA -> FOLDER/<id>.wav (48 kHz mono) + FOLDER/kata.json (masa setiap perkataan)"""
import asyncio, json, os, subprocess, sys, numpy as np, edge_tts, soundfile as sf
K = sys.argv[1]; os.makedirs(K, exist_ok=True); PX = os.environ.get("HTTPS_PROXY"); Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
# watak: suara, kadar %, nada Hz, nisbah sampel semula (>1 = lebih muda)
W = dict(pencerita=(Y, -10, 4, 1), baca=(Y, -20, 4, 1), ayah=(O, -12, -2, 1), ibu=(Y, -6, -4, .925), nabila=(Y, -25, 14, 1.17))
B = [("n1", "pencerita", "Selamat pagi, murid-murid!"), ("n2", "pencerita", "Bahasa Melayu Tahun Tiga. Unit satu, Keluarga Cergas."), ("n3", "pencerita", "Bantu-membantu di dapur."),
("p1", "pencerita", "Nabila ke dapur."), ("p2", "pencerita", "Nabila melihat ibunya membersihkan ikan, daging dan sayuran yang baru dibeli."), ("p3", "pencerita", "Encik Abdul Aziz pula membawa barang-barang kering."), ("p4", "pencerita", "Nasri membantu ayahnya."),
("a1", "nabila", "Wah, segarnya sayuran dan ikan-ikan ini!"), ("a2", "nabila", "Ibu sungguh pandai memilihnya."), ("p5", "pencerita", "Puan Zainab tersenyum."),
("i1", "ibu", "Nabila, kita mestilah makan makanan yang segar."), ("i2", "ibu", "Makanan yang segar mengandungi vitamin."), ("a3", "nabila", "Mengapakah kita memerlukan vitamin?"),
("y1", "ayah", "Kita memerlukan vitamin kerana vitamin memberi kita tenaga."), ("y2", "ayah", "Vitamin juga menjadikan badan kita sihat."), ("y3", "ayah", "Minda kita pula akan cerdas."),
("p6", "pencerita", "Setelah ibunya siap membersihkan ikan, daging dan sayuran, Nabila membantu ibunya menyimpan bahan itu ke dalam peti sejuk."), ("p7", "pencerita", "Nasri pula menyusun bahan-bahan kering ke dalam almari."),
("j1", "pencerita", "Jom membaca!"), ("j2", "pencerita", "Dengar dahulu, kemudian baca bersama-sama."), ("jA", "pencerita", "Ayat tunggal."),
("t1", "baca", "Nabila ke dapur."), ("t2", "baca", "Nasri membantu ayahnya."), ("t3", "baca", "Puan Zainab tersenyum."), ("jB", "pencerita", "Ayat majmuk."),
("m1", "baca", "Nabila melihat ibunya membersihkan ikan, daging dan sayuran yang baru dibeli."), ("m2", "baca", "Kita memerlukan vitamin kerana vitamin memberi kita tenaga."), ("m3", "baca", "Setelah ibunya siap membersihkan ikan, daging dan sayuran, Nabila membantu ibunya menyimpan bahan itu ke dalam peti sejuk."),
("s0", "pencerita", "Sekarang, mari kita jawab soalan."),
("s1", "pencerita", "Siapakah yang membersihkan ikan?"), ("w1", "pencerita", "Puan Zainab membersihkan ikan."),
("s2", "pencerita", "Apakah yang dibawa oleh Encik Abdul Aziz?"), ("w2", "pencerita", "Encik Abdul Aziz membawa barang-barang kering."),
("s3", "pencerita", "Siapakah yang membantu ayah?"), ("w3", "pencerita", "Nasri membantu ayahnya."),
("s4", "pencerita", "Mengapakah kita memerlukan vitamin?"), ("w4", "pencerita", "Kita memerlukan vitamin kerana vitamin memberi kita tenaga, menjadikan badan kita sihat dan minda kita cerdas."),
("s5", "pencerita", "Apakah yang dilakukan oleh Nabila selepas ibunya membersihkan sayuran?"), ("w5", "pencerita", "Nabila membantu ibunya menyimpan bahan itu ke dalam peti sejuk."),
("z1", "pencerita", "Keluarga bahagia, keluarga saling membantu!"), ("z2", "pencerita", "Tahniah! Anda telah berjaya mengikuti pembelajaran hari ini.")]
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
    h = dict(await asyncio.gather(*[satu(*b) for b in B])); out = {}
    for i, w, t in B:
        k = W[w][3]; fl = f"asetrate={round(24000*k)},aresample=48000:resampler=soxr:precision=28" if k != 1 else "aresample=48000"
        x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", f"{K}/{i}.mp3", "-af", fl.replace(":resampler=soxr:precision=28", ""), "-f", "f64le", "-ac", "1", "-"], capture_output=True, check=True).stdout, np.float64).copy()
        q = np.abs(x) > .012*np.abs(x).max(); a, b = np.argmax(q), len(q)-np.argmax(q[::-1]); a = max(0, a-1200); b = min(len(x), b+3600); x = x[a:b]; x *= .1/np.sqrt((x**2).mean()); x *= min(1, .95/np.abs(x).max())
        f = min(len(x), 960); x[:240] *= np.linspace(0, 1, 240); x[-f:] *= np.linspace(1, 0, f); sf.write(f"{K}/{i}.wav", x.astype(np.float32), 48000); out[i] = dict(w=w, teks=t, tempoh=len(x)/48000, kata=[[c, s/k-a/48000, d/k] for c, s, d in h[i]]); print(i, w, round(len(x)/48000, 2), len(h[i]), t)
    json.dump(out, open(f"{K}/kata.json", "w"), ensure_ascii=False, indent=0)
asyncio.run(main())
