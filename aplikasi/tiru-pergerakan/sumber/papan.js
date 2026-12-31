// Papan khas aplikasi ini (dikongsi pemain HTML dan versi MP4): empat kad haiwan, arahan besar dan gelang masa.
(()=>{const HW=[['ar','ARNAB','LOMPAT SEPERTI ARNAB!','#e0457b','tA'],['bu','BURUNG','TERBANG SEPERTI BURUNG!','#1f7fe0','tB'],['ha','HARIMAU','BERLARI SEPERTI HARIMAU!','#d9650f','tH'],['ku','KUDA','MENCONGKLANG SEPERTI KUDA!','#8a4a1e','tK']];
const G=()=>globalThis.GAMBAR||{},gb=k=>{const g=G()['k'+k];return g?`<img src="${g[0]}" alt="" draggable="false">`:''};
// k: haiwan semasa; st: 'sedia' | 'arah' | 'buat' | 'tamat'; n/N: giliran
const arahH=({k,st='arah',n=0,N=6,teks='',masa=''}={})=>{const q=HW.find(x=>x[0]===k);return`<div class="arT ${st} ${st==='buat'?'':'pop'}" style="--w:${q?q[3]:'#1f7a3c'}">${teks||(q?q[2]:'')}</div><div class="arM">${masa}</div><div class="arK">${HW.map(x=>`<div class="arC ${x[0]===k?'kini':''}" style="--w:${x[3]}">${gb(x[0])}<b>${x[1]}</b></div>`).join('')}</div><div class="arG">${Array.from({length:N},(_,i)=>`<i class="${i<n?'b':i===n&&st!=='sedia'?'k':''}"></i>`).join('')}</div>`};
const L=[[2,'LUTUT'],[1,'']];void L;
globalThis.PAPAN={HW,arahH}})();
