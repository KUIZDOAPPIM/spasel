// Pelukis bingkai: window.lukis(t) melukis satu bingkai pada saat t garis masa aplikasi (tiada keadaan tersimpan antara bingkai).
import {dunia,tampal,antara,U,LE,TI,ss} from './dunia.js';import {APL,J} from './gerak.js';
const D=await dunia(),{default:buat}=await import(`/${APL}/sumber/adegan.js`),B=await buat(D),o=document.getElementById('o'),g=o.getContext('2d',{willReadFrequently:true}),bk=document.createElement('canvas');bk.width=LE;bk.height=TI;const bg=bk.getContext('2d');
// syot: [mula,tamat,set,kamera0,kamera1,aksi(t,u),{sh,larut,f,hi,si,tanah}]
B.forEach((b,i)=>{if(i&&Math.abs(b[0]-B[i-1][1])>.002)throw Error(`jurang syot ${i}: ${B[i-1][1]} ${b[0]}`)});
function syot(i,t){const[a,z,n,c0,c1,act,op={}]=B[i],s=D.set[n],t0=t;t+=op.geser||0;const u=Math.min(1,Math.max(0,(t0-a)/(z-a)));if(!s)throw Error('tiada set '+n);D.pentas(s);U.t.value=t;let c=c0&&antara(c0,c1||c0,u);s.gerak?.(t,op);const ak=act(t,u);if(Array.isArray(ak))c=ak;D.kamera(c,t);s.waktu(op.wk||'suria',D.cam,D.r,{f:.0001,sh:[0,0,0,9],...(s.cahaya||{}),...op});if(s.tanahWarna)s.hemi.groundColor.set(s.tanahWarna);D.r.render(s,D.cam);tampal(D,g)}
window.lukis=t=>{let i=B.findIndex(b=>t<b[1]-1e-6);if(i<0)i=B.length-1;const L=B[i][6]?.larut;let lar=0;if(i&&L&&t-B[i][0]<L){syot(i-1,Math.min(t,B[i-1][1]+L));bg.drawImage(o,0,0);lar=1-ss(0,L,t-B[i][0])}syot(i,t);if(lar>0){g.globalAlpha=lar;g.drawImage(bk,0,0);g.globalAlpha=1}return i};
// kedudukan kepala setiap watak (peratus skrin) untuk belon dialog
window.kepala=t=>{lukis(t);const r={};for(const n in D.W){const k=D.W[n];if(!k.g.visible)continue;const v=k.HD.getWorldPosition(new D.T.Vector3());const p=D.proj(v.x,v.y,v.z);r[n]=[+(p[0]/LE*100).toFixed(1),+(p[1]/TI*100).toFixed(1)]}return r};
window.D=D;window.siap=1;
