"""python suara.py <kerja>: narator Osman (edge-tts), nada diatur setiap ayat. Keluar: narator.wav, masa.json"""
import asyncio,json,os,subprocess,sys,numpy as np,edge_tts,soundfile as sf
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)));from naskhah import B
K=sys.argv[1];SR=48000;PX=os.environ.get("HTTPS_PROXY");G=asyncio.Semaphore(5);MULA=2.6
J=[(f"{b}_{i}",l) for b,L in B for i,l in enumerate(L)]
async def satu(i,l):
    o=l[2];t=o.get("sebut",l[1]);tanda=[t,o["r"],o["p"]];f=f"{K}/{i}.json"
    if os.path.exists(f) and json.load(open(f))[0]==tanda:return
    for c in range(8):
        try:
            async with G:
                a,kt=b"",[]
                async with asyncio.timeout(25):
                    async for q in edge_tts.Communicate(t,"ms-MY-OsmanNeural",rate=f"{o['r']:+d}%",pitch=f"{o['p']:+d}Hz",proxy=PX,boundary="WordBoundary").stream():
                        if q["type"]=="audio":a+=q["data"]
                        elif q["type"]=="WordBoundary":kt.append([q["text"],q["offset"]/1e7])
            assert a and kt;open(f"{K}/{i}.mp3","wb").write(a);json.dump([tanda,kt],open(f,"w"));return
        except Exception as e:err=e;await asyncio.sleep(1.5*(c+1))
    raise err
async def m():await asyncio.gather(*[satu(*j) for j in J])
asyncio.run(m())
# hangatkan suara: kurang dengung, tambah kejelasan, mampatan lembut, sedikit ruang bilik
AF="highpass=f=70,equalizer=f=180:t=q:w=1:g=2,equalizer=f=420:t=q:w=1.2:g=-2,equalizer=f=3200:t=q:w=1:g=1.8,equalizer=f=9500:t=q:w=.8:g=2.5,deesser=i=0.3,acompressor=threshold=-20dB:ratio=2.4:attack=12:release=180:makeup=1.5,aecho=0.9:0.5:19|31:0.06|0.04,aresample=48000"
t=MULA;out=[];trek=[]
for b,L in B:
    for n,l in enumerate(L):
        x=np.frombuffer(subprocess.run(["ffmpeg","-nostdin","-v","error","-i",f"{K}/{b}_{n}.mp3","-af",AF,"-f","f32le","-ac","1","-"],capture_output=True,check=True).stdout,np.float32).astype(float)
        q=np.abs(x)>.012*np.abs(x).max();a=max(0,np.argmax(q)-1200);z=min(len(x),len(q)-np.argmax(q[::-1])+4000);x=x[a:z].copy();x*=.1/np.sqrt((x**2).mean());x*=min(1,.95/np.abs(x).max());x[:300]*=np.linspace(0,1,300);x[-2400:]*=np.linspace(1,0,2400)
        d=len(x)/SR;sb=l[2].get("sebut",l[1]);ps=0;W=[]
        for w,o in json.load(open(f"{K}/{b}_{n}.json"))[1]:
            i=sb.find(w,ps)
            if i>=0:ps=i+len(w);W.append((i,o))
        # masa sebenar setiap bilik disebut
        KT=dict(dapur="Dapur",kedai="Kedai",ts25="ti es",k1k="Satu Kei",k1b="Satu Bi",k5k="Lima",guru="Bilik Guru",jqaf="Bilik Jei",k6k="Enam",sains="Makmal",sguru="Bilik Selesa",k2k="Dua Kei",k2d="Dua Di",k4k="Empat",k3k="Tiga",iqaf="Bilik Ikaf",smurid="Bilik Selesa")
        sm={k:round(t+next(o for i,o in reversed(W) if i<=sb.index(KT[k]))-a/SR,3) for k in l[0].split("+") if k in KT}
        out.append(dict(b=b,f=l[0],teks=l[1],a=round(t,3),z=round(t+d,3),sm=sm));trek.append((t,x));t+=d+l[2]["j"]
D=np.ceil(t*30)/30;y=np.zeros(int(D*SR)+SR)
for s,x in trek:i=int(s*SR);y[i:i+len(x)]+=x
sf.write(f"{K}/narator.wav",y[:int(D*SR)].astype(np.float32),SR);json.dump(dict(tempoh=float(D),L=out),open(f"{K}/masa.json","w"),ensure_ascii=False,indent=0);print("tempoh",D);[print(f"{o['a']:6.1f} {o['z']-o['a']:5.1f} {o['f']}") for o in out]
