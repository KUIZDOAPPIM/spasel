"""python skrip.py: skrip ElevenLabs (ikut watak), SRT ikut ayat daripada masa.json."""
import json,os
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..");J=json.load(open("masa.json"));N=dict(adam="Ali",kavi="Kumar",mei="Mei Mei",aina="Aina",danial="Danial",hana="Hana",liwei="Awang",cikgu="Cikgu",semua="Semua")
def w(t):ms=round(t*1000);return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"
def dua(s):
    if len(s)<=46:return s
    c=min((i for i,q in enumerate(s) if q==" "),key=lambda q:abs(q-len(s)/2));return s[:c]+"\n"+s[c+1:]
o=[];s=[];i=0
for b in J["babak"]:
    o.append(f"[{b['nama']}]")
    for l in b["L"]:i+=1;o.append(f"{N[l['w']]}: {l['teks']}");s.append(f"{i}\n{w(l['a'])} --> {w(l['z'])}\n{dua(N[l['w']]+': '+l['teks'])}\n")
    o.append("")
open(f"{K}/skrip_elevenlabs.txt","w").write("\n".join(o));open(f"{K}/kita-serupa-3d.srt","w").write("\n".join(s))
