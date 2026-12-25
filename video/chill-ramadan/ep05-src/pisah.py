# Pisahkan suara daripada muzik dengan model rasmi Spleeter 2stems (Deezer, lesen MIT) tanpa pakej spleeter lama.
# python pisah.py <folder model: model.index + model.data> <masuk.wav stereo 44.1k> <suara.wav> [muzik.wav]
import sys,wave,numpy as np,os
os.environ['TF_CPP_MIN_LOG_LEVEL']='3'
import tensorflow as tf
from scipy.signal import stft,istft
def muat(d):
    r=tf.train.load_checkpoint(d+'/model');return {k:r.get_tensor(k) for k in r.get_variable_to_shape_map() if 'Adam' not in k}
def unet(x,V,j):
    g=lambda s,i,k:V[(s if i==0 else f'{s}_{i}')+'/'+k]
    cv=lambda x,i:tf.nn.conv2d(x,g('conv2d',i,'kernel'),2,'SAME')+g('conv2d',i,'bias')
    bn=lambda x,i:tf.nn.batch_normalization(x,*(g('batch_normalization',i,k) for k in('moving_mean','moving_variance','beta','gamma')),1e-3)
    def up(x,i,c):
        s=tf.shape(x);return tf.nn.relu(tf.nn.conv2d_transpose(x,g('conv2d_transpose',i,'kernel'),[s[0],s[1]*2,s[2]*2,c],2,'SAME')+g('conv2d_transpose',i,'bias'))
    a=j*7;b=j*12;u=j*6;C=[];h=x
    for i in range(6):
        c=cv(h,a+i);C.append(c);h=tf.nn.leaky_relu(bn(c,b+i),.2)
    h=C[5]
    for i,c in enumerate([256,128,64,32,16,1]):
        h=bn(up(h,u+i,c),b+6+i)
        if i<5:h=tf.concat([C[4-i],h],-1)
    return tf.sigmoid(tf.nn.conv2d(h,g('conv2d',a+6,'kernel'),1,'SAME',dilations=2)+g('conv2d',a+6,'bias'))*x
def pisah(x,V): # x [n,2] -1..1 pada 44.1k -> topeng suara
    N,H,T,F=4096,1024,512,1024;_,_,X=stft(x.T,44100,'hann',N,N-H,boundary='zeros',padded=True);k=N/2 # skala seperti tf.signal.stft
    M=np.abs(X[:,:F]).transpose(2,1,0)*k;n=len(M);P=np.pad(M,((0,-n%T),(0,0),(0,0))).reshape(-1,T,F,2).astype('f4')
    o=[np.concatenate([unet(P[i:i+1],V,j).numpy() for i in range(len(P))]).reshape(-1,F,2)[:n] for j in(0,1)]
    m=(o[0]**2+5e-11)/(o[0]**2+o[1]**2+1e-10);at=m[:,600:].mean(1,keepdims=True);m=np.concatenate([m,np.repeat(at,N//2+1-F,1)],1).transpose(2,1,0)
    return [istft(X*q,44100,'hann',N,N-H)[1].T[:len(x)] for q in(m,1-m)]
if __name__=='__main__':
    rd=lambda f:np.frombuffer((w:=wave.open(f)).readframes(-1),'<i2').reshape(-1,2)/32768
    def wr(f,y):
        w=wave.open(f,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(44100);w.writeframes((np.clip(y,-1,1)*32767).astype('<i2').tobytes());w.close()
    s,m=pisah(rd(sys.argv[2]),muat(sys.argv[1]));wr(sys.argv[3],s)
    if len(sys.argv)>4:wr(sys.argv[4],m)
