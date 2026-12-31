/* Dikongsi oleh aplikasi interaktif dan versi MP4: kad selawat, nama haiwan dan tema warna. */
(g=>{const T=g.TERAS;Object.assign(T.tema,{w:'#17806d',ikon:T.IKON.bunga});T.teks.dengar='Dengar';
const HW=[['si','SINGA','surai yang cantik','#c2410c'],['zi','ZIRAFAH','leher yang panjang','#b45309'],['ga','GAJAH','belalai yang istimewa','#1d62c9'],['ze','ZEBRA','belang hitam dan putih','#1f2937'],['mo','MONYET','pandai bergayut pada dahan pokok','#7a3fc0']];
// selawat: tulisan Arab berbaris penuh dan bacaan rumi; k = perkataan yang sedang dibaca
const SEL=[['اللَّهُمَّ','Allahumma'],['صَلِّ','solli'],['عَلَى','’ala'],['مُحَمَّدٍ','Muhammad.']],
kadSel=(k=-1,kls='')=>`<div class="kadS ${kls}"><div class="ar" lang="ar" dir="rtl">${SEL.map(([a],i)=>`<span class="${i===k?'kini':''}">${a}</span>`).join(' ')}</div><p>${SEL.map(([,b],i)=>`<span class="${i===k?'kini':''}">${b}</span>`).join(' ')}</p></div>`;
const namaH=([,n,u,w],s,mo)=>`<div class="nmH ${s?'':'pop'}" style="--w:${w}"><b>${n}</b>${s?`<span class="naik">${mo?'':'mempunyai '}${u}</span>`:''}</div>`;
g.PAPAN={HW,SEL,kadSel,namaH}})(globalThis);
