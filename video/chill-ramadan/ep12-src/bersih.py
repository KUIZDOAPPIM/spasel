# Turunkan muzik latar yang stabil di bawah suara (penapis Wiener; bunyi latar ditaksir daripada jeda percakapan).
import numpy as np
from scipy.signal import stft,istft
from scipy.ndimage import uniform_filter1d
def wien(x,akt,N=3072,lantai=-16,ov=1.6):
    """x mono float 48k; akt: fungsi masa->bool pertuturan aktif (per 10ms). Bunyi latar ditaksir daripada jeda."""
    f,t,X=stft(x,48000,nperseg=N,noverlap=N*3//4);P=abs(X)**2
    q=np.array([not akt[max(0,int(a*100-3)):int(a*100+4)].any() for a in t]);k=np.where(q)[0]
    # min berwajaran masa antara jeda (tetingkap ~4 s)
    W=np.exp(-abs(t[:,None]-t[k][None])/2.0);W/=W.sum(1,keepdims=True);Nn=(P[:,k]@W.T)
    G=np.zeros_like(P);pr=np.ones(P.shape[0]);fl=10**(lantai/20);Gp=np.ones(P.shape[0]);
    for i in range(P.shape[1]):
        po=P[:,i]/(ov*Nn[:,i]+1e-12);xi=.94*Gp**2*pr+.06*np.maximum(po-1,0);xi=np.maximum(xi,.02);g=xi/(1+xi);g=np.maximum(g,fl);G[:,i]=g;Gp=g;pr=po
    _,y=istft(X*G,48000,nperseg=N,noverlap=N*3//4);y=y[:len(x)];return np.pad(y,(0,len(x)-len(y)))
