// Order of the MP4 version (watching only): six picture situations and five quiz questions, each with five seconds to raise a card or think. Used by enjin/video.mjs.
import siar,{css as c} from '../../enjin/web/siar.mjs';import './papan.js';
export default X=>{const{klip,kuiz,seg,T,fr,penuh,P,pop,detik,hujanB}=siar(X),{APL,dur,bk,konfeti}=X,{ynH}=globalThis.PAPAN;
const yesno=n=>{const o=APL.yesno[n],lt=APL.langkah.find(q=>q.j==='yesno'&&q.n===n).l,W=APL.klip[lt],pn=(ok,an=1)=>P(`<div class="tk ynT tyg">${ynH(o,{no:'PICTURE '+(n+1)+' OF '+APL.yesno.length,an:an&&!ok,st:ok?o.j:undefined,soal:T.soalH(ok?o.ok:o.q,'',(ok?'ok '+(o.j?'':'tak '):'')+(an?'pop':''))})}</div>`);
 let t=.75;const S=[];if(!n){S.push(['yn_0',t]);t+=dur('yn_0')+.35}S.push([o.sq,t]);t+=dur(o.sq);const t0=t+.3,L=bk(t0+5);
 seg('yesno'+(n+1),[[lt,fr(L),0]],'kuiz',{suara:S,kesan:[['pop',.3,.22],['pop',.45,.22],...pop(t0,5)],lapis:[penuh(pn(0),0,L),penuh(detik(5,'atM ynD'),t0,L),penuh(T.tirai('buka'),0,.62)]});
 const b=dur(o.sa),M=bk(.5+b+2.4);seg('yesnoj'+(n+1),[[lt,fr(M),L%W]],'kuiz',{suara:[[o.sa,.5]],kesan:[['betul',.05,.6],['tepuk',.3,.6]],lapis:[penuh(pn(1),0,M),penuh(hujanB(34,27+n),0,M),penuh(konfeti(50,31+n),0,Math.min(M,4.1)),penuh(T.tirai('tutupT'),M-.5,M+.5)]})};
['open','safe','unsafe','moves'].forEach(i=>klip(i));klip('rap','diam');klip('cards');[0,1,2,3,4,5].forEach(yesno);klip('tell');klip('quiz','kuiz');[0,1,2,3,4].forEach(n=>kuiz(n));klip('bye')};
export const css=c;
