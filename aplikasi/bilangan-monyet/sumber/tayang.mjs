// Susunan versi MP4 (tayangan tanpa sentuhan): masa untuk berfikir sudah dimasukkan, kemudian jawapan ditunjukkan. Dipakai oleh enjin/video.mjs.
import './gambar.js';import './papan.js';
export default ({APL,G,V,dur,bk,FP,konfeti})=>{const {pers}=globalThis.PAPAN,fr=x=>Math.round(x*FP),akhirId=APL.seg.at(-1).f;
const penuh=(html,a,z)=>({a,z,html,kekal:1}),P=h=>`<div id="papan" class="ada">${h}</div>`,BT='<svg viewBox="0 0 24 24"><path d="m12 1.800 3.100 6.500 7.100.9-5.200 4.900 1.300 7.100L12 17.700l-6.300 3.500L7 14.100 1.800 9.200l7.100-.9z"/></svg>';
const klip=(i,mz='cerita')=>{const s=APL.seg.find(q=>q.f===i+'.mp4'),akhir=s.f===akhirId;G.push({id:i,n:V[i]+(akhir?36:0),klip:i,asal:V[i],lapis:s.lapis,sari:s.sari||[],cakap:s.cakap||[],muzik:mz,suara:[],kesan:[],akhir})};
const seg=(id,rantai,muzik,o)=>{const n=rantai.reduce((a,q)=>a+q[1],0);G.push({id,n,rantai,muzik,lapis:[],sari:[],suara:[],kesan:[],...o,cakap:(o.suara||[]).map(([i,t])=>[t,t+dur(i)])})};
const detik=(n,k)=>`<div class="detik ${k}"><svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="50"/><circle cx="60" cy="60" r="50" class="lari" style="animation-duration:${n}s"/></svg>${Array.from({length:n},(_,i)=>`<b class="ang" style="animation-delay:${i}s">${n-i}</b>`).join('')}</div>`,pop=(t,n,g=.3)=>Array.from({length:n},(_,i)=>['pop',t+i,g]);
const hujanB=(n,b)=>{let s=b*7919+5,o='';const r=()=>(s=(s*16807)%2147483647)/2147483647;for(let i=0;i<n;i++)o+=`<i class="bintangJ" style="left:${(r()*96).toFixed(1)}%;font-size:${(1.6+r()*2.4).toFixed(2)}em;color:${['#ffc928','#ff8a2a','#fff3b0'][i%3]};--dx:${((r()-.5)*6).toFixed(1)}em;--r:${((r()-.5)*700).toFixed(0)}deg;--t:${(2+r()*1.5).toFixed(2)}s;--l:${(r()*.7).toFixed(2)}s">${BT}</i>`;return`<div id="hiasan">${o}</div>`};
const skor=(ok,k='')=>`<div class="skor ${k}"><b>Cabaran</b><span class="titik"><i class="${ok?'b':'k'}"></i></span><span>Markah: <u>${ok?1:0}</u> / 1</span></div>`,soal=(k,t,u='',an=1)=>`<div class="soal ${k} ${an?'pop':''}"><div class="tx"><p>${t}</p>${u?`<small>${u}</small>`:''}</div></div>`;
['buka','kenal','cerita'].forEach(i=>klip(i));
// ---------- lima saat untuk berfikir: 3 – 2 = ? ----------
{const L=bk(5.5);seg('fikir',[['fikir',fr(L),0]],'cerita',{kesan:pop(.3,5),lapis:[penuh(`<div class="bwP">${pers([3,'–',2,'=','?'],{tanya:'Berapakah monyet yang tinggal?'})}</div>`,0,L),penuh(detik(5,'atM'),.3,5.3)]})}
klip('kira');klip('lagu','senyap');klip('boneka');klip('cabaran','kuiz');
// ---------- cabaran: 5 – 2, tiga pilihan jawapan, lima saat ----------
const o=APL.kuiz[0],pn=(ok,T,u)=>P(`<div class="tk kzT tyg">${T}<div class="tghK">${skor(ok,ok?'':'naik')}</div><div class="pilihS">${o.p.map((x,i)=>`<button class="${ok?(i===o.j?'betul':'pudar'):'naik'}" style="--l:${.2+i*.25}s;--w:${['#d92546','#2374e1','#c25a00'][i]}"><b>${'ABC'[i]}</b><span>${x}</span></button>`).join('')}</div></div>`);
{const M=5,t0=1.3,L=bk(t0+M);seg('soalan',[['kuiz',fr(L),0]],'kuiz',{kesan:[...[0,1,2].map(i=>['pop',.25+i*.25,.25]),...pop(t0,M)],lapis:[penuh(pn(0,soal('','Di atas pokok ada <em>LIMA</em> ekor monyet. <em>DUA</em> ekor turun bermain. Berapakah monyet yang masih tinggal?')),0,L),penuh(detik(M,'atM bwS'),t0,L)]})}
klip('semak','kuiz');
{const a=dur('hebat'),b=dur(`j_${o.a}${o.b}`),L=bk(.35+a+.3+b+1.5);seg('jawapan',[['kuiz',fr(L),.3]],'kuiz',{suara:[['hebat',.35],[`j_${o.a}${o.b}`,.65+a]],kesan:[['betul',.05,.6],['tepuk',.3,.6]],lapis:[penuh(pn(1,soal('ok','HEBAT! JAWAPAN BETUL!',`${o.a} – ${o.b} = ${o.a-o.b}`)),0,L),penuh(hujanB(34,7),0,L),penuh(konfeti(50,11),0,Math.min(L,4.1))]})}
klip('tutup')};
export const css=`.detik .ang{opacity:0;animation:angka2 1s linear forwards}@keyframes angka2{0%{opacity:1;transform:scale(1.3)}20%{transform:scale(1)}98%{opacity:1;transform:scale(1)}100%{opacity:0}}
.tyg .soal{padding-left:2.8em!important;padding-right:2.8em!important}.detik.atM{z-index:3}.detik.bwS{top:12.6em;right:1.6em}.tyg.kzT .soal{max-width:72em}`;
