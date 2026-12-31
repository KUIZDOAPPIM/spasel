// Dunia 3D: satu pelukis WebGL dikongsi semua babak. Setiap bingkai dikira daripada masa t sahaja.
import {T,PI,mix,ss,clamp,U} from './bina.js';import {sediaLangit,WAKTU} from './langit.js';import {watak} from './pakaian.js';import {gaya,S1,C1,J} from './gerak.js';
export const LE=1600,TI=900;let janji=null;
export const dunia=()=>janji||(janji=(async()=>{
 await document.fonts.load('800 40px Baloo');const r=new T.WebGLRenderer({antialias:true,alpha:true,preserveDrawingBuffer:true});r.setPixelRatio(1);r.setSize(LE,TI);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;await sediaLangit(r,['suria',...(J.langit||[])]);
 const Wt={},cam=new T.PerspectiveCamera(36,LE/TI,.2,9000),v=new T.Vector3(),set={},D={r,W:Wt,cam,set,T};
 D.watak=async(...n)=>{for(const q of n)Wt[q]=Wt[q]||await watak(q)};D.babak=async(n,f)=>set[n]=set[n]||await f();
 D.proj=(x,y,z)=>{v.set(x,y,z).project(cam);return[(v.x*.5+.5)*LE,(.5-v.y*.5)*TI,v.z<1]};
 let SC=null;D.pentas=s=>{SC=s;for(const n in Wt)Wt[n].g.visible=false};D.org=(n,t,p,o={})=>{const k=Wt[n];if(n==='cikgu'||n==='ayah')p={...p,kening:(p.kening||0)+.5,risau:(p.risau||0)+1.0};else p={...p,risau:(p.risau||0)+.75};SC.add(k.g);k.g.visible=true;k.pose(gaya(k,n,t,p,o));return k};
 D.kamera=(c,t=0,w=LE,h=TI)=>{cam.fov=c[6];cam.aspect=w/h;cam.position.set(c[0]+.012*S1(t*.9),c[1]+.010*S1(t*1.3),c[2]);cam.lookAt(c[3],c[4],c[5]);cam.updateProjectionMatrix();cam.updateMatrixWorld()};
 return D})());
export const antara=(a,b,u)=>{const e=u*.7+.3*u*u*(3-2*u);return a.map((q,i)=>mix(q,b[i],e))};
const sm=typeof document!=='undefined'?document.createElement('canvas'):null;if(sm){sm.width=320;sm.height=180}
// salin hasil WebGL ke kanvas babak dengan sinaran lembut (bloom) dan vignet
export function tampal(D,g,{mekar=.10,vignet=.18}={}){g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.drawImage(D.r.domElement,0,0);if(mekar){const s=sm.getContext('2d');s.clearRect(0,0,320,180);s.filter='blur(4px) brightness(.95) contrast(2.1)';s.drawImage(D.r.domElement,0,0,320,180);s.filter='none';g.imageSmoothingQuality='high';g.globalCompositeOperation='screen';g.globalAlpha=mekar;g.drawImage(sm,0,0,LE,TI);g.globalAlpha=1;g.globalCompositeOperation='source-over'}
 if(vignet){const q=g.createRadialGradient(LE/2,TI/2,TI*.62,LE/2,TI/2,TI*1.15);q.addColorStop(0,'rgba(20,20,70,0)');q.addColorStop(1,`rgba(20,20,70,${vignet})`);g.fillStyle=q;g.fillRect(0,0,LE,TI)}}
export {T,PI,mix,ss,clamp,U,WAKTU,S1,C1};
