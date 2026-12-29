// Watak dan pakaian tetap sepanjang video
import {orang} from './orang.js';
const bungaP=`{vec2 p=vec2(atan(vB.x,vB.z)*1.15,vB.y*1.25)*2.9;vec2 i=floor(p);vec2 f=fract(p)-.5;float r=h1(vec3(i,1.));vec2 o=vec2(h1(vec3(i,2.))-.5,h1(vec3(i,3.))-.5)*.35;f-=o;float a=atan(f.y,f.x)+r*6.,d=length(f);float pt=.20+.075*cos(a*5.);float m=smoothstep(SR+.10,SR-.02,vB.y)*step(.35,r);float k=(1.-smoothstep(pt-.02,pt+.01,d))*m;c=mix(c,mix(vec3(.80,.10,.42),vec3(.95,.38,.66),d/.25),k);c=mix(c,vec3(1.,.75,.35),(1.-smoothstep(.045,.06,d))*m);float t=gr(f.x*.8+f.y*.5,.02)*step(.24,d)*step(d,.42)*m;c=mix(c,vec3(.42,.16,.55),t*.8);}`;
export const PAKAI={
 ayah:['ayah',{baju:0x12a3b4,pBaju:`{float k=step(.30,vNb.y)*step(.16,abs(vB.x))*max(gr(vB.z-.045,.014),gr(vB.z+.045,.014));k=max(k,step(.30,vNb.y)*step(.16,abs(vB.x))*gr(vB.z,.010)*0.);c=mix(c,vec3(.92),k);c=mix(c,vec3(.02,.24,.29),smoothstep(SR+.045,SR+.055,vB.y));}`,seluar:0x23252e,jalurS:0,kasut:0x20242e,kasut2:0x18b4c4,kulit:0xefb98c,jam:'R'}],
 ibu:['ibu',{baju:0x5b2a9d,seluar:0x2c1a4d,tudung:0x6a2fb5,pTudung:bungaP,kasut:0x7d3fd0}],
 nabila:['nabila',{baju:0xe0318c,pBaju:`c=mix(c,vec3(.98,.75,.88),gr(vB.y-(HP-.215),.012));`,seluar:0x34323c,tudung:0xf28417,kasut:0xe0318c}],
 adik:['adik',{baju:0x1f8fe0,pBaju:`c=mix(c,vec3(.85,.95,1.),gr(vB.y-(HP-.215),.012));`,seluar:0x5a2c9e,tudung:0x1c50c8,kasut:0x2a6ff0}],
 anak:['anak',{baju:0xf07a12,pBaju:`{float y=(vB.y-HP)*8.5;float f=fract(y);c=mix(c,vec3(.98,.62,.20),gr(f-.5,.17));c=mix(c,vec3(.72,.20,.02),gr(f-.12,.035)+gr(f-.88,.035));c=mix(c,vec3(.62,.16,.02),smoothstep(SR+.025,SR+.035,vB.y));}`,seluar:0x2b2c35,kasut:0x2458c8,kulit:0xefb98c}],
 // pengunjung taman
 joggerL:['lelaki2',{baju:0xe85a14,seluar:0x1d1f27,jalurS:0,kasut:0x2b2f3b,kulit:0xefb98c}],joggerP:['wanita2',{baju:0xf6b912,seluar:0x1f4fa8,kasut:0xe04a6a,rambut:0x1b1110}],
 regangP:['wanita2',{baju:0xd62a94,seluar:0x33333d,jalurS:0,kasut:0xc02a6a,rambut:0x24150f}],regangL:['lelaki2',{baju:0x178a4a,seluar:0x30323c,jalurS:0,kasut:0x8a1f3a,kulit:0xefb98c}],
 basikal:['budak2',{baju:0xd42020,seluar:0x24262f,kasut:0x2b2f3b,topi:0x1e88dd}],makcik:['ibu',{baju:0x1f8f86,seluar:0x24343c,tudung:0x2fb0a2,kasut:0xffffff,kasut2:0x2fb0a2}]};
export const watak=async n=>{const k=await orang(...PAKAI[n]);k.nama=n;return k};
