// Watak dan pakaian tetap sepanjang video, mengikut gambar buku teks
import {orang} from './orang.js';
// bunga ros pada kain putih merah jambu (baju kurung): U = koordinat permukaan, S = skala
const ros=(S,c1,c2,dg)=>`{vec2 pp=vec2(atan(vB.x,vB.z)*.62+vB.x*.25,vB.y)*${S};for(int j=0;j<2;j++){vec2 p=pp+float(j)*vec2(.53,.47);vec2 i=floor(p);vec2 f=fract(p)-.5;float r=h1(vec3(i,1.+float(j)*7.));f-=vec2(h1(vec3(i,2.))-.5,h1(vec3(i,3.))-.5)*.30;float a=atan(f.y,f.x)+r*6.,d=length(f);float on=step(.22,r);float s=j==0?1.:.62;
 float lf=0.;for(int q=0;q<3;q++){float b=r*6.+float(q)*2.1;vec2 u=vec2(cos(b),sin(b));vec2 g=vec2(dot(f,u)-.30*s,dot(f,vec2(-u.y,u.x)));lf=max(lf,1.-smoothstep(.85,1.05,length(g/vec2(.13*s,.055*s))));}c=mix(c,${dg}*(.8+.4*r),lf*on);
 float pt=(.215+.030*cos(a*5.))*s;float k=(1.-smoothstep(pt-.015,pt+.015,d))*on;float sp=.5+.5*sin(d*46./s+a*1.6);vec3 rc=mix(${c1},${c2},clamp(d/(pt)*.75+.35*sp,0.,1.));c=mix(c,rc,k);}}`;
const RJ=ros('2.35','vec3(.62,.03,.20)','vec3(.95,.42,.60)','vec3(.20,.42,.16)'),RN=ros('3.0','vec3(.60,.10,.48)','vec3(.95,.55,.80)','vec3(.30,.52,.26)');
// bahu di bawah tudung mengikut warna tudung
const bahuT=(c,h)=>`{float k=smoothstep(SR-${h}-.01,SR-${h}+.01,vB.y)*(1.-smoothstep(BH-.01,BH+.01,abs(vB.x)));c=mix(c,${c},k);}`;
export const PAKAI={
 ayah:['ayah',{baju:0x7d62c4,pBaju:`{float f=step(.25,vNb.z);float k=f*gr(vB.x-.035,.004)*step(vB.y,SR+.02);c=mix(c,c*.55,k);float b=fract((vB.y-SR+.12)/.235)-.5;c=mix(c,vec3(.93,.90,1.),f*step(vB.y,SR-.02)*(1.-smoothstep(.016,.020,length(vec2(vB.x,b*.235)))));vec2 q=abs(vec2(vB.x-.25,vB.y-(SR-.50)))-vec2(.095,.10);float e=max(q.x,q.y);c=mix(c,c*.60,f*gr(e,.004));c=mix(c,c*.72,f*gr(vB.y-(SR-.43),.004)*step(abs(vB.x-.25),.095));}`,seluar:0x2a2c38,jalurS:0,kulit:0xefb98c,jam:'L'}],
 ibu:['ibu',{baju:0xfbe3ea,pBaju:RJ+bahuT('vec3(.686,.0144,.107)','.44'),seluar:0xfbe3ea,pSeluar:RJ,tudung:0xd81f5c}],
 nabila:['nabila',{baju:0xfdeef6,pBaju:RN+bahuT('vec3(.694,.114,.434)','.27'),seluar:0xfdeef6,pSeluar:RN,tudung:0xd95fb0}],
 nasri:['nasri',{baju:0xf2d51f,pBaju:`{float f=step(.25,vNb.z);c=mix(c,c*.62,f*gr(abs(vB.x)-.034,.004)*step(SR-.22,vB.y));c=mix(c,c*.62,f*gr(vB.y-(SR-.22),.004)*step(abs(vB.x),.034));float b=fract((vB.y-SR+.05)/.085)-.5;c=mix(c,vec3(1.),f*step(SR-.20,vB.y)*step(vB.y,SR-.02)*(1.-smoothstep(.010,.013,length(vec2(vB.x,b*.085)))));}`,seluar:0x3a5fa8,jalurS:0,kulit:0xefb98c}]};
export const watak=async n=>{const k=await orang(...PAKAI[n]);k.nama=n;return k};
