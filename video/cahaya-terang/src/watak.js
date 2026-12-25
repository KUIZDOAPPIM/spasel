// Watak anime: kepala 2.5D (yaw/pitch), mata anime, tudung & rambut, badan dengan IK. Pusat kepala = (0,0); buku lali y=620.
import {PI,S,C,clamp,mix,ss,rnd,G,sp,pl,elp,isi,gs,di,al,licin,paip,tl,cel,lin,rad,camp,rg} from './lukis.js';
const LN='#4a2a2e';
export const ORG={
 G:{tudung:'#f2dfae',tudungS:'#d3ae7c',tudungL:'#fff4d6',baju:'#a9cf7c',bajuS:'#7ba65c',over:'#9fd0f2',overS:'#6ea3d6',kasut:'#fffaf0',iris:['#2b120c','#7b3f1d','#f0a052'],bulu:1},
 B:{rambut:'#2b2430',rambutS:'#15111c',rambutL:'#6f6a8c',gaya:'kerinting',baju:'#cfdada',bajuS:'#9aacb4',seluar:'#6f94d2',seluarS:'#4a69a8',kasut:'#fffaf0',iris:['#1f0f0c','#5f3018','#d98a45']},
 R:{rambut:'#2c2a3e',rambutS:'#171527',rambutL:'#7f86b8',gaya:'cacak',baju:'#ffd166',bajuS:'#e09f3e',seluar:'#5b6b7d',seluarS:'#3e4a5b',kasut:'#ff7b6b',iris:['#1b1420','#4a3040','#b98a9a'],kulit:'#fde0c5',kulitS:'#e2a68c'},
 N:{rambut:'#3a2430',rambutS:'#1f121b',rambutL:'#a06a80',gaya:'ekor',baju:'#ff9fb6',bajuS:'#dd6f92',seluar:'#fdf4ff',seluarS:'#c9b6dd',kasut:'#ff8fa8',iris:['#2a1020','#7a3050','#f08aa8'],kulit:'#d9a27a',kulitS:'#b0745a',bulu:1}};
