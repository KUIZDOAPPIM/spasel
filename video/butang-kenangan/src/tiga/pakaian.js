// Watak dan pakaian tetap sepanjang video (tudung Nabila biru, ibu merah jambu, penjual hijau pudina seperti gambar buku teks)
import {T} from './asas.js';import {orang} from './orang.js';import {mat,box,tube,grp,M} from './asas.js';
const bahuT=(c,h)=>`{float k=smoothstep(SR-${h}-.01,SR-${h}+.01,vB.y)*(1.-smoothstep(BH-.01,BH+.01,abs(vB.x)));c=mix(c,${c},k);}`,L=h=>{const c=new T.Color(h);return`vec3(${c.r.toFixed(3)},${c.g.toFixed(3)},${c.b.toFixed(3)})`};
// bunga kecil bertabur
const bunga=(S,c1,c2)=>`{vec2 pp=vec2(atan(vB.x,vB.z)*.62+vB.x*.25,vB.y)*${S};pp.x+=step(.5,fract(pp.y*.5))*.5;vec2 f=fract(pp)-.5;float a=atan(f.y,f.x),d=length(f);c=mix(c,${c1},1.-smoothstep(.17,.20,d/(1.+.28*cos(a*5.))));c=mix(c,${c2},1.-smoothstep(.055,.075,d));}`;
const titik=(S,c1)=>`{vec2 pp=vec2(atan(vB.x,vB.z)*.62+vB.x*.25,vB.y)*${S};pp.x+=step(.5,fract(pp.y*.5))*.5;c=mix(c,${c1},1.-smoothstep(.10,.14,length(fract(pp)-.5)));}`;
const IBU=bunga('5.2',L(0xe0607e),L(0xfff3d0)),NAB=titik('6.5','vec3(.95,.97,1.)'),PJ=bunga('3.4',L(0x3fae93),L(0xfff6d8));
const kemeja=(b)=>`{float f=step(.25,vNb.z);c=mix(c,c*.6,f*gr(abs(vB.x)-.034,.004));float b=fract((vB.y-SR+.05)/.20)-.5;c=mix(c,vec3(.96),f*step(vB.y,SR-.05)*(1.-smoothstep(.015,.019,length(vec2(vB.x,b*.20)))));${b}}`;
export const PAKAI={
 cikgu:['cikgu',{baju:0x2f86e6,pBaju:kemeja(`float y=SR-vB.y;float t=clamp(y/.62,0.,1.);c=mix(c,${L(0xff8a1f)},f*gr(abs(vB.x)-mix(.19,.02,t),.020)*step(0.,y)*step(y,.62));vec2 q=abs(vec2(vB.x,y-.76))-vec2(.135,.15);float e=max(q.x,q.y);c=mix(c,vec3(1.),f*step(e,0.));c=mix(c,${L(0xff8a1f)},f*step(e,0.)*step(y,.69));c=mix(c,${L(0x26406e)},f*step(max(abs(vB.x)-.085,abs(y-.80)-.012),0.));c=mix(c,${L(0x26406e)},f*step(max(abs(vB.x)-.06,abs(y-.85)-.008),0.));`),seluar:0x24304a,jalurS:0,kulit:0xefb98c,kasut:0x3a2a22,kasut2:0x3a2a22,jam:'L'}],
 ibu:['ibu',{baju:0xf9cdd6,pBaju:IBU+bahuT(L(0xf08596),'.44'),seluar:0xf9cdd6,pSeluar:IBU,tudung:0xf08596,kasut:0x8a5a3a,kasut2:0x8a5a3a}],
 penjual:['penjual',{baju:0x8fdcc6,pBaju:PJ+bahuT(L(0x6fcdb4),'.44'),seluar:0x8fdcc6,pSeluar:PJ,tudung:0x6fcdb4,kulit:0xefb98c,kasut:0x2f7f6c,kasut2:0x2f7f6c}],
 nabila:['nabila',{baju:0x8db9f4,pBaju:NAB+bahuT(L(0x6da0ee),'.27'),seluar:0x8db9f4,pSeluar:NAB,tudung:0x6da0ee,kasut:0xf27fa8,kasut2:0xffffff}],
 ayah:['ayah',{baju:0xf0885a,pBaju:kemeja(''),seluar:0x3b4a63,jalurS:0,kulit:0xefb98c}],
 nasri:['nasri',{baju:0x8ccf3f,pBaju:kemeja(''),seluar:0x3b4a63,jalurS:0,kulit:0xefb98c}]};
export const watak=async n=>{const k=await orang(...PAKAI[n]);k.nama=n;
 if(n==='ibu'){const c=mat(0x9a5a30,{roughness:.5}),bh=k.R.o.bh,b=grp(box(.16,.46,.56,c,0,0,0,.07),box(.18,.22,.58,mat(0x7d4524,{roughness:.5}),.01,.13,0,.06),box(.03,.08,.10,mat(0xe9b949,{metalness:.7,roughness:.3}),.105,.05,0,.01));b.position.set(bh+.20,-.50,.02);k.B.dada.add(b,tube([[bh+.20,-.27,-.2],[bh+.10,.10,-.17],[bh-.02,k.R.s-k.R.S.dada[1]+.02,-.02],[bh+.10,.10,.17],[bh+.20,-.27,.2]],.025,c))}
 return k};
