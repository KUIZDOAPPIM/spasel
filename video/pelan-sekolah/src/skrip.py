"""python skrip.py: jana skrip ElevenLabs (bersih + SRT ejaan sebutan) dan sari kata biasa daripada naskhah.py + masa.json."""
import json,os,re
from naskhah import B
K=os.path.join(os.path.dirname(os.path.abspath(__file__)),"..");L=json.load(open("masa.json"))["L"];N=[l for _,b in B for l in b];assert len(N)==len(L)
def w(t):ms=round(t*1000);return f"{ms//3600000:02}:{ms//60000%60:02}:{ms//1000%60:02},{ms%1000:03}"
S=[n[2].get("sebut",n[1]) for n in N];i=0;per=[]
for _,b in B:per.append(" ".join(S[i:i+len(b)]));i+=len(b)
open(f"{K}/skrip_elevenlabs.txt","w").write("\n\n".join(per)+"\n")
open(f"{K}/elevenlabs.srt","w").write("\n".join(f"{i+1}\n{w(l['a'])} --> {w(l['z'])}\n{s}\n" for i,(l,s) in enumerate(zip(L,S))))
def pecah(s,had=78):
    if len(s)<=had:return [s]
    p=[m.end() for m in re.finditer(r"[,.]\s",s)] or [m.end() for m in re.finditer(r"\s",s)];c=min(p,key=lambda q:abs(q-len(s)/2));return pecah(s[:c].strip())+pecah(s[c:].strip())
def dua(s):
    if len(s)<=44:return s
    c=min([m.start() for m in re.finditer(" ",s)],key=lambda q:abs(q-len(s)/2));return s[:c]+"\n"+s[c+1:]
R=[]
for l in L:
    P=pecah(l["teks"]);n=sum(map(len,P));t=l["a"]
    for p in P:z=t+(l["z"]-l["a"])*len(p)/n;R.append((t,z,dua(p)));t=z
open(f"{K}/pelan-sekolah-3d.srt","w").write("\n".join(f"{i+1}\n{w(a)} --> {w(z)}\n{s}\n" for i,(a,z,s) in enumerate(R)));print(len(L),len(R),sum(map(len,per)),"aksara")
