/* Dikongsi oleh aplikasi interaktif dan versi MP4: kad doa makan, kad gambar, soalan situasi dan tema warna. */
(g=>{const T=g.TERAS,G=g.GAMBAR;Object.assign(T.tema,{w:'#17806d',ikon:T.IKON.bunga});T.teks.dengar='Dengar';
// doa makan: tulisan Arab berbaris penuh dan bacaan rumi; k = perkataan yang sedang dibaca
const DOA=[['اللَّهُمَّ','Allahumma'],['بَارِكْ','barik'],['لَنَا','lana'],['فِيمَا','fima'],['رَزَقْتَنَا','razaqtana'],['وَقِنَا','waqina'],['عَذَابَ','‘azaba'],['النَّارِ','n-nar']],BR=[DOA.slice(0,5),DOA.slice(5)];
const brs=(j,k)=>{let n=0;return BR.map(L=>`<span class="brD">${L.map(q=>{const i=n++;return`<span class="${i===k?'kini':''}">${q[j]}</span>`}).join(j&&L.length===3?' ':' ')}</span>`).join('')};
const kadDoa=(k=-1,kls='')=>`<div class="kadS ${kls}"><div class="ar" lang="ar" dir="rtl">${brs(0,k)}</div><p>${brs(1,k).replace('</span> <span class="">n-nar','</span><span class="">n-nar').replace('</span> <span class="kini">n-nar','</span><span class="kini">n-nar')}</p></div>`;
const gk=(k,c='')=>`<img class="fk ${c}" src="${G[k][0]}" alt="" draggable="false">`;
const simH=(o,{no='',dengar,st,soal}={})=>T.kuizH({...o,gq:gk(o.f,'bsr')},{no,titik:'',dengar,st,soal});
// rekod adab: lima baris dengan bintang
const rekH=(AD,D)=>`<div class="rkB">${AD.map(([k,t],i)=>`<button class="naik rk ${D[i]?'ya':''}" data-i="${i}" style="--l:${(.15+i*.1).toFixed(2)}s" aria-pressed="${!!D[i]}">${gk(k)}<span>${t}</span><i>${T.IKON.bintang}</i></button>`).join('')}</div>`;
g.PAPAN={DOA,kadDoa,gk,simH,rekH}})(globalThis);