const K0='#fbd9ba',KS='#e4a083';
const ang=(a,b)=>Math.atan2(b[1]-a[1],b[0]-a[0]);
// ---------- mata ----------
// o buka 0..1, lk [x,y] pandangan, jenis: ''|'senyum'|'pejam'
export function mata(P,s,O,{o=1,lk=[0,0],jenis='',kilau=0,t=0,warna,sayu=0,terkejut=0}){const g=G.g,E=(x,y)=>P(s*(44+x),22+y);const pt=a=>a.map(([x,y])=>E(x,y));
 if(jenis==='senyum'||(o<.12&&jenis!=='pejam')&&jenis){}
 if(jenis==='senyum'){tl(pt([[-27,12],[-14,-6],[2,-12],[17,-6],[30,11]]),9,LN,0,0,7);if(O.bulu)tl(pt([[24,3],[33,0],[39,-5]]),4,LN);return}
 if(jenis==='pejam'||o<.1){tl(pt([[-27,8],[-12,19],[4,21],[19,16],[31,6]]),8,LN,0,0,7);if(O.bulu)for(const[a,b]of[[12,19],[21,15],[29,8]])tl(pt([[a,b],[a+5,b+6],[a+9,b+8]]),3.5,LN);return}
 const k=terkejut,up=[[-27,5],[-21,-17],[-5,-31-k*4],[13,-29-k*4],[27,-9]],lo=[[27,12],[14,27+k*3],[-3,30+k*3],[-19,22]];const yl=x=>20+7*(1-(x/27)**2);const U=up.map(([x,y])=>[x,mix(yl(x)-4,y,o)]);U[4][1]+=sayu*5;U[0][1]-=sayu*3;
 const q=sp(pt([...U,...lo]),true);isi(q,'#fffdfb');g.save();g.clip(q);const ix=lk[0]*9-1,iy=lk[1]*8+(1-o)*3,ir=terkejut?.82:1,[a,b]=[20*ir,26*ir],ip=(x,y)=>E(ix+x,iy+y);
 const el=(x,y,rx,ry)=>{const p=[];for(let i=0;i<16;i++){const A=i*PI/8;p.push(ip(x+C(A)*rx,y+S(A)*ry))}return sp(p,true)};
 const [x0,y0]=ip(0,-b),[x1,y1]=ip(0,b);const I=warna||O.iris;isi(el(0,0,a+2.5,b+2.5),I[0]);isi(el(0,0,a,b),lin(x0,y0,x1,y1,I[0],[.42,I[1]],[1,I[2]]));
 isi(el(0,12,a*.66,b*.42),rg(I[2],.55));isi(el(0,1,8.5*ir,12.5*ir),'#1a0b0c');isi(el(0,17,a*.42,b*.16),'rgba(255,240,200,.55)');
 isi(sp(pt([[-34,-50],[34,-50],...U.slice().reverse().map(([x,y])=>[x,y+11])]),true),'rgba(70,40,80,.30)');
 const j=1+.1*S(t*17)*kilau;isi(el(-7*s*1,-11,7.5*j,9.5*j),'#fff');isi(el(8*s,11,4*j,4.6*j),'#fff');if(kilau>0){isi(el(-9*s,9,2.8,2.8),'#fff');isi(el(10*s,-8,2.6,3),'rgba(255,255,255,.85)')}g.restore();
 const lw=licin(U,6);const lash=[...U];lash.push([35,mix(yl(27),-13,o)]);if(!O.bulu)lash[5]=[31,mix(yl(27),-8,o)];isi(paip(pt(lash),u=>mix(3,O.bulu?12:9,ss(0,.55,u))*(1-ss(.8,1,u)*.85),7,false),LN);if(O.bulu)for(const[i,dx,dy]of[[3,14,-11],[4,14,-6]])tl(pt([[U[i][0]+4,U[i][1]],[U[i][0]+4+dx*.6,U[i][1]+dy*.5],[U[i][0]+4+dx,U[i][1]+dy]]),5,LN,1);
 tl(pt([[24,17],[13,28+k*3],[-2,31+k*3]]),3,LN);if(o>.6)tl(pt([[-17,-29-k*4],[0,-41-k*4],[18,-38-k*4],[29,-24]].map(([x,y])=>[x,y+(1-o)*22])),2.6,'#a8634f')}
function kening(P,s,e,c){const[a,b,d]={biasa:[0,0,0],risau:[-9,3,0],berani:[9,-7,3],naik:[-2,-10,-8]}[e]||[0,0,0];tl([[-23,-40+a+d*.6],[-5,-47+(a+b)/2+d],[14,-47+b+d],[30,-38+b+d*.6]].map(([x,y])=>P(s*(44+x),22+y-6)),6,c,0,0,6)}
function mulut(P,m,e){const g=G.g,p=a=>a.map(([x,y])=>P(x,76+y));if(e==='o'){const r=8+8*m;const q=sp(p([[-r,2],[0,-r*.9],[r,2],[r*.7,r*1.2],[-r*.7,r*1.2]]),true);isi(q,'#8a2b35');gs(q,3,LN);return}
 if(e==='risau'){if(m<.1){tl(p([[-19,6],[-10,0],[0,5],[10,0],[19,6]]),4.5,LN,0,0,6);return}const w=17+5*m,h=8+18*m,q=sp(p([[-w,8],[0,-2],[w,8],[w*.6,h+3],[-w*.6,h+3]]),true);isi(q,'#8a2b35');gs(q,3,LN);return}
 if(m<.09){tl(p(e==='kecil'?[[-9,2],[0,5],[9,2]]:[[-21,-2],[-10,5],[0,7],[10,5],[21,-2]]),4.2,LN,0,0,6);return}
 const w=19+9*m,h=9+29*m,q=sp(p([[-w,-3],[-w*.5,-1],[0,1],[w*.5,-1],[w,-3],[w*.78,h*.55],[w*.3,h],[-w*.3,h],[-w*.78,h*.55]]),true);isi(q,'#96303a');g.save();g.clip(q);const[a,b]=P(0,76+h*.98);isi(elp(a,b,w*.62,h*.42),'#f58d86');isi(sp(p([[-w,-12],[w,-12],[w*.8,h*.17],[0,h*.24],[-w*.8,h*.17]]),true),'#fff');g.restore();gs(q,3.2,LN)}
