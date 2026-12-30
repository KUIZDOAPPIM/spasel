// Watak dan pakaian (mengikut gambar buku teks BM Tahun 3, muka surat 5): Nabila ungu, Nasri hijau, ayah merah, ibu biru bercorak zigzag
import {T,mat,box,grp} from './asas.js';import {orang} from './orang.js';import {M,sph,tube} from './asas.js';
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
 cikgu:['cikgu',{baju:0x2f86e6,pBaju:kemeja(`float y=SR-vB.y;float t=clamp(y/.62,0.,1.);c=mix(c,${L(0xff8a1f)},f*gr(abs(vB.x)-mix(.19,.02,t),.020)*step(0.,y)*step(y,.62));vec2 q=abs(vec2(vB.x,y-.76))-vec2(.135,.15);float e=max(q.x,q.y);c=mix(c,vec3(1.),f*step(e,0.));c=mix(c,${L(0xff8a1f)},f*step(e,0.)*step(y,.69));c=mix(c,${L(0x26406e)},f*step(max(abs(vB.x)-.085,abs(y-.80)-.012),0.));c=mix(c,${L(0x26406e)},f*step(max(abs(vB.x)-.06,abs(y-.85)-.008),0.));`),seluar:0x24304a,jalurS:0,kulit:0xefb98c,kasut:0x3a2a22,kasut2:0x3a2a22,jam:'L'}],
 // ---- Ceria Pagi (BM Tahun 2, muka surat 1-3). Akhiran R = pakaian di ruang tamu ----
 datuk:['datuk',{baju:0x7d66bd,pBaju:`{float f=step(.25,vNb.z);c=mix(c,c*.62,f*gr(abs(vB.x)-.045,.004)*step(SR-.30,vB.y));float b=fract((vB.y-SR+.02)/.10)-.5;c=mix(c,vec3(.95,.82,.35),f*step(SR-.28,vB.y)*step(vB.y,SR-.02)*(1.-smoothstep(.013,.017,length(vec2(vB.x,b*.10)))));}`,seluar:0x6a55a6,jalurS:0,kulit:0xefb98c,rambut:0xb4b2b6,ayam:1,songkok:1}],
 nenek:['nenek',{baju:0x2f9a84,pBaju:bintikT('vec3(.86,.40,.55)'),seluar:0x2a8472,jalurS:0,tudung:0x9adbcd,rambut:0x9a969c,ayam:1}],
 ayahR:['ayah',{baju:0xf5f3ee,pBaju:kemeja(''),seluar:0x6e4c36,jalurS:0,kulit:0xefb98c,ayam:1,jam:'L'}],
 ibuR:['ibu',{baju:0x4a97dc,pBaju:bintikT('vec3(.80,.92,1.)'),seluar:0x3f86cc,jalurS:0,tudung:0x2d62b4,ayam:1}],
 kakakR:['nabila',{baju:0xa86cc8,pBaju:bintikT('vec3(.93,.80,.98)'),seluar:0x9558b8,jalurS:0,tudung:0xe3a9da,ayam:1,cermin:0x5a3a6a}],
 adikPR:['nabila',{baju:0xa9cf4c,pBaju:bintikT('vec3(.98,.62,.20)'),seluar:0x8fbb3a,jalurS:0,tudung:0x9bd238,ayam:1}],
 abangR:['nasri',{baju:0x5fb9e6,seluar:0x2b5bb0,jalurS:0,kulit:0xefb98c,ayam:1}],
 adikR:['nasri',{baju:0xe23f7a,seluar:0xc92f66,jalurS:0,kulit:0xefb98c,ayam:1}],
 ayah2:['ayahT',{baju:0xa89a72,pBaju:kemeja(`{vec2 q=abs(vec2(abs(vB.x)-.22,vB.y-(SR-.42)))-vec2(.10,.09);c=mix(c,c*.7,f*gr(max(q.x,q.y),.008));}`),seluar:0x2f6152,jalurS:0,kulit:0xefb98c,kasut:0x747c86,kasut2:0x5c646e,topiK:0xf6b52a}],
 ibu2:['ibu',{baju:0xa7d35f,pBaju:bintikT('vec3(.94,.99,.72)'),seluar:0x2f7a68,jalurS:0,tudung:0xb9dd7a,kasut:0x2f8f86}],
 kakak:['nabila',{baju:0x58b9ea,pBaju:`c=mix(c,vec3(.92,.97,1.),gr(vB.y-(HP-.20),.012));`,seluar:0x3a4f9e,jalurS:0,tudung:0x3d4694,kasut:0x2f9a94,cermin:0x26284a}],
 adikP:['nabila',{baju:0xd9479f,pBaju:bintikT('vec3(1.,.80,.92)'),seluar:0xc23a8b,jalurS:0,tudung:0xf59ac2,kasut:0xffffff}],
 abang:['nasri',{baju:0xffffff,pBaju:`c=mix(c,vec3(.12,.40,.85),smoothstep(SR+.022,SR+.032,vB.y));`,seluar:0x2460b8,jalurS:0x9fe0ff,kulit:0xefb98c,kasut:0xd9574a}],
 // ---- Membeli Bahan Kek (BM Tahun 2, muka surat 4) ----
 jamil:['jamil',{baju:0x5fae4e,pBaju:`c=mix(c,${L(0xf2d33c)},smoothstep(SR+.022,SR+.032,vB.y));{float f=step(.25,vNb.z);c=mix(c,${L(0xf2d33c)},f*gr(abs(vB.x),.060)*step(SR-.30,vB.y)*step(vB.y,SR+.02));float b=fract((vB.y-SR+.02)/.12)-.5;c=mix(c,vec3(.45,.35,.08),f*step(SR-.27,vB.y)*step(vB.y,SR-.02)*(1.-smoothstep(.013,.018,length(vec2(vB.x,b*.12)))));}`,seluar:0x35578f,jalurS:0,kulit:0xefb98c,kasut:0x8a6f5c,kasut2:0x6d5646,jam:'L'}],
 juruwang:['juruwang',{baju:0xd8404e,pBaju:`{float f=step(.15,vNb.z);float v=(SR+.04-vB.y);c=mix(c,vec3(.98),f*step(abs(vB.x),.15-v*.28)*step(0.,v)*step(v,.5));c=mix(c,c*.72,f*gr(abs(abs(vB.x)-(.17-v*.28)),.012)*step(0.,v)*step(v,.55));}`,seluar:0x2b2f3e,jalurS:0,kulit:0xf8cba6,rambut:0x1c1412,kasut:0x2a2a30,kasut2:0x2a2a30,cermin:0x2a2430}],
 hana:['nabila',{baju:0xef6a2f,pBaju:`c=mix(c,vec3(1.,.72,.45),gr(vB.y-(HP-.20),.014));`,seluar:0x3b62b8,jalurS:0,tudung:0x9fd8c0,kasut:0xc9b8dc}],
 kakakH:['nabila',{baju:0xec6fa2,pBaju:bintikT('vec3(1.,.82,.90)'),seluar:0xdb5c92,jalurS:0,tudung:0xee5a38,kasut:0xe8508a}],
 abangH:['nasri',{baju:0xf7d02c,pBaju:`c=mix(c,vec3(.88,.58,.10),smoothstep(SR+.022,SR+.032,vB.y));`,seluar:0x7d4b33,jalurS:0,kulit:0xefb98c,kasut:0x9fd0ea}],
 adikH:['nasri',{baju:0x5f9bdc,pBaju:`c=mix(c,vec3(.98,.55,.68),gr(vB.y-(SR-.36),.075));`,seluar:0xa83468,jalurS:0,kulit:0xefb98c,kasut:0xe0524a}],
 adik:['nasri',{baju:0xffd43a,pBaju:`c=mix(c,vec3(.90,.25,.20),gr(vB.y-(SR-.30),.035));`,seluar:0xd23a34,jalurS:0,kulit:0xefb98c,kasut:0x2f6fe0}]};
