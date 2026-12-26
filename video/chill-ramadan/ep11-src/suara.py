# Satukan klip suara -> frames/suara_ep11.wav, kata.json (masa setiap perkataan dalam video) dan mulut.json (bukaan mulut setiap bingkai). Guna: python suara.py folder-klip
import json,sys,wave,subprocess,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
R=48000;V0=3.4;D=sys.argv[1];K=json.load(open(D+'/kata.json'));t=V0+.25;L=[];W=[]
for i,k in enumerate(K):
    x=np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f'{D}/{i:02d}.mp3','-ac','1','-ar',str(R),'-f','s16le','-'],capture_output=True,check=True).stdout,'<i2')/32768.
    a=max(0,k['kata'][0][0]-.06);b=k['kata'][-1][1]+.16;y=x[int(a*R):int(b*R)].copy();f=int(.02*R);y[:f]*=np.linspace(0,1,f);f=int(.09*R);y[-f:]*=np.linspace(1,0,f)
    y*=.09/np.sqrt((y[np.abs(y)>.01]**2).mean());L.append((t,y));W.append(dict(teks=k['teks'],kata=[[round(t+p-a,2),round(t+q-a,2),w]for p,q,w in k['kata']]));t+=len(y)/R+k['jeda']-.10
AKHIR=W[-1]['kata'][-1][1];TAMAT=float(np.ceil(AKHIR+8.0));y=np.zeros(int(TAMAT*R))
for a,x in L:i=int(a*R);y[i:i+len(x)]+=x
kering=y.copy()
# hangatkan: tambah bawah, lembutkan desis, gema surau yang nipis
y=y+.45*sosfilt(butter(1,190,'lp',fs=R,output='sos'),y)-.18*sosfilt(butter(1,7000,'hp',fs=R,output='sos'),y)
rg=np.random.default_rng(5);n=int(1.1*R);q=np.arange(n)/R;ir=rg.standard_normal(n)*np.exp(-q*6.2)*(q>.022);ir=sosfilt(butter(2,[220,3600],'bp',fs=R,output='sos'),ir);ir/=np.sqrt((ir**2).sum())
y=y+.15*fftconvolve(y,ir)[:len(y)]
y=np.clip(y/np.abs(y).max()*.8,-1,1);w=wave.open('frames/suara_ep11.wav','wb');w.setparams((1,2,R,0,'NONE',''));w.writeframes((y*32767).astype('<i2').tobytes())
N=int(TAMAT*30);e=np.array([np.sqrt((kering[int(max(0,i/30-.02)*R):int((i/30+.035)*R)]**2).mean())for i in range(N)]);m=np.clip((e-.008)/.13,0,1)**.7;m=np.convolve(m,[.2,.6,.2],'same')
json.dump([round(float(v),3)for v in m],open('mulut.json','w'));json.dump(W,open('kata.json','w'),ensure_ascii=False,indent=0);print('akhir',AKHIR,'TAMAT',TAMAT,'bingkai',N,'mulut',m.max().round(2))
