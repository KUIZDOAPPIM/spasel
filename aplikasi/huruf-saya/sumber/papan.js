/* Dikongsi oleh aplikasi interaktif dan versi MP4: kad huruf hijaiyah, padanan huruf dengan haiwan dan tema warna. */
(g=>{const T=g.TERAS;Object.assign(T.tema,{w:'#6a2fc0',ikon:T.IKON.bintang});
// kod, huruf Unicode, nama, haiwan, warna, gambar, petunjuk titik
const HR=[['alif','ا','ALIF','ARNAB','#d3202c','ar',''],['ba','ب','BA','BURUNG','#1d62c9','bu','SATU TITIK DI BAWAH'],['ta','ت','TA','TIKUS','#7a2fc4','ti','DUA TITIK DI ATAS']],
ar=(h,k='')=>`<span class="ar ${k}" lang="ar" dir="rtl">${h}</span>`,
kadHj=([,h,,,w],k='')=>`<span class="kadHj ${k}" style="--w:${w}">${ar(h)}</span>`,
samaH=([,h,n,,w],k='')=>`<span class="samaH ${k}" style="--w:${w}">${ar(h)}<i>=</i><b>${n}</b></span>`,
pasangH=([,h,,b,w],k='')=>`<div class="pasangH ${k}" style="--w:${w}">${ar(h)}<i><svg viewBox="0 0 60 30"><path d="M2 11h36V2l20 13-20 13v-9H2z"/></svg></i><b>${b}</b></div>`,
namaB=(t,w,k='pop')=>`<div class="nmB ${k}" style="--w:${w}"><b>${t}</b></div>`;
g.PAPAN={HR,ar,kadHj,samaH,pasangH,namaB}})(globalThis);
