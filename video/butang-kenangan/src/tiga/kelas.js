// Set kelas Cikgu Syazone: papan garisan besar, rak buku, bekas pensel, tingkap dan tanglung huruf
import {T,K,PI,rng,mix,ss} from './bina.js';import {babak} from './langit.js';import {kanvas} from './alam.js';import {mat,sph,cyl,box,tube,grp,M} from './asas.js';import {butang,WB} from './kota.js';import {lukisHuruf,info} from '../huruf.js';
const S1=Math.sin;
export const PAPAN={x:-2.3,y:4.05,z:-3.9,w:7.4,h:4.16};
export function kelas(){const s=babak(),k=new K(),R=rng(8);
 k.b(26,.2,18,0xe9b878,0,-.2,1,{r:.55});for(let i=0;i<26;i++)k.b(.98,.03,18,[0xe7b06c,0xdca25c,0xf0bd7c][i%3],-12.5+i,0,1,{r:.5});
 const dg=mat(0xbfe6f4,{roughness:.95});for(const m of[box(26,10,.3,dg,0,5,-4.3,.01),...[-1,1].map(d=>box(.3,10,18,mat(0xcdeef8,{roughness:.95}),d*12.4,5,1,.01))]){m.castShadow=false;s.add(m)}k.b(26,1.5,.12,0xfff3dd,0,0,-4.1,{r:.8});k.b(26,.14,.22,0xffb84d,0,1.5,-4.06,{r:.6});k.b(26,.3,.2,0xffffff,0,0,-4.02,{r:.6});
 // bingkai papan
 const P=PAPAN;for(const[x,y,w,h]of[[0,P.h/2+.09,P.w+.5,.26],[0,-P.h/2-.09,P.w+.5,.26]])k.b(w,h,.26,0xc27a35,P.x+x,P.y+y-h/2,P.z,{r:.5});for(const d of[-1,1])k.b(.26,P.h+.4,.26,0xc27a35,P.x+d*(P.w/2+.12),P.y-P.h/2-.2,P.z,{r:.5});k.b(P.w*.8,.1,.36,0xa9642a,P.x,P.y-P.h/2-.34,P.z+.2,{r:.5});
 // rak buku kanan
 const X=6.6;k.b(4.2,.14,1.3,0xc98a4e,X,2.7,-3.4,{r:.6});k.b(4.2,.14,1.3,0xc98a4e,X,.9,-3.4,{r:.6});for(const x of[-2.1,0,2.1])k.b(.14,4.5,1.3,0xb97c44,X+x,0,-3.4,{r:.6});k.b(4.34,.14,1.34,0xc98a4e,X,4.5,-3.4,{r:.6});const bk=(y,a,b)=>{let x=a;while(x<b){const w=.14+R()*.14,h=.95+R()*.42;if(Math.abs(x-X)>.12)k.b(w,h,.9,new T.Color(WB[Math.floor(R()*8)]).getHex(),x+w/2,y,-3.3,{r:.6,rz:0});x+=w+.02}};bk(1.04,X-1.95,X-.15);bk(1.04,X+.15,X+1.2);bk(2.84,X+.15,X+1.95);bk(2.84,X-1.95,X-1.0);
 // tingkap kiri
 k.b(3.0,3.4,.1,0xffffff,-9.2,2.6,-4.05,{r:.5});k.b(2.7,3.1,.12,0x9fdcff,-9.2,2.75,-4.02,{e:0,r:.1});k.b(.1,3.1,.16,0xffffff,-9.2,2.75,-4.0,{r:.5});k.b(2.7,.1,.16,0xffffff,-9.2,4.3,-4.0,{r:.5});for(const d of[-1,1])k.b(.7,3.9,.18,0xffb84d,-9.2+d*1.7,2.3,-3.95,{r:.9});
 // permaidani bulat
 k.a(new T.CylinderGeometry(4.6,4.6,.05,60),0xff9f9f,2,.05,1.2,{r:.95});k.a(new T.CylinderGeometry(4.0,4.0,.05,60),0xfff1d6,2,.07,1.2,{r:.95});k.a(new T.CylinderGeometry(3.2,3.2,.05,60),0x8fd3f0,2,.09,1.2,{r:.95});
 // meja rendah + bekas pensel
 s.add(k.jadi());
 const pk=(x,y,z,c,h=1.2,q=0,w=0)=>{const g=grp(cyl(.07,.07,h,mat(c,{roughness:.4}),0,h/2,0,6),cyl(.07,.012,.22,mat(0xf6d3a2),0,h+.11,0,6),cyl(.024,.004,.08,mat(c),0,h+.19,0,6));g.position.set(x,y,z);g.rotation.set(q,0,w);return g};const bks=grp(M(new T.LatheGeometry([[0,0],[.40,0],[.44,.05],[.44,.9],[.38,.9],[.38,.08]].map(q=>new T.Vector2(...q)),32),mat(0x3b7df0,{roughness:.35})));WB.slice(0,6).forEach((c,i)=>bks.add(pk((i%3-1)*.17,.05,(Math.floor(i/3)-.5)*.2,c,1.05+.12*(i%2),(Math.floor(i/3)-.5)*.2,-(i%3-1)*.17)));bks.position.set(6.0,4.64,-3.2);s.add(bks);
 const gl=grp(sph(.62,mat(0x3fa7e8,{roughness:.35}),0,.95,0),M(new T.TorusGeometry(.74,.04,8,40,PI*1.1),mat(0xe9b949,{metalness:.7,roughness:.3}),0,.95,0),cyl(.36,.30,.12,mat(0xe9b949,{metalness:.7,roughness:.3}),0,.06,0));for(const[x,y,z,r]of[[-.3,1.2,.42,.22],[.25,.9,.5,.26],[.05,1.35,.38,.14]])gl.add(sph(r,mat(0x57b65a),x,y,z,[1,1,.35]));gl.position.set(7.7,4.64,-3.2);s.add(gl);
 // rentetan butang huruf bergantung
 s.but=[];[...'AaBbCcDdEeFfGgHhIi'].forEach((c,i)=>{const o=new T.Group(),u=i/17,x=mix(-10.5,10.5,u);o.position.set(x,8.05-S1(u*PI*3)**2*.35,-3.6);const b=butang(c,WB[(i>>1)%8],.40);b.rotation.x=PI/2;b.position.y=-.55;o.add(b,cyl(.012,.012,.3,mat(0xffffff),0,-.1,0,6));s.add(o);s.but.push(o)});s.add(tube(s.but.map(o=>[o.position.x,o.position.y+.05,o.position.z]),.025,mat(0xffffff),80));
 // papan tulis: kanvas dinamik
 const cv=document.createElement('canvas');cv.width=1480;cv.height=832;const g=cv.getContext('2d'),tx=new T.CanvasTexture(cv);tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;tx.generateMipmaps=false;tx.minFilter=T.LinearFilter;const pn=M(new T.PlaneGeometry(P.w,P.h),new T.MeshStandardMaterial({map:tx,roughness:.6,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.18}),P.x,P.y,P.z+.09);pn.castShadow=false;s.add(pn);let kunci=null;
 // f(g) melukis papan; kunci elak muat naik semula apabila tidak berubah
 s.papan=(k,f)=>{if(k===kunci)return;kunci=k;g.setTransform(1,0,0,1,0,0);g.fillStyle='#fffef9';g.fillRect(0,0,1480,832);f(g);tx.needsUpdate=true};
 s.gerak=t=>s.but.forEach((o,i)=>{o.rotation.z=.05*S1(t*1.5+i*.8);o.rotation.y=.25*S1(t*.9+i*1.3)});return s}