// ---------- kepala ----------
// f: {emo,m,bl(0 tutup),lk,yaw,pit,kening,mulut,mata,kilau,malu,peluh,t,angin,belakang}
export function kepala(jn,f={}){const g=G.g,O=ORG[jn],{yaw=0,pit=0,t=0,angin=0,m=0,bl=1}=f,ku=O.kulit||K0,ks=O.kulitS||KS;
 const Q=(k)=>(x,y)=>{const a=Math.asin(clamp(x/126,-1,1))+yaw*k,b=Math.asin(clamp(y/160,-1,1))+pit*k*.8;return[126*S(clamp(a,-1.57,1.57)),160*S(clamp(b,-1.57,1.57))]},P=Q(.55),Pf=Q(.16),mp=(F,a)=>a.map(([x,y])=>F(x,y));const ge=S(t*2.6)*4*angin;
 const muka=()=>sp(mp(Pf,[[-94,-30],[-96,18],[-86,58],[-58,92],[-22,111],[0,114],[22,111],[58,92],[86,58],[96,18],[94,-30],[60,-100],[-60,-100]]),true);
 if(f.belakang){if(O.tudung){tudungBelakang(O,t,angin);return}rambutBelakang(O,t,angin,true);return}
 if(!O.tudung){if(O.gaya==='ekor')for(const s of[-1,1]){const w=angin*26+S(t*2.4+s)*7;const q=sp([[s*92,-62],[s*150+w*.4,-52],[s*178+w,20],[s*160+w*1.6,110],[s*138+w*2,150],[s*132+w,96],[s*112,30]],true);cel(q,O.rambut,O.rambutS,-7,-6,4,O.rambutS);tl([[s*128,-30],[s*150+w*.7,20],[s*145+w*1.2,90]],5,O.rambutL)}
  for(const s of[-1,1]){const[x,y]=Pf(s*97,26);const q=elp(x+s*3-yaw*8,y,17,24,s*.15);cel(q,ku,ks,-s*5,-4,3.6,LN);tl([[x+s*6-yaw*8,y-12],[x+s*10-yaw*8,y],[x+s*2-yaw*8,y+9]],3,ks)}}
 if(O.tudung)isi(sp([[-112,-60],[0,-138],[112,-60],[112,70],[60,130],[-60,130],[-112,70]],true),camp(O.tudungS,'#5a3428',.35));const mk=muka();isi(mk,ku);g.save();g.clip(mk);
 // bayang rambut / tudung pada muka
 const by=O.tudung?mp(P,[[-130,-160],[130,-160],[130,70],[84,40],[80,-26],[50,-58],[0,-66],[-50,-58],[-80,-26],[-84,40],[-130,70]]):mp(P,[[-130,-160],[130,-160],[130,10],[92,-2],[70,-30],[52,-14],[34,-34],[12,-12],[-10,-34],[-34,-12],[-56,-32],[-78,-6],[-92,0],[-130,10]]);isi(sp(by,true),rg(ks,.62));isi(sp(mp(Pf,[[-120,120],[-60,97],[0,111],[60,97],[120,120],[0,160]]),true),rg(ks,.35));
 const ma=f.malu??.55;for(const s of[-1,1]){const[x,y]=P(s*62,58);isi(elp(x,y,36,24),rad(x,y,2,34,rg('#ff7f78',.55*ma),rg('#ff7f78',0)));for(let i=-1;i<2;i++){const[a,b]=P(s*62+i*9+3,54),[c,d]=P(s*62+i*9-3,64);if(ma>.4)gs(pl([[a,b],[c,d]],false),2.4,rg('#e85f5c',.55))}}
 g.restore();gs(mk,3.8,LN);
 const eo=f.mata||'';const ko={o:bl*(f.buka??1),lk:f.lk||[yaw*.5,0],jenis:eo,kilau:f.kilau||0,t,warna:f.warnaMata,sayu:f.kening==='risau'?1:0,terkejut:f.terkejut||0};for(const s of[-1,1])mata(P,s,O,ko);
 {const[a,b]=P(1,52);tl([[a-1+yaw*3,b-5],[a+4+yaw*6,b+2],[a-3,b+4]],3.2,'#c77b62')}
 mulut(P,m,f.mulut);if(f.air)for(const s of[-1,1]){const[x,y]=P(s*52,56);isi(elp(x,y+3,6,8),'#bfe8ff')}
 if(f.peluh){const[x,y]=P(80,-28);const q=sp([[x,y-16],[x+10,y+6],[x,y+16],[x-10,y+6]],true);cel(q,'#d9f4ff','#8fd0f2',-3,-3,3,'#4a7fa8')}
 if(O.tudung)tudung(O,Q,t,angin,yaw,pit);else rambut(O,Q,t,angin,ge);
 for(const s of[-1,1])al(O.tudung?1:.92,()=>kening(P,s,f.kening||'biasa',O.tudung?'#5a3428':O.rambutS))}
