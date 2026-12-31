// Susunan versi MP4 (tayangan tanpa sentuhan): lima arahan dengan gelang masa dan muzik yang semakin laju, kemudian kuiz lima saat. Dipakai oleh enjin/video.mjs.
import siar,{css as c} from '../../enjin/web/siar.mjs';import './papan.js';
export default X=>{const{klip,kuiz,seg,T,fr,penuh,P,detik,hujanB}=siar(X),{G,dur,bk,konfeti}=X,{arahH}=globalThis.PAPAN;
const LT={ar:'tA',bu:'tB',ha:'tH',ku:'tK'},U=['bu','ar','ku','ha','ar'],N=U.length,pn=o=>P(`<div class="tk arh tyg">${arahH({N,...o})}</div>`);
const arah=()=>{const S=[['x_0',.75]],kes=[],lap=[],laju=[[0,1]],a0=bk(.75+dur('x_0')+.7),R=[['latarP',fr(a0),0]];lap.push(penuh(pn({st:'sedia',teks:'BERSEDIA!'}),0,a0));let a=a0;
 U.forEach((k,n)=>{const m=bk(a+.25+dur('x_'+k)+.15),z=bk(m+5);S.push(['x_'+k,a+.25],['x_'+k,a+.25+dur('x_'+k)+2.6]);kes.push(['pop',a,.5],...[2,3,4].map(i=>['pop',m+i,.3]),['betul',z-.05,.42]);laju.push([a,1+.08*n]);lap.push(penuh(pn({k,n,st:'arah'}),a,m),penuh(pn({k,n,st:'buat',masa:detik(5,'')}),m,z));if(n)lap.push(penuh(hujanB(9,30+n),a,a+3));R.push([LT[k],fr(z)-fr(a),.8]);a=z});
 const z=bk(a+.4+dur('x_9')+2.4);S.push(['x_9',a+.4]);kes.push(['tepuk',a+.2,.6]);laju.push([a,1]);R.push(['pesta',fr(z)-fr(a),.4]);lap.push(penuh(pn({st:'tamat',n:N,teks:'WOW! HEBATNYA<br>PERGERAKAN KAMU!'}),a,z),penuh(hujanB(34,3),a,z),penuh(konfeti(50,5),a,Math.min(z,a+4.1)),penuh(T.tirai('buka'),0,.62),penuh(T.tirai('tutupT'),z-.5,z+.5));
 seg('arah',R,'laju',{suara:S,kesan:kes,lapis:lap});G.at(-1).laju=laju};
['buka','arnab','burung','harimau','kuda','cabaran'].forEach(i=>klip(i));arah();['aturan','langkah','main'].forEach(i=>klip(i));klip('cabar','kuiz');[0,1,2,3,4].forEach(n=>kuiz(n));klip('tutup')};
export const css=c+`.arh .arM .detik{animation:none}`;
