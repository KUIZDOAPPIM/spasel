// Order of the MP4 version (watching only): the matching game is played on screen with time to think, then the five-second quiz. Used by enjin/video.mjs.
import siar,{css as c} from '../../enjin/web/siar.mjs';import './gambar.js';import './papan.js';
export default X=>{const{klip,kuiz,seg,T,fr,penuh,P,pop,detik,hujanB}=siar(X),{APL,dur,bk,konfeti}=X,{padanV}=globalThis.PAPAN;
const padan=()=>{const o=APL.padan[0],pn=q=>P(`<div class="tk pdn tyg">${padanV(o,q)}</div>`),S=[['pd_0',.75]],kes=[],lap=[];let a=bk(.75+dur('pd_0')+.5),done=[];lap.push(penuh(pn({mula:1}),0,a));
 for(const q of o.p){const t1=bk(a+.15+dur(q.sn)+.15),t2=bk(t1+3),t3=bk(t2+.1+dur(q.sy)+.7);S.push([q.sn,a+.15],[q.sy,t2+.25]);kes.push(['klik',a,.5],...pop(t1,3),['betul',t2,.55]);lap.push(penuh(pn({done:[...done],now:q.k}),a,t2),penuh(detik(3,'atM pdD'),t1,t2));done=[...done,q.k];lap.push(penuh(pn({done:[...done],hot:q.s}),t2,t3),penuh(hujanB(18,3+done.length),t2,Math.min(t3,t2+4.2)));a=t3}
 const z=bk(a+.2+dur('pd_9')+2.2);S.push(['pd_9',a+.25]);kes.push(['tepuk',a,.6]);lap.push(penuh(pn({done,soal:T.soalH(o.ok,'','ok pop')}),a,z),penuh(hujanB(34,9),a,a+4.4),penuh(konfeti(50,5),a,a+4.1),penuh(T.tirai('buka'),0,.62),penuh(T.tirai('tutupT'),z-.5,z+.5));seg('padan',[['shop',fr(z),0]],'kuiz',{suara:S,kesan:kes,lapis:lap})};
['open','chef','five','steps','speak','basket','words','match'].forEach(i=>klip(i));padan();klip('extra');klip('draw');klip('quiz','kuiz');[0,1,2,3].forEach(n=>kuiz(n));klip('speakall');klip('bye')};
export const css=c;