function tudung(O,Q,t,an,yaw,pit){const g=G.g,P=Q(.42),Po=Q(.1),w=an*(16+6*S(t*3.1)),w2=an*(15+9*S(t*2.3+1));
 const luar=[[-126,40],[-129,-16],[-113,-84],[-66,-131],[0,-146],[66,-131],[113,-84],[129,-16],[126,40]].map(([x,y])=>[x+yaw*5,y+pit*4]);
 const q=new Path2D;q.addPath(sp([...luar,[122,92],[140,146],[150+w*.6,204],[104+w,236],[40+w,252+w*.2],[-34+w,250],[-104+w*.7,232],[-150+w*.4,202],[-138,146],[-122,92]],true));
 const buka=[[0,113],[-44,99],[-76,66],[-88,20],[-82,-30],[-54,-68],[0,-82],[54,-68],[82,-30],[88,20],[76,66],[44,99]].map(([x,y])=>P(x,y));const bp=sp(buka,true);const q2=new Path2D(q);q2.addPath(bp);
 g.fillStyle=O.tudung;g.fill(q2,'evenodd');g.save();{const c=new Path2D;c.addPath(q2);g.clip(c,'evenodd')}
 const sh=new Path2D;sh.rect(-900,-900,1800,1800);sh.addPath(q,new DOMMatrix([1,0,0,1,-13,-15]));g.fillStyle=O.tudungS;g.fill(sh,'evenodd');
 // lapisan silang bawah dagu + lipatan
 isi(sp([[-96,64],[-40,122],[34,134],[104,96],[118,132],[60,168],[-20,164],[-88,122]],true),O.tudungS);isi(sp([[-104,70],[-46,118],[30,128],[106,82],[116,112],[56,150],[-20,148],[-90,112]],true),O.tudung);
 for(const p of[[[-70,150],[-44,196],[-30+w,246]],[[60,152],[74,196],[80+w,240]],[[4,158],[10,200],[24+w,250]]])isi(paip(p,u=>mix(5,20,u),6,false),rg(O.tudungS,.8));
 isi(sp([[-112,-60],[-90,-106],[-48,-134],[-30,-130],[-70,-98],[-94,-52]],true),O.tudungL);isi(sp([[-116,6],[-114,-38],[-106,-36],[-107,8]],true),O.tudungL);
 g.restore();
 for(const p of[[[-92,78],[-44,122],[30,134],[104,92]],[[-88,118],[-24,152],[54,156],[112,120]],[[-74,-62],[-98,-22],[-104,34]],[[78,-60],[104,-14],[104,44]],[[96,60],[112,34],[114,0]]])tl(p.map(([x,y])=>[x+yaw*6,y]),3.6,'#a27a4c',0,0,7);
 gs(q,4,LN);gs(bp,3.6,LN);
 // hujung selendang
 const e=paip([[-66,140],[-74+w*.3,200],[-66+w2*.8,262],[-60+w2*1.7,322]],u=>mix(46,66,u),6,false);cel(e,O.tudung,O.tudungS,-13,0,4,LN);tl([[-62,160],[-64+w*.4,230],[-52+w2*1.4,306]],3.4,'#a27a4c')}
