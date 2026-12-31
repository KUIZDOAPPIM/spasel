// ---------- makanan kegemaran: pilih gambar, baca ayat ----------
suka(s){const K='suka',D=rakam(K),{sukaH}=window.PAPAN;let a=0;gelungK(s.l);papan('<div class="tk skM"></div>');const W=PP.querySelector('.skM');
 const lukis=m=>{W.innerHTML=media(sukaH({pil:D.pil??-1,dengar:IK.dengar,mula:m}));W.querySelector('.dengar').onclick=baca;W.querySelectorAll('.skG button').forEach(b=>b.onclick=()=>{if(berjeda)return;TG=[];D.pil=+b.dataset.i;kesan('pop',.6);lukis(0);cakap('t_'+window.PAPAN.SK[D.pil][0],()=>{if(!D.siap){D.siap=true;kesan('betul',.6);hujanB(20);bintang(K);nanti(()=>cakap('t_9',ajak),500)}else ajak()})})},
 baca=()=>{TG=[];cakap(D.pil===undefined?'t_0':'t_'+window.PAPAN.SK[D.pil][0],()=>nanti(ajak,20000))};void a;lukis(1);ulangi=baca;if(D.siap)ajak();nanti(baca,800);nanti(()=>depanN(ix),2500)},
// ---------- YA atau TIDAK: lima saat berfikir, kemudian tekan butang ----------
yt(s){const o=A.yt[s.n],K='yt'+s.n,D=rakam(K),{ytH}=window.PAPAN;let kunci=false;gelungK(s.l);sunyi=true;papan(`<div class="tk kzT ytT">${ytH(o,{no:`${TX.soalan} ${s.n+1}/${s.N}`,titik:titikH('yt',s.n,s.N),dengar:IK.dengar})}</div>`);
 const{SL,tulis}=papanS(),B=[...PP.querySelectorAll('.pilihS button')],DT=PP.querySelector('.kd'),GM=PP.querySelector('.ytG');
 const selesai=()=>{D.siap=true;DT.innerHTML='';B.forEach((q,i)=>{q.disabled=true;q.style.animation='none';q.classList.remove('salah','goyang');q.classList.add(i===o.j?'betul':'pudar')});GM.className='ytG riang';tulis('ok',o.ok);PP.querySelector('.titik').outerHTML=titikH('yt',s.n,s.N);gelungK('riang');sunyi=true};
 const baca=()=>{TG=[];DT.innerHTML='';if(D.siap)return cakap(o.sa);if(kunci)return;tulis('',o.q);cakap(o.sq,()=>{detik(DT,5,()=>{DT.innerHTML='';tulis('',o.q,'Tekan YA atau TIDAK.')});nanti(ajak,25000)})};
 ulangi=()=>{if(!kunci)baca()};SL.querySelector('.dengar').onclick=()=>ulangi();if(D.siap){selesai();ajak();nanti(baca,700);return void nanti(()=>depanN(ix),1500)}
 B.forEach((q,i)=>q.onclick=()=>{if(D.siap||q.disabled||berjeda||kunci)return;TG=[];diam();kesan('klik',.6);DT.innerHTML='';D.cuba++;
  if(i===o.j){selesai();kesan('tepuk',.5);raikan(K,[A.puji,250,o.sa],()=>maju())}
  else{kunci=true;q.disabled=true;q.style.animation='none';q.classList.add('salah','goyang');tulis('cuba',TX.cuba);kesan('salah',.5);nanti(()=>cakap('cubaN',()=>{kunci=false;tulis('',o.q);nanti(ajak,20000)}),350)}});
 nanti(baca,700);nanti(()=>pramuat('riang'),2200)},
