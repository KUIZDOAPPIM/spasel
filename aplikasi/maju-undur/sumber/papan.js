/* Dikongsi oleh aplikasi interaktif dan versi MP4: dadu, papan permainan 10 hijau + tengah + 10 biru, garis petak, soalan dadu. */
(g=>{const T=g.TERAS;Object.assign(T.tema,{w:'#2f9e44',ikon:T.IKON.bintang});
const fd=(k,w,h,c)=>T.gb(g.GAMBAR['f_'+k],w,h,c),PP6=['',[4],[0,8],[0,4,8],[0,2,6,8],[0,2,4,6,8],[0,2,3,5,6,8]];
// muka dadu rata: n titik. no = tunjuk nombor pada setiap titik
const ds=(n,z=18,c='#e0262e',no=0)=>`<span class="ds" style="--z:${z};--c:${c}">${Array.from({length:9},(_,i)=>{const k=PP6[n].indexOf(i);return`<i class="${k<0?'':'t'}" ${no&&k>=0?`style="--l:${(.25+k*.28).toFixed(2)}s"`:''}>${no&&k>=0?`<b>${k+1}</b>`:''}</i>`}).join('')}</span>`;
// dadu 3D (kubus CSS) yang berguling dan berhenti pada muka n
const MR={1:[0,0],6:[0,180],3:[0,-90],4:[0,90],2:[-90,0],5:[90,0]},kub=(n,z=18,gl=0,c='#e0262e')=>`<span class="kub ${gl?'glg':''}" style="--z:${z}"><span style="--rx:${MR[n][0]}deg;--ry:${MR[n][1]}deg">${[1,2,3,4,5,6].map(i=>`<u class="k${i}">${ds(i,z,c)}</u>`).join('')}</span></span>`;
// petak a..b; p = kedudukan oren; nyala = senarai petak menyala
const ptH=(a,b,{p,lmp=0,nyala=[],butang=0,mata=0}={})=>{let h='';for(let n=a;n<=b;n++){const w=n<0?'hj':n>0?'br':'tg',E=butang?'button':'span';h+=`<${E} class="pt ${w}${Math.abs(n)%2?' gj':''}${nyala.includes(n)?' ny':''}${Math.abs(n)===mata?' hjg':''}" data-n="${n}" ${butang?`aria-label="Petak ${n<0?'hijau ':n>0?'biru ':'tengah '}${n?Math.abs(n):''}"`:''}><b>${n?Math.abs(n):''}</b>${p===n?`<i class="orn ${lmp?'lmp':''}">${fd('oren',8,8)}</i>`:''}</${E}>`}return h};
const ank=d=>`<svg viewBox="0 0 100 60" class="ank"><path d="${d>0?'M6 20h52V4l36 26-36 26V40H6z':'M94 20H42V4L6 30l36 26V40h52z'}"/></svg>`,gerakH=(d,w='')=>`<div class="grk ${d>0?'mj':'ud'} ${w}">${d<0?ank(d):''}<b>${d>0?'MAJU':'UNDUR'} ${Math.abs(d)}</b>${d>0?ank(d):''}</div>`;
const jlr=(o)=>`<div class="jlr">${ptH(0,10,o)}</div>`,mini=(p,d,st)=>`<div class="mn">${jlr({p:st?p+d:p,lmp:st,nyala:st?[p+d]:[]})}${gerakH(d)}</div>`;
const TG=[5,3,6].map(n=>st=>ds(n,19,'#e0262e',st?1:0)),KG=[()=>ds(4,18),null,()=>mini(3,2),()=>mini(7,-3),null];
const tanyaH=(o,{no='',dengar,st,soal}={})=>T.kuizH({...o,gq:TG[o.i](st!==undefined)},{no,titik:'',dengar,st,soal});
// langkah: garis petak 0 hingga 10
const langH=(o,{p=o.a,lmp=0,nyala=[],butang=0,dengar,soal,ok=''}={})=>`${soal||T.soalH(ok||o.q,dengar,(ok?'ok ':'')+'pop')}<div class="lgP">${gerakH(o.d,'pop')}${`<div class="jlr bsr">${ptH(0,10,{p,lmp,nyala,butang})}</div>`}</div>`;
// permainan dua pemain. D: {m: 5|10 petak, g: 'h'|'b', p, f: 'mula'|'baling'|'gulung'|'gerak'|'habis', n}
const mainH=(D,{dengar='',lmp=0,nyala=[],butang=''}={})=>{const pm=(k,t)=>`<div class="pmn ${k} ${D.g===k&&D.f!=='habis'?'gl':''}">${T.IKON.bintang?'':''}<b>${t}</b><small>${D.g===k&&D.f!=='habis'?'GILIRAN KAMU':'&nbsp;'}</small></div>`,W=D.g==='h'?'hijau':'biru';
 if(D.f==='mula')return`${T.soalH('Jom bermain! <em>Hijau</em> lawan <em>biru</em>.',dengar)}<div class="pmP"><button class="pmB" data-m="5"><b>PERMAINAN PENDEK</b><span>${ds(5,11)}</span><small>Sampai petak 5</small></button><button class="pmB" data-m="10"><b>PERMAINAN PENUH</b><span>${ds(6,11,'#2f7fe0')}</span><small>Sampai petak 10</small></button></div>`;
 const aj=D.f==='baling'?'Tekan <em>dadu</em>!':D.f==='gulung'?'Bilang titik dadu!':D.f==='gerak'?`Gerakkan oren <em>${D.n} petak</em> ke arah ${W}.`:`PEMAIN ${W.toUpperCase()} MENANG!`;
 return`${T.soalH(aj,D.f==='habis'?'':dengar,D.f==='habis'?'ok pop':'')}<div class="mnA">${pm('h','HIJAU')}${D.f==='habis'?`<div class="mnU">${butang}</div>`:`<button class="ddu ${D.f==='baling'?'aj':''}" aria-label="Baling dadu">${kub(D.n||5,15,D.f==='gulung')}</button>`}${pm('b','BIRU')}</div><div class="ppn ppn${D.m}">${ptH(-D.m,D.m,{p:D.p,lmp,nyala,butang:1,mata:D.m})}</div>`};
g.PAPAN={fd,ds,kub,ptH,gerakH,mini,TG,KG,tanyaH,langH,mainH}})(globalThis);