function tudungBelakang(O,t,an){const w=an*(16+6*S(t*3.1)),w2=an*(40+14*S(t*2.3));const q=sp([[-122,40],[-127,-16],[-113,-84],[-66,-131],[0,-146],[66,-131],[113,-84],[127,-16],[122,40],[126,110],[156+w,196],[120+w2,262],[30+w2,300],[-60+w2,278],[-140+w,210],[-126,110]],true);cel(q,O.tudung,O.tudungS,-16,-18,4,LN);for(const p of[[[-70,60],[-40,150],[-30+w2,268]],[[60,70],[60,160],[74+w2,260]],[[0,90],[10,180],[20+w2,284]]])isi(paip(p,u=>mix(3,18,u),6,false),rg(O.tudungS,.8));isi(sp([[-104,-60],[-82,-104],[-44,-130],[-30,-124],[-66,-94],[-88,-52]],true),O.tudungL)}
const GEL=(n,cx,cy,rx,ry,a0,a1,b,k=0)=>{const p=[];for(let i=0;i<n;i++){const a=mix(a0,a1,(i+.5)/n),r=1+.05*rnd(i,3+k),X=cx+C(a)*rx*r,Y=cy+S(a)*ry*r;for(const u of[-1.15,-.55,0,.55,1.15])p.push([X+C(a+u)*b,Y+S(a+u)*b])}return p};
function rambutBelakang(O,t,an,penuh){const q=O.gaya==='kerinting'?sp([...GEL(13,0,-22,102,106,-PI*1.25,PI*.25,22),[40,72],[0,78],[-40,72]],true):sp([[-100,60],[-118,-20],[-104,-92],[-50,-136],[10,-142],[70,-126],[112,-76],[120,-10],[100,64],[70,84],[50,70],[24,92],[0,74],[-26,92],[-52,72],[-74,86]],true);cel(q,O.rambut,O.rambutS,-12,-14,4,O.rambutS);if(O.gaya==='ekor')for(const s of[-1,1]){const w=an*26+S(t*2.4+s)*7;cel(sp([[s*92,-62],[s*150+w*.4,-52],[s*178+w,20],[s*160+w*1.6,110],[s*138+w*2,150],[s*132+w,96],[s*112,30]],true),O.rambut,O.rambutS,-7,-6,4,O.rambutS)}for(let i=0;i<9;i++){const a=-PI*.95+i*.24;tl([[C(a)*88,-20+S(a)*88],[C(a+.1)*76,-20+S(a+.1)*80],[C(a+.2)*84,-20+S(a+.2)*88]],7,O.rambutL)}}
function rambut(O,Q,t,an,ge){const g=G.g,P=Q(.4),Po=Q(.12),T=a=>a.map(([x,y])=>P(x,y));let q;
 if(O.gaya==='kerinting'){const at=GEL(11,0,-30,100,100,-PI*1.13,PI*.13,21).map(([x,y])=>[x+Po(0,0)[0],y+Po(0,0)[1]]);const bw=[[92,14],[86,-12],[78,-30],[66,-20],[54,-34],[42,-22],[28,-38],[14,-24],[0,-40],[-14,-24],[-28,-38],[-42,-22],[-54,-34],[-66,-20],[-78,-30],[-86,-12],[-92,14]].map(([x,y])=>P(x,y));q=sp([...at,...bw],true,5);cel(q,O.rambut,O.rambutS,-9,-12,4,O.rambutS);g.save();g.clip(q);
  for(let i=0;i<30;i++){const a=-PI*1.0+rnd(i,1)*PI,r=.4+.6*rnd(i,2),[x,y]=[C(a)*98*r+Po(0,0)[0]*2,-44+S(a)*82*r],z=11+7*rnd(i,4),b=rnd(i,5)*6;const p=[];for(let k=0;k<6;k++){const u=k/5*4.2+b;p.push([x+C(u)*z*(1-k*.09),y+S(u)*z*(1-k*.09)])}tl(p,4.5,i%2?O.rambutS:camp(O.rambut,O.rambutL,.45),0,0,4)}
  for(let i=0;i<7;i++){const a=-PI*.9+i*.36,[x,y]=[C(a)*74+Po(0,0)[0]*2.5,-42+S(a)*58];tl([[x-13,y+5],[x-4,y-6],[x+9,y-7],[x+15,y+3]],8,O.rambutL,0,0,5)}g.restore();return}
 const sisi=O.gaya==='ekor';const at=sisi?[[-104,14],[-119,-30],[-106,-92],[-56,-134],[6,-142],[66,-130],[110,-86],[119,-28],[104,14]]:[[-106,20],[-122,-24],[-136,-66],[-108,-82],[-112,-124],[-70,-120],[-52,-156],[-14,-134],[22,-162],[42,-130],[88,-138],[88,-104],[128,-88],[112,-54],[124,-14],[106,22]];
 const bw=sisi?[[90,-2],[78,-34],[62,-8],[44,-40],[20,-14],[2,-44],[-20,-12],[-42,-40],[-62,-8],[-78,-34],[-90,-2]]:[[92,2],[80,-36],[58,2],[42,-40],[16,2],[2,-38],[-26,6],[-40,-36],[-64,0],[-80,-34],[-92,4]];
 const A=at.map(([x,y])=>{const o=Po(0,0);return[x+o[0]+ge*.3*(y<-100),y+o[1]]}),B=T(bw).map(([x,y],i)=>[x+(i%2?0:ge),y]);q=new Path2D;const pt=[...A,...B];if(sisi)q=sp([...pt],true,7);else{q.moveTo(...pt[0]);for(let i=1;i<=pt.length;i++){const a=pt[i-1],b=pt[i%pt.length],mx=(a[0]+b[0])/2,my=(a[1]+b[1])/2;q.quadraticCurveTo(mx+(mx)*.07,my+(my+30)*.1,b[0],b[1])}q.closePath()}
 cel(q,O.rambut,O.rambutS,-8,-12,4,O.rambutS);g.save();g.clip(q);const h=T([[-96,-66],[-70,-88],[-52,-72],[-30,-98],[-10,-80],[14,-102],[34,-82],[58,-94],[78,-72],[98,-72],[92,-56],[70,-58],[52,-70],[30,-62],[10,-78],[-12,-60],[-32,-74],[-54,-52],[-74,-66],[-94,-46]]);isi(pl(h),rg(O.rambutL,.85));for(let i=0;i<5;i++){const x=-68+i*34;tl(T([[x*.4,-118],[x*.8,-80],[x,-30]]),3.6,O.rambutS)}g.restore();if(sisi)for(const s of[-1,1]){const[x,y]=[s*100,-56];cel(elp(x,y,13,13),'#ffd76b','#e0a030',-3,-3,3,LN)}}
