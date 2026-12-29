# Satukan klip suara -> frames/suara_ep19.wav, kata.json (masa setiap perkataan dalam video) dan mulut.json (bukaan mulut setiap bingkai). Guna: python suara.py folder-klip
import json,sys,wave,subprocess,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
R=48000;V0=3.4;D=sys.argv[1];K=json.load(open(D+'/kata.json'));t=V0+.25;L=[];W=[]
for i,k in enumerate(K):
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'{D}/{i:02d}.mp3','-ac','1','-ar',str(R),'-f','s16le','-'],capture_output=True,check=True).stdout,'<i2')/32768.
    # ketatkan jeda panjang antara ayat: had ikut nada (lawak pantas, sentuh perlahan)
    H=k.get('had',.42);kt=k['kata'];P=[];o=0.;s0=0
    for u in range(len(kt)-1):
        p,q=kt[u][1],kt[u+1][0]
        if q-p<H*.8:continue
        # cari senyap sebenar di sekitar sempadan perkataan
        A=int((p-.12+o)*R);n=int(.01*R);E=np.array([np.sqrt((x[m:m+n]**2).mean()) for m in range(max(A,s0),int((q+.12+o)*R),n)]);dm=E<.006;r=[];m=0
        while m<len(dm):
            if dm[m]:
                e=m
                while e<len(dm) and dm[e]:e+=1
                r.append((e-m,m,e));m=e
            else:m+=1
        if not r:continue
        _,m,e=max(r);a0=max(A,s0)+m*n;b0=max(A,s0)+e*n;lb=(b0-a0)/R-H+.10
        if lb>.03:
            c0=a0+int(((b0-a0)/R-lb)*.6*R);c1=c0+int(lb*R);f=int(.01*R);x=x.copy();z=x[s0:c0].copy();z[-f:]*=np.linspace(1,0,f);P.append(z);s0=c1;x[s0:s0+f]*=np.linspace(0,1,f);o+=(c1-c0)/R
            for w in kt[u+1:]:w[0]-=(c1-c0)/R;w[1]-=(c1-c0)/R
    P.append(x[s0:]);x=np.concatenate(P)
    a=max(0,k['kata'][0][0]-.06);b=k['kata'][-1][1]+.16;y=x[int(a*R):int(b*R)].copy();f=int(.02*R);y[:f]*=np.linspace(0,1,f);f=int(.09*R);y[-f:]*=np.linspace(1,0,f)
    y*=.09/np.sqrt((y[np.abs(y)>.01]**2).mean());L.append((t,y));W.append(dict(teks=k['teks'],kata=[[round(t+p-a,2),round(t+q-a,2),w]for p,q,w in k['kata']]));t+=len(y)/R+k['jeda']-.10
AKHIR=W[-1]['kata'][-1][1];TAMAT=float(np.ceil(AKHIR+7.0));y=np.zeros(int(TAMAT*R))
for a,x in L:i=int(a*R);y[i:i+len(x)]+=x
kering=y.copy()
# hangatkan: tambah bawah, lembutkan desis, gema surau yang nipis
y=y+.45*sosfilt(butter(1,190,'lp',fs=R,output='sos'),y)-.18*sosfilt(butter(1,7000,'hp',fs=R,output='sos'),y)
rg=np.random.default_rng(5);n=int(1.1*R);q=np.arange(n)/R;ir=rg.standard_normal(n)*np.exp(-q*6.2)*(q>.022);ir=sosfilt(butter(2,[220,3600],'bp',fs=R,output='sos'),ir);ir/=np.sqrt((ir**2).sum())
y=y+.15*fftconvolve(y,ir)[:len(y)]
y=np.clip(y/np.abs(y).max()*.8,-1,1);w=wave.open('frames/suara_ep19.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((y*32767).astype('<i2').tobytes())
N=int(TAMAT*30);e=np.array([np.sqrt((kering[int(max(0,i/30-.02)*R):int((i/30+.035)*R)]**2).mean())for i in range(N)]);m=np.clip((e-.008)/.13,0,1)**.7;m=np.convolve(m,[.2,.6,.2],'same')
json.dump([round(float(v),3)for v in m],open('mulut.json','w'));json.dump(W,open('kata.json','w'),ensure_ascii=False,indent=0);print('akhir',AKHIR,'TAMAT',TAMAT,'bingkai',N,'mulut',m.max().round(2))
