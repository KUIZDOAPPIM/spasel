"""SKRIP.md dan bab YouTube daripada jadual masa. python 9_dokumen.py KERJA FOLDER"""
import json, sys, re
J = json.load(open(f"{sys.argv[1]}/jadual.json")); B = {b["id"]: b for b in J["baris"]}; O = sys.argv[2]; f = lambda t: f"{int(t)//60}:{int(t)%60:02d}"
BAB = [("a1", "Pembukaan"), ("b1", "Persiapan raya"), ("c1", "Malam raya"), ("d1", "Pagi raya"), ("e1", "Duit raya"), ("f1", "Makna raya yang sebenar")]
s = "# Skrip suara\n\nNada: lelaki dewasa, hangat, perlahan dan bernostalgia. Bahagian akhir lebih lembut dan beremosi.\n"
for i, b in enumerate(J["baris"]):
    for k, n in BAB:
        if b["id"] == k: s += f"\n## {n}\n\n| Masa | Suara |\n|---|---|\n"
    s += f"| {f(b['mula'])}–{f(b['tamat'])} | {b['teks']} |\n"
open(f"{O}/SKRIP.md", "w").write(s); y = open(f"{O}/YOUTUBE.md").read(); bab = "\n".join(f"{'0:00' if k == 'a1' else f(B[k]['mula']-.5)} {n}" for k, n in BAB); y = y.replace("@@BAB@@", bab) if "@@BAB@@" in y else re.sub(r"(### Bab\n\n).*?(\n\n###)", lambda m: m[1]+bab+m[2], y, flags=re.S); open(f"{O}/YOUTUBE.md", "w").write(y); print(bab)