// ---------- tangan & badan ----------
export function tapak(h,a,j,ku,ks,cm=1){const g=G.g;g.save();g.translate(h[0],h[1]);g.rotate(a);g.scale(1,cm);const F={buka:[[[4,-10],[22,-17]],[[8,-5],[31,-9]],[[8,1],[33,1]],[[7,7],[28,11]],[[0,-10],[8,-27]]],genggam:[[[6,-6],[13,-8]],[[8,0],[15,0]],[[6,6],[13,8]],[[2,-10],[12,-15]]],tunjuk:[[[8,-6],[36,-9]],[[8,2],[14,3]],[[6,8],[12,9]],[[2,-10],[14,-17]]],rata:[[[6,-7],[29,-7]],[[8,-2],[34,-2]],[[8,4],[33,4]],[[6,9],[27,9]],[[0,-10],[17,-20]]]}[j||'genggam'];
 const jr=(w,c)=>{for(const[a,b]of F)gs(pl([a,b],false),w,c);gs(elp(2,0,8,8),w+6,c)};jr(18.5,LN);jr(11.5,ku);for(const[a,b]of F.slice(0,-1))tl([[a[0]+4,a[1]+4.5],[b[0]-1,b[1]+5]],2,ks);g.restore()}
const ik=(a,h,l1,l2,arah)=>{let dx=h[0]-a[0],dy=h[1]-a[1],d=Math.hypot(dx,dy)||1;const m=l1+l2-1;if(d>m){dx*=m/d;dy*=m/d;d=m}const k=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),A=Math.atan2(dy,dx)+arah*Math.acos(k);return[[a[0]+C(A)*l1,a[1]+S(A)*l1],[a[0]+dx,a[1]+dy]]};
// b: {tL,tR sasaran tangan, jL,jR jenis tapak, sL,sR arah siku, kL,kR kaki [x,y], depanL/R tangan di depan kepala, miring, f:{muka}, tilt, bawah(y had lukis)}
export function orang(jn,b={}){const g=G.g,O=ORG[jn],ku=O.kulit||K0,ks=O.kulitS||KS,f=b.f||{},t=f.t||0;const nf=b.nf||0;
 const lengan=(s)=>{const a=[s*57,156],h=(s<0?b.tL:b.tR)||[s*96,318],si=s<0?b.sL:b.sR,[e,w]=si!=null?ik(a,h,92,86,si):[1,-1].map(q=>ik(a,h,92,86,q)).sort((p,q)=>(q[0][0]*s+q[0][1]*.55)-(p[0][0]*s+p[0][1]*.55))[0],j=(s<0?b.jL:b.jR),r=(s<0?b.rL:b.rR)??ang(e,w);const pendek=!O.over;
  tapak([w[0]+C(ang(e,w))*10,w[1]+S(ang(e,w))*10],r,j,ku,ks,s<0?1:-1);
  if(pendek){const q=paip([a,e],[34,31],3);q.addPath(paip([e,w],[31,25],3));cel(q,ku,ks,-8,-5,2,LN,1);const m=[mix(a[0],e[0],.74),mix(a[1],e[1],.74)];const p=paip([a,[mix(a[0],m[0],.5),mix(a[1],m[1],.5)],m],u=>mix(44,53,u),4,false);cel(p,O.baju,O.bajuS,-10,-7,3.8,LN);isi(elp(a[0],a[1],20,20),O.baju)}
  else{const q=paip([a,e],[46,42],3);q.addPath(paip([e,w],[42,36],3));cel(q,O.baju,O.bajuS,-11,-7,2,LN,1);tl([[e[0]-13,e[1]-5],[e[0],e[1]+1],[e[0]+11,e[1]-3]],3,O.bajuS);const v=ang(e,w);gs(pl([[w[0]-S(v)*16,w[1]+C(v)*16],[w[0]+S(v)*16,w[1]-C(v)*16]],false),3.4,LN)}};
 const kaki=s=>{const a=[s*31,346],h=(s<0?b.kL:b.kR)||[s*38,616],[e,w]=ik(a,h,136,135.5,(s<0?b.lL:b.lR)??(s<0?1:-1)*.99);const warna=O.over||O.seluar,ws=O.overS||O.seluarS;
  const kx=w[0]+(b.kasut??s)*9,ka=(s<0?b.aL:b.aR)||0;di(w[0],w[1]+14,1,ka,()=>{const k=(b.kasut??s);const q=sp([[-23,-14],[20,-14],[24+(k>0?14:0),6],[26+(k>0?14:0),20],[-26-(k<0?14:0),20],[-24-(k<0?14:0),6]],true);cel(q,O.kasut,'#cdbfb8',-6,-6,3.8,LN);gs(pl([[-24-(k<0?12:0),13],[24+(k>0?12:0),13]],false),3,'#c98f7a')});
  const q=paip([a,e],[66,57],3);q.addPath(paip([e,w],[57,51],3,false));cel(q,warna,ws,-14,-3,2,LN,1);const v=ang(e,w);const cf=paip([[w[0]-C(v)*20,w[1]-S(v)*20],w],[54,55],2,false);cel(cf,camp(warna,'#ffffff',.25),ws,-12,0,3.6,LN);tl([[e[0]-19,e[1]-6],[e[0],e[1]+2],[e[0]+15,e[1]-6]],3.4,ws)};
 g.save();if(b.miring)g.rotate(b.miring);
 if(b.blk)b.blk();
 if(!b.tanpaKaki){if(b.kakiDepan!==1)kaki(-1);kaki(1);if(b.kakiDepan===1)kaki(-1)}
 const dL=b.depanL,dR=b.depanR;if(dL===-1)lengan(-1);if(dR===-1)lengan(1);
 const bh=f.belakang;
 // leher
 cel(paip([[0,88],[0,150]],[44,50],3,false),ku,ks,0,34,3.6,LN);
 const br=S(t*2.2)*1.5;
 if(O.over){const q=sp([[-56,130],[-70,160],[-62,236],[-66,350],[0,362],[66,350],[62,236],[70,160],[56,130]],true);cel(q,O.baju,O.bajuS,-14,-4,3.8,LN);const o=pl([[-40,206+br],[40,206+br],[60,268],[68,356],[0,366],[-68,356],[-60,268]]);cel(o,O.over,O.overS,-14,-3,3.8,LN);if(!bh){const p=pl([[-25,226],[25,226],[23,262],[0,270],[-23,262]]);cel(p,camp(O.over,'#ffffff',.22),O.overS,-5,-4,3.2,LN)}for(const s of[-1,1]){gs(pl([[s*34,212],[s*46,140]],false),17,LN);gs(pl([[s*34,212],[s*46,140]],false),10,O.over);isi(elp(s*33,215,6,6),'#ffe08a');gs(elp(s*33,215,6,6),2.4,LN)}}
 else{const s2=paip([[0,320],[0,356]],[128,124],2,false);cel(s2,O.seluar,O.seluarS,-12,0,3.8,LN);const q=sp([[-30,124],[-62,136],[-72,166],[-64,240],[-72,338],[0,348],[72,338],[64,240],[72,166],[62,136],[30,124],[0,130]],true);cel(q,O.baju,O.bajuS,-16,-6,3.8,LN);if(!bh){gs(sp([[-30,125],[-14,142],[0,146],[14,142],[30,125]]),8,LN);gs(sp([[-30,125],[-14,142],[0,146],[14,142],[30,125]]),3.5,O.bajuS)}for(const p of[[[-62,250],[-40,262],[-22,256]],[[60,300],[36,316],[10,312]],[[58,200],[44,216],[26,218]]])tl(p,4,O.bajuS)}
 if(!dL)lengan(-1);if(!dR)lengan(1);if(b.badanDepan)b.badanDepan();
 g.save();g.translate(0,104);g.rotate(b.tilt||0);g.translate(b.hx||0,-104+(b.hy||0)+br*.6);kepala(jn,f);g.restore();
 if(dL===1)lengan(-1);if(dR===1)lengan(1);if(b.depan)b.depan();g.restore()}
// berdiri di (x,y)=tapak kaki, skala s
export const diri=(jn,x,y,s,b={})=>di(x,y-652*s,b.balik?[-s,s]:s,0,()=>orang(jn,b));
