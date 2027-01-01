// ---------- letak butang hijau (boleh disentuh) atau merah (tidak boleh disentuh) pada gambar ----------
butang(s){const K='butang',D=rakam(K),{butangH,BD}=window.PAPAN;let sibuk=false,nyanyi=0;D.n=D.n||0;gelungK(s.l);sunyi=true;papan('<div class="tk btg"></div>');const W=PP.querySelector('.btg');
 const lukis=(o={},a=0)=>{W.innerHTML=media(butangH(D.n,{dengar:IK.dengar,siap:D.n>=5,...o}));W.querySelector('.dengar').onclick=()=>ulangi();W.querySelectorAll('.bdP button').forEach(b=>b.onclick=()=>pilih(b))};
 const baca=()=>{TG=[];if(D.n>=5)return cakap('bt_9',()=>nanti(ajak,600));cakap([...(nyanyi++?[]:['bt_0',250]),'bt_'+BD[D.n][0]],()=>nanti(ajak,30000))};
 const pilih=b=>{if(berjeda||sibuk||D.n>=5||b.disabled)return;TG=[];diam();kesan('klik',.5);const q=BD[D.n],y=+b.dataset.y;sibuk=true;
  if(y===q[4]){const n=D.n++;lukis({ok:y?'Boleh disentuh.':'Tidak boleh disentuh.',baru:n,siap:false,pilih:y});W.querySelector('.bdN b').textContent=q[1].toUpperCase();W.querySelectorAll('.bdP button').forEach(x=>x.disabled=true);kesan('betul',.5);cakap('by_'+q[0],()=>nanti(()=>{sibuk=false;lukis();if(D.n>=5){D.siap=true;kesan('tepuk',.6);hujanB(30);return raikan(K,'bt_9')}baca()},250))}
  else{b.disabled=true;b.classList.add('salah','goyang');kesan('salah',.5);nanti(()=>cakap('cubaN',()=>{sibuk=false;nanti(ajak,20000)}),350)}};
 ulangi=()=>{if(sibuk)return;if(D.n>=5){D.n=0;nyanyi=0;lukis()}baca()};lukis();nanti(baca,700);nanti(()=>depanN(ix),2500)},
// ---------- enam situasi: pilih tindakan yang selamat ----------
tanya(s){const o=A.tanya[s.n],K='tanya'+s.n,D=rakam(K),{simH}=window.PAPAN;let kunci=false;gelungK(s.l);sunyi=true;papan(`<div class="tk kzT tny">${media(simH(o,{no:'SITUASI '+(s.n+1),dengar:IK.dengar}))}</div>`);
 let{SL,tulis}=papanS();const B=[...PP.querySelectorAll('.pilihS button')],DT=PP.querySelector('.kd'),GQ=PP.querySelector('.gq'),terang=j=>B.forEach((q,i)=>q.classList.toggle('sebut',i===j));
 const selesai=()=>{D.siap=true;DT.innerHTML='';terang(-1);B.forEach((q,i)=>{q.disabled=true;q.style.animation='none';q.classList.remove('salah','goyang');q.classList.add(i===o.j?'betul':'pudar')});GQ.innerHTML=media(window.PAPAN.ikP(o.f,1));GQ.className='gq riang';tulis('ok',o.ok)};
 const baca=()=>{TG=[];DT.innerHTML='';terang(-1);if(D.siap)return cakap(o.sa);if(kunci)return;tulis('',o.q);cakap([o.sq,...o.sp.flatMap((x,i)=>[250,()=>terang(i),x]),()=>terang(-1)],()=>nanti(ajak,25000))};
 ulangi=()=>{if(!kunci)baca()};SL.querySelector('.dengar').onclick=()=>ulangi();if(D.siap){selesai();ajak();nanti(baca,700);return void nanti(()=>depanN(ix),1500)}
 B.forEach((q,i)=>q.onclick=()=>{if(D.siap||q.disabled||berjeda||kunci)return;TG=[];diam();terang(-1);kesan('klik',.6);D.cuba++;
  if(i===o.j){selesai();kesan('tepuk',.5);raikan(K,o.sa,()=>nanti(maju,1200))}
  else{kunci=true;q.disabled=true;q.style.animation='none';q.classList.add('salah','goyang');tulis('cuba',TX.cuba);kesan('salah',.5);nanti(()=>cakap('cubaN',()=>{kunci=false;tulis('',o.q);nanti(ajak,20000)}),350)}});
 nanti(baca,700);nanti(()=>depanN(ix),2500)},