// ---------- cipta resipi: pilih bahan, pilih nama, masukkan bahan, susun langkah, lihat hasil ----------
resipi(s){const K='resipi',D=rakam(K),{resipiH,RS}=window.PAPAN,acak=()=>{const a=[0,1,2,3];do for(let i=3;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}while(a.every((x,i)=>x===i));return a},baharuR=()=>Object.assign(D,{l:1,ph:[],r:-1,dlm:[],su:0,ac:acak()});if(!D.l)baharuR();
 papan('<div class="tk rsp"></div>');const W=PP.querySelector('.rsp'),TB=(t,id,x='')=>`<button class="terus ${x}" id="${id}">${t}</button>`;
 const baca=()=>{TG=[];cakap(D.l===5?['rn_'+RS[D.r][0],'r_9']:'r_'+D.l,()=>nanti(ajak,40000))};
 const pindah=l=>{D.l=l;gelungK(l===5?'h'+RS[D.r][0]:s.l);lukis(1);nanti(baca,l===5?600:350)};
 const lukis=(m=0)=>{sunyi=true;W.className='tk rsp l'+D.l;const bt=D.l===1?`<div class="rsT">${TB('SETERUSNYA'+IK.kanan,'rT',D.ph.length<3?'mati':'')}</div>`:D.l===5?`<div class="rsT">${TB('CIPTA RESIPI LAIN','rU','dua2')}${TB('SETERUSNYA'+IK.kanan,'rT')}</div>`:D.l<5&&D.l>1?`<div class="rsT blk">${TB(IK.kiri+'BALIK','rB','dua2')}</div>`:'';W.innerHTML=media(resipiH({...D,dengar:IK.dengar,butang:bt,mula:m}));
  const q=x=>W.querySelector(x),qa=x=>[...W.querySelectorAll(x)];if(q('.dengar'))q('.dengar').onclick=baca;
  if(D.l===1){qa('.bhn').forEach(b=>b.onclick=()=>{if(berjeda)return;TG=[];const k=b.dataset.k,i=D.ph.indexOf(k);if(i>=0)D.ph.splice(i,1);else if(D.ph.length<5)D.ph.push(k);else return void(jalanK(b,'goyang'),kesan('salah',.4),cakap('r_1'));kesan('pop',.6,1+.08*D.ph.length);i<0?cakap('n_'+k):diam();lukis()});q('#rT').disabled=D.ph.length<3;q('#rT').onclick=()=>{if(berjeda||D.ph.length<3)return;kesan('klik',.6);diam();TG=[];pindah(2)}}
  if(D.l===2)qa('.rsN button').forEach(b=>b.onclick=()=>{if(berjeda||b.disabled)return;TG=[];D.r=+b.dataset.r;D.dlm=[];D.su=0;kesan('betul',.5);lukis();qa('.rsN button').forEach(x=>x.disabled=true);cakap('rn_'+RS[D.r][0],()=>nanti(()=>pindah(3),250))});
  if(D.l===3)qa('.bhn').forEach(b=>b.onclick=()=>{if(berjeda||D.dlm.includes(b.dataset.k))return;TG=[];D.dlm.push(b.dataset.k);kesan('pop',.7,1+.1*D.dlm.length);lukis();const habis=D.dlm.length===D.ph.length;cakap('n_'+b.dataset.k,()=>{if(habis)pindah(4)})});
  if(D.l===4)qa('.rsL button').forEach(b=>b.onclick=()=>{const i=+b.dataset.i;if(berjeda||i<D.su)return;TG=[];if(i===D.su){D.su++;kesan('betul',.45,1+.08*i);lukis();const habis=D.su===4;cakap('rl_'+RS[D.r][0]+(i+1),()=>{if(habis)nanti(()=>{pindah(5);const b1=!D.siap;D.siap=true;kesan('tepuk',.6);konfeti(50);hujanB(30);if(b1)bintang(K);nanti(ajak,5000)},300)})}else{jalanK(b,'goyang');kesan('salah',.5);cakap('r_5')}});
  if(D.l===5){q('#rU').onclick=()=>{if(berjeda)return;kesan('klik',.6);diam();TG=[];baharuR();pindah(1)};q('#rT').onclick=()=>{if(berjeda)return;kesan('klik',.6);maju()}}
  if(q('#rB'))q('#rB').onclick=()=>{if(berjeda)return;kesan('klik',.5);diam();TG=[];if(D.l===3)D.dlm=[];if(D.l===4){D.su=0;D.dlm=[]}pindah(D.l-1)}};
 ulangi=()=>{diam();TG=[];baharuR();pindah(1)};gelungK(D.l===5?'h'+RS[D.r][0]:s.l);lukis(1);if(D.siap)ajak();nanti(baca,800);nanti(()=>depanN(ix),2500)},