// tambahan di kepala (ruang kepala, jejari 1): songkok, topi berkebun, cermin mata
const hiasan=(k,w)=>{const H=k.HD,V=q=>new T.Vector2(...q);
 if(w.songkok){const b=mat(0x17171d,{roughness:.95}),s=M(new T.LatheGeometry([[1.075,0],[1.085,.03],[1.02,.60],[1.0,.66],[.94,.685],[0,.70]].map(V),64),b,0,.36,-.12,[1,1,1.07]);s.rotation.x=-.12;H.add(s)}
 if(w.topiK){const m=mat(w.topiK,{roughness:.8}),d=mat(new T.Color(w.topiK).lerp(new T.Color(0xe8602a),.55).getHex(),{roughness:.8}),g=new T.Group();g.add(M(new T.SphereGeometry(1.085,48,24,0,Math.PI*2,0,PI2),m,0,0,0,[1,.98,1.06]),M(new T.TorusGeometry(1.085,.035,10,60).rotateX(PI2),d,0,0,0,[1,1,1.06]),sph(.07,d,0,1.07,0));const L=new T.SphereGeometry(1,40,16,0,Math.PI*2,0,PI2),br=M(new T.CylinderGeometry(.98,.98,.055,48,1,false,-1.15,2.3),d,0,-.02,.42,[.98,1,1.22]);br.rotation.x=.13;g.add(br);for(let i=0;i<3;i++){const t=M(new T.TorusGeometry(1.09,.010,6,50,Math.PI),d,0,0,0,[1,.98,1]);t.rotation.y=i*Math.PI/3;g.add(t)}g.position.set(0,.36,-.10);g.rotation.x=-.12;g.scale.set(1.12,1.10,1.12);H.add(g)}
 if(w.cermin){const m=mat(w.cermin,{roughness:.3}),z=1.075;for(const d of[-1,1]){const r=M(new T.TorusGeometry(.315,.030,10,48),m,d*.375,.055,z-.035,[1.02,.95,1]);r.rotation.y=d*.16;H.add(r,tube([[d*.69,.10,z-.09],[d*.90,.12,.62],[d*.97,.10,.10]],.026,m,14))}H.add(tube([[-.07,.09,z],[0,.125,z+.015],[.07,.09,z]],.026,m,8))}};const PI2=Math.PI/2;
// n boleh berakhiran '_kasut' untuk babak luar rumah
export const watak=async n=>{const[m,kst]=n.split('_'),[f,w]=PAKAI[m],k=await orang(f,kst?{...w,ayam:0}:w);k.nama=n;hiasan(k,w);return k};
