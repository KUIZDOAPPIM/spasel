// ---------- picture situations: raise the Yes card or the No card, then learn what to say or do ----------
yesno(s){const o=A.yesno[s.n],K='yesno'+s.n,D=rakam(K),{ynH}=window.PAPAN;let kunci=false;gelungK(s.l);sunyi=true;papan(`<div class="tk ynT">${media(ynH(o,{no:'PICTURE '+(s.n+1)+' OF '+A.yesno.length,dengar:IK.dengar}))}</div>`);
 const{SL,tulis}=papanS(),B=[...PP.querySelectorAll('.pilihS button')],DT=PP.querySelector('.kd');
 const selesai=()=>{D.siap=true;DT.innerHTML='';B.forEach(q=>{q.disabled=true;q.style.animation='none';q.classList.remove('salah','goyang','naik');q.classList.add(+q.dataset.y===o.j?'betul':'pudar')});tulis(o.j?'ok':'ok tak',o.ok)};
 const baca=()=>{TG=[];DT.innerHTML='';if(D.siap)return cakap(o.sa);if(kunci)return;tulis('',o.q);cakap([...(s.n?[]:['yn_0',300]),o.sq],()=>nanti(ajak,25000))};
 ulangi=()=>{if(!kunci)baca()};SL.querySelector('.dengar').onclick=()=>ulangi();if(D.siap){selesai();ajak();nanti(baca,700);return void nanti(()=>depanN(ix),1500)}
 B.forEach(q=>q.onclick=()=>{if(D.siap||q.disabled||berjeda||kunci)return;TG=[];diam();kesan('klik',.6);D.cuba++;
  if(+q.dataset.y===o.j){selesai();kesan('tepuk',.5);raikan(K,o.sa,()=>nanti(maju,1400))}
  else{kunci=true;q.disabled=true;q.style.animation='none';q.classList.remove('naik');q.classList.add('salah','goyang');tulis('cuba',TX.cuba);kesan('salah',.5);nanti(()=>cakap('cubaN',()=>{kunci=false;tulis('',o.q);nanti(ajak,20000)}),350)}});
 nanti(baca,700);nanti(()=>depanN(ix),2500)},
