// Watak dan pakaian (mengikut gambar buku teks BM Tahun 3, muka surat 5): Nabila ungu, Nasri hijau, ayah merah, ibu biru bercorak zigzag
import {T,mat,box,grp} from './asas.js';import {orang} from './orang.js';
const L=h=>{const c=new T.Color(h);return`vec3(${c.r.toFixed(3)},${c.g.toFixed(3)},${c.b.toFixed(3)})`};
const bahuT=(c,h)=>`{float k=smoothstep(SR-${h}-.01,SR-${h}+.01,vB.y)*(1.-smoothstep(BH-.01,BH+.01,abs(vB.x)));c=mix(c,${c},k);}`;
const kemeja=b=>`{float f=step(.25,vNb.z);c=mix(c,c*.6,f*gr(abs(vB.x)-.034,.004)*step(SR-.42,vB.y));float b=fract((vB.y-SR+.05)/.13)-.5;c=mix(c,vec3(.96),f*step(SR-.40,vB.y)*step(vB.y,SR-.05)*(1.-smoothstep(.013,.017,length(vec2(vB.x,b*.13)))));${b}}`;
const zigzag=(a,b)=>`{float x=atan(vB.x,vB.z)*.9+vB.x*.4;float z=abs(fract(x*3.2)-.5)*.17;float q=fract((vB.y+z)*5.2);c=mix(${a},${b},smoothstep(.46,.50,q)*(1.-smoothstep(.96,1.,q)));}`;
const bintikT=c=>`{vec2 pp=vec2(atan(vB.x,vB.z)*1.1,vB.y)*4.2;pp.x+=step(.5,fract(pp.y*.5))*.5;vec2 f=fract(pp)-.5;float a=atan(f.y,f.x),d=length(f);c=mix(c,${c},(1.-smoothstep(.15,.18,d/(1.+.30*cos(a*5.))))*.8);}`;
export const PAKAI={
 nabila:['nabila',{baju:0x8a5fd0,pBaju:bahuT(L(0xb79be6),'.27')+`c=mix(c,vec3(.75,.62,.95),gr(vB.y-(HP-.21),.012));`,seluar:0xa53cc0,jalurS:0,tudung:0xb79be6,pTudung:bintikT(L(0xe9ddfb)),kasut:0xf27fa8,ayam:1}],
 nasri:['nasri',{baju:0x7fd08a,pBaju:`c=mix(c,vec3(.93,1.,.93),smoothstep(SR+.022,SR+.032,vB.y));{float e=length(vec2(vB.x,vB.y-(SR-.40)));float a=atan(vB.x,vB.y-(SR-.40));c=mix(c,vec3(1.,.80,.15),step(.25,vNb.z)*(1.-smoothstep(.115,.122,e/(.72+.28*cos(a*5.)))));}`,seluar:0x5b4a40,jalurS:0,kulit:0xefb98c,kasut:0x2458c8,ayam:1}],
 ayah:['ayah',{baju:0xe2504c,pBaju:kemeja(''),seluar:0x3f3c42,jalurS:0,kulit:0xefb98c,kasut:0x3a2a22,kasut2:0x3a2a22,ayam:1,jam:'L'}],
 ibu:['ibu',{baju:0xffffff,pBaju:zigzag(L(0xf4fbff),L(0x86c5ee))+bahuT(L(0x7fbfe6),'.44'),seluar:0x4f9fd6,jalurS:0,tudung:0x7fbfe6,kasut:0x3b6fb0,ayam:1}],
 lelaki:['ayah',{baju:0xd5d9de,seluar:0x9aa1aa,jalurS:0,kulit:0xefb98c,kasut:0x6f757d,kasut2:0x6f757d}],
 ahmad:['ayah',{baju:0xffc21f,pBaju:`{vec2 q=abs(vec2(vB.x-.16,vB.y-(SR-.27)))-vec2(.105,.045);float e=max(q.x,q.y);float f=step(.25,vNb.z);c=mix(c,vec3(1.),f*step(e,0.));c=mix(c,${L(0x2374e1)},f*step(max(abs(vB.x-.16)-.075,abs(vB.y-(SR-.27))-.012),0.));}`,seluar:0x2b4f8f,jalurS:0,kulit:0xefb98c,kasut:0x3a2a22,kasut2:0x3a2a22,jam:'L'}],
 cikgu:['cikgu',{baju:0x2f86e6,pBaju:kemeja(`float y=SR-vB.y;float t=clamp(y/.62,0.,1.);c=mix(c,${L(0xff8a1f)},f*gr(abs(vB.x)-mix(.19,.02,t),.020)*step(0.,y)*step(y,.62));vec2 q=abs(vec2(vB.x,y-.76))-vec2(.135,.15);float e=max(q.x,q.y);c=mix(c,vec3(1.),f*step(e,0.));c=mix(c,${L(0xff8a1f)},f*step(e,0.)*step(y,.69));c=mix(c,${L(0x26406e)},f*step(max(abs(vB.x)-.085,abs(y-.80)-.012),0.));c=mix(c,${L(0x26406e)},f*step(max(abs(vB.x)-.06,abs(y-.85)-.008),0.));`),seluar:0x24304a,jalurS:0,kulit:0xefb98c,kasut:0x3a2a22,kasut2:0x3a2a22,jam:'L'}]};
// n boleh berakhiran '_kasut' untuk babak luar rumah
export const watak=async n=>{const[m,kst]=n.split('_'),[f,w]=PAKAI[m],k=await orang(f,kst?{...w,ayam:0}:w);k.nama=n;return k};
