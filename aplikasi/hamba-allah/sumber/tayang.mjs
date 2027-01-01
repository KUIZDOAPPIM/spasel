// Susunan versi MP4 (tayangan tanpa sentuhan): tiga soalan anggota badan dan lima soalan cabaran dengan lima saat berfikir. Dipakai oleh enjin/video.mjs.
import siar,{css as c} from '../../enjin/web/siar.mjs';import './gambar.js';import './papan.js';
export default X=>{const{klip,kuiz,seg,T,fr,penuh,P,pop,detik,hujanB}=siar(X),{APL,dur,bk,konfeti}=X;
const teka=n=>{const o=APL.kad.teka[n],lt=APL.langkah.find(q=>q.j==='kad'&&q.n===n).l,W=APL.klip[lt],pn=(ok,sb=-1,an=1)=>{let h=T.kadH({...o,q:ok?o.ok:o.q},{titik:`<b class="noC">CUBA TEKA ${n+1}</b>`,st:ok?o.j:undefined}).replace(/^<div class="soal[^"]*"/,q=>q.replace('"soal','"soal '+(ok?'ok ':'')+(an?'pop':'')));if(!an)h=h.replace(/naik/g,'');if(sb>=0){let i=-1;h=h.replace(/<button class="/g,m=>++i===sb?m+'sebut ':m)}return P(`<div class="tk cri tyg">${h}</div>`)};
 let t=.75+dur(o.sq);const S=[[o.sq,.75]],sp=o.sp.map(x=>{t+=.28;const a=t;S.push([x,a]);t+=dur(x);return[a,t]}),t0=t+.2,L=bk(t0+5),lap=[];let k=0;sp.forEach(([a,z],i)=>{lap.push(penuh(pn(0,-1,k===0),k,a),penuh(pn(0,i,0),a,z));k=z});lap.push(penuh(pn(0,-1,0),k,L),penuh(detik(5,'atM atK'),t0,L),penuh(T.tirai('buka'),0,.62));
 seg('teka'+(n+1),[[lt,fr(L),0]],'kuiz',{suara:S,kesan:[...o.p.map((_,i)=>['pop',.30+i*.15,.22]),...pop(t0,5)],lapis:lap});
 const a=dur('hebat'),b=dur(o.sa),M=bk(.35+a+.25+b+1.8);seg('tekaj'+(n+1),[[lt,fr(M),L%W]],'kuiz',{suara:[['hebat',.35],[o.sa,.60+a]],kesan:[['betul',.05,.6],['tepuk',.3,.6]],lapis:[penuh(pn(1),0,M),penuh(hujanB(34,27+n),0,M),penuh(konfeti(50,31+n),0,Math.min(M,4.1)),penuh(T.tirai('tutupT'),M-.5,M+.5)]})};
['buka','cerita','anggota'].forEach(i=>klip(i));[0,1,2].forEach(teka);['boleh','syukur','lukis'].forEach(i=>klip(i));klip('cabar','kuiz');[0,1,2,3,4].forEach(n=>kuiz(n));klip('tutup')};
export const css=c;
