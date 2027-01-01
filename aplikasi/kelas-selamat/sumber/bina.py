"""python bina.py <kerja_suara> <folder_fon>: gabung sumber -> ../index.html (satu fail, boleh main tanpa internet)"""
import base64, json, os, sys
os.chdir(os.path.dirname(os.path.abspath(__file__))); A, F = sys.argv[1:3]; b = lambda p: base64.b64encode(open(p, "rb").read()).decode(); K = json.load(open("kandungan.json"))
T = {i: t.replace(", {nama}", "").replace(" {nama}", "") for i, (w, t) in K["dialog"].items()} | {f"teka{i}": g["teka"] for i, g in enumerate(K["guru"])} | {f"buat{i}": g["buat"] for i, g in enumerate(K["lawan"])} | {f"patuh{i}": g["betul"] for i, g in enumerate(K["lawan"])} | {f"ikrar{i}": x[0] for i, x in enumerate(K["ikrar"])} | {f"akt{i}": x[1] for i, x in enumerate(K["aktiviti"])} | {f"nilai{i}": x for i, x in enumerate(K["nilai"])}
fon = "".join(f"@font-face{{font-family:{n};font-weight:{w};font-display:swap;src:url(data:font/woff2;base64,{b(os.path.join(F, f))}) format('woff2')}}\n" for n, w, f in (("Fredoka", "300 700", "fredoka.woff2"), ("Andika", "400", "andika400.woff2"), ("Andika", "700", "andika700.woff2")))
s = open("templat.html").read(); j = lambda o: json.dumps(o, ensure_ascii=False).replace("</", "<\\/")
for k, v in {"/*FON*/": fon, "/*GAYA*/": open("gaya.css").read(), "/*LUKIS*/": open("lukis.js").read(), "/*ASAS*/": open("asas.js").read(), "/*DUNIA*/": open("dunia.js").read(), "/*MISI*/": open("misi.js").read(), "/*MULA*/": open("mula.js").read(), "/*KANDUNGAN*/": f"const KD={j(K)};\nconst SUARA_TEKS={j(T)};\nconst SUARA={{\n" + ",\n".join(f'"{i}":"data:audio/mpeg;base64,{b(f"{A}/{i}.mp3")}"' for i in T) + "};"}.items():
    assert s.count(k) == 1, k; s = s.replace(k, v)
open("../index.html", "w").write(s); print(len(s)//1024, "KB", len(T), "klip")
