// ---------- situasi waktu makan: pilih tindakan yang beradab ----------
tanya(s){const o=A.tanya[s.n],K='tanya'+s.n,D=rakam(K),{simH}=window.PAPAN;let kunci=false;gelungK(s.l);sunyi=true;papan(`<div class="tk kzT tny">${media(simH(o,{no:'SITUASI '+(s.n+1),dengar:IK.dengar}))}</div>`);
 let{SL,tulis}=papanS();const B=[...PP.querySelectorAll('.pilihS button')],DT=PP.querySelector('.kd'),GQ=PP.querySelector('.gq'),terang=j=>B.forEach((q,i)=>q.classList.toggle('sebut',i===j));
 const selesai=()=>{D.siap=true;DT.innerHTML='';terang(-1);B.forEach((q,i)=>{q.disabled=true;q.style.animation='none';q.classList.remove('salah','goyang');q.classList.add(i===o.j?'betul':'pudar')});GQ.innerHTML=media(window.PAPAN.gk(o.f2,'bsr'));GQ.className='gq riang';tulis('ok',o.ok)};
 const baca=()=>{TG=[];DT.innerHTML='';terang(-1);if(D.siap)return cakap(o.sa);if(kunci)return;tulis('',o.q);cakap([o.sq,...o.sp.flatMap((x,i)=>[250,()=>terang(i),x]),()=>terang(-1)],()=>nanti(ajak,25000))};
 ulangi=()=>{if(!kunci)baca()};SL.querySelector('.dengar').onclick=()=>ulangi();if(D.siap){selesai();ajak();nanti(baca,700);return void nanti(()=>depanN(ix),1500)}
 B.forEach((q,i)=>q.onclick=()=>{if(D.siap||q.disabled||berjeda||kunci)return;TG=[];diam();terang(-1);kesan('klik',.6);D.cuba++;
  if(i===o.j){selesai();kesan('tepuk',.5);raikan(K,o.sa,()=>nanti(maju,1200))}
  else{kunci=true;q.disabled=true;q.style.animation='none';q.classList.add('salah','goyang');tulis('cuba',TX.cuba);kesan('salah',.5);nanti(()=>cakap('cubaN',()=>{kunci=false;tulis('',o.q);nanti(ajak,20000)}),350)}});
 nanti(baca,700);nanti(()=>depanN(ix),2500)},
// ---------- baca doa makan: dengar sambil tulisan menyala, kemudian murid membaca sendiri ----------
doaM(s){const K='doaM',D=rakam(K),{kadDoa}=window.PAPAN;let sibuk=false;gelungK(s.l);sunyi=true;papan(`<div class="tk slw"><div class="tmS">${kadDoa()}</div><div class="arahan"><p></p></div><div class="mnU"><button class="terus dua2" id="dD">${IK.dengar}<span>DENGAR DOA</span></button><button class="terus" id="dB">${IK.betul||''}<span>SUDAH BACA</span></button></div></div>`);
 const T=PP.querySelector('.tmS'),P=PP.querySelector('.arahan p'),bd=PP.querySelector('#dD'),bb=PP.querySelector('#dB'),kad=k=>{T.innerHTML=kadDoa(k)},tul=t=>P.textContent=t;
 const main=f=>{sibuk=true;cakap('doa',()=>{kad(-1);sibuk=false;f&&f()});const g=gl;A.masaDoa.forEach((t,i)=>nanti(()=>g===gl&&sibuk&&kad(i),t*1000))};
 const giliran=()=>{tul('Giliran kamu! Baca doa makan.');cakap('dw_1',()=>{bb.classList.add('gilir');nanti(ajak,40000)})};
 const mulaD=()=>{TG=[];sibuk=false;kad(-1);bb.classList.remove('gilir');if(D.siap){tul('Alhamdulillah! Kamu sudah membaca doa makan.');return cakap('dw_9')}tul('Dengar doa makan.');cakap('dw_0',()=>main(giliran))};
 bd.onclick=()=>{if(berjeda)return;kesan('klik',.5);TG=[];diam();kad(-1);tul('Dengar doa makan.');main(()=>{if(!D.siap){tul('Giliran kamu! Baca doa makan.');bb.classList.add('gilir')}nanti(ajak,40000)})};
 bb.onclick=()=>{if(berjeda||sibuk||D.siap)return;TG=[];diam();kad(-1);D.siap=true;bb.classList.remove('gilir');kesan('betul',.5);hujanB(20);tul('Alhamdulillah! Kamu sudah membaca doa makan.');raikan(K,'dw_9')};
 if(D.siap)ajak();ulangi=semulaK(K,D,mulaD);nanti(mulaD,700);nanti(()=>depanN(ix),2500)},
// ---------- rekod adab makan: murid menanda adab yang sudah diamalkan (pemerhatian guru, ibu bapa atau penjaga) ----------
rekod(s){const K='rekod',D=rakam(K),{rekH}=window.PAPAN;D.t=D.t||[0,0,0,0,0];gelungK(s.l);sunyi=true;papan(`<div class="tk rkT">${soalH('Adab yang sudah saya amalkan <em>hari ini</em>',IK.dengar)}${media(rekH(A.rekod,D.t))}</div>`);const SL=PP.querySelector('.soal'),B=[...PP.querySelectorAll('.rk')],baca=()=>{TG=[];cakap('rk_0',()=>nanti(ajak,40000))};
 B.forEach((b,i)=>b.onclick=()=>{if(berjeda)return;TG=[];diam();D.t[i]=D.t[i]?0:1;b.classList.toggle('ya',!!D.t[i]);b.setAttribute('aria-pressed',!!D.t[i]);b.style.animation='none';const n=D.t.reduce((a,c)=>a+c,0);if(D.t[i]){kesan('pop',.6,1+n*.1);if(n===5&&!D.siap){D.siap=true;kesan('tepuk',.6);hujanB(30);raikan(K,'rk_9')}else cakap(A.rekod[i][2],()=>nanti(ajak,40000))}else kesan('klik',.5)});
 ulangi=baca;SL.querySelector('.dengar').onclick=baca;ajak();nanti(baca,700);nanti(()=>depanN(ix),2500)},
