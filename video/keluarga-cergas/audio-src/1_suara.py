"""Jana suara dialog (edge-tts ms-MY). Suara ibu, Nabila, adik dan anak lelaki dibentuk semula (nada + formant, vokoder WORLD) supaya setiap watak berbeza.
python 1_suara.py FOLDER_KERJA -> FOLDER/<id>.wav (48 kHz mono) + FOLDER/kata.json (masa setiap perkataan)"""
import asyncio, json, os, subprocess, sys, numpy as np, edge_tts, pyworld as pw, soundfile as sf
from scipy.signal import resample_poly
K = sys.argv[1]; os.makedirs(K, exist_ok=True); PX = os.environ.get("HTTPS_PROXY"); Y, O = "ms-MY-YasminNeural", "ms-MY-OsmanNeural"
# id, watak, suara, kadar %, nada Hz, (nisbah f0, nisbah formant, rentang intonasi), teks
W = dict(pencerita=(Y, -10, 6, None), ayah=(O, -12, -2, None), ibu=(Y, -10, 0, (.90, .955, 1.1)), nabila=(Y, -11, 12, (1.22, 1.17, 1.15)), anak=(O, -9, 10, (2.05, 1.24, 1.05)))
B = [("n1", "pencerita", "Nabila sekeluarga beriadah di Taman Botanikal, Ayer Keroh, Melaka."),
("a1", "nabila", "Ibu, tempat ini sungguh cantik."), ("a2", "nabila", "Saya suka bersenam di sini."), ("a3", "nabila", "Ramai juga yang datang bersenam."),
("i1", "ibu", "Oh, begitu!"),
("y1", "ayah", "Betul, Nabila. Kita sangat bertuah."), ("y2", "ayah", "Pagi ini cuaca cerah."), ("y3", "ayah", "Matahari bersinar terang."), ("y4", "ayah", "Amalan bersenam pada waktu pagi, dapat menyihatkan dan mencergaskan badan kita."),
("l1", "anak", "Mengapakah kita digalakkan bersenam pada waktu pagi, ayah?"),
("y5", "ayah", "Cahaya matahari pada waktu pagi mengandungi vitamin D."), ("y6", "ayah", "Vitamin D menguatkan tulang kita, dan melawan pelbagai jenis penyakit."),
("n2", "pencerita", "Amalan bersenam pada waktu pagi dapat menyihatkan dan mencergaskan badan kita."), ("n3", "pencerita", "Aktiviti. Mendengar dan menyebut ayat tunggal."), ("n4", "pencerita", "Pagi ini cuaca cerah."), ("n5", "pencerita", "Matahari bersinar terang."), ("n6", "pencerita", "Keluarga cergas, badan sihat!")]
async def satu(i, w, t):
    v, r, p, _ = W[w]; ck = f"{K}/{i}.kata"; tanda = [v, r, p, t]
    if os.path.exists(ck) and (q := json.load(open(ck)))[0] == tanda: return i, q[1]           # klip siap tidak dijana semula
    for c in range(7):
        try:
            a, kt = b"", []
            async with asyncio.timeout(20):
              async for m in edge_tts.Communicate(t, v, rate=f"{r:+d}%", pitch=f"{p:+d}Hz", proxy=PX, boundary="WordBoundary").stream():
                if m["type"] == "audio": a += m["data"]
                elif m["type"] == "WordBoundary": kt.append([m["text"], m["offset"]/1e7, m["duration"]/1e7])
            assert a and kt; open(f"{K}/{i}.mp3", "wb").write(a); json.dump([tanda, kt], open(ck, "w")); return i, kt
        except Exception as e: await asyncio.sleep(1.5*(c+1)); err = e
    raise err
def bentuk(x, fs, k):                                                                     # k = (f0, formant, intonasi)
    f0, t = pw.harvest(x, fs, f0_floor=60, f0_ceil=520); f0 = pw.stonemask(x, f0, t, fs); sp = pw.cheaptrick(x, f0, t, fs); ap = pw.d4c(x, f0, t, fs)
    v = f0 > 0; md = np.exp(np.log(f0[v]).mean()); g = np.where(v, md*k[0]*(np.maximum(f0, 1)/md)**k[2], 0); n = sp.shape[1]; q = np.arange(n)/k[1]
    sp2 = np.exp(np.array([np.interp(q, np.arange(n), r) for r in np.log(sp)])); ap2 = np.array([np.interp(q, np.arange(n), r) for r in ap]); return pw.synthesize(g, sp2.copy(order="C"), ap2.copy(order="C"), fs)
async def main():
    ada = {i: i for i in ()}; h = dict(await asyncio.gather(*[satu(*b) for b in B])); out = {}
    for i, w, t in B:
        r = subprocess.run(["ffmpeg", "-v", "error", "-i", f"{K}/{i}.mp3", "-f", "f64le", "-ac", "1", "-ar", "24000", "-"], capture_output=True).stdout; x = np.frombuffer(r, np.float64).copy(); k = W[w][3]
        if k: x = bentuk(x, 24000, k)
        x = resample_poly(x, 2, 1); q = np.abs(x) > .012*np.abs(x).max(); a, b = np.argmax(q), len(q)-np.argmax(q[::-1]); a = max(0, a-1200); b = min(len(x), b+3600); x = x[a:b]*(.5/np.sqrt((x[a:b]**2).mean()))*.2; x *= min(1, .95/np.abs(x).max())
        f = min(len(x), 960); x[:240] *= np.linspace(0, 1, 240); x[-f:] *= np.linspace(1, 0, f); sf.write(f"{K}/{i}.wav", x.astype(np.float32), 48000); out[i] = dict(w=w, teks=t, tempoh=len(x)/48000, kata=[[c, s-a/48000, d] for c, s, d in h[i]]); print(i, w, round(len(x)/48000, 2), t)
    json.dump(out, open(f"{K}/kata.json", "w"), ensure_ascii=False, indent=0)
asyncio.run(main())
