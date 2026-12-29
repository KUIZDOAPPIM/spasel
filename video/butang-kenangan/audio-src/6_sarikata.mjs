// Sari kata daripada src/jadual.json -> output/sari_kata_bahasa_melayu.srt  (node audio-src/6_sarikata.mjs)
import {readFile,writeFile,mkdir} from 'fs/promises';const D=import.meta.dirname+'/..',{klip}=JSON.parse(await readFile(D+'/src/jadual.json')),s=await readFile(D+'/src/components/Ui.jsx','utf8'),P=eval('('+s.match(/PECAH=(\{.*?\});/s)[1]+')');
const f=t=>{const m=Math.round(Math.max(0,t)*1000),p=(x,n=2)=>String(x).padStart(n,'0');return`${p(m/3600000|0)}:${p((m/60000|0)%60)}:${p((m/1000|0)%60)},${p(m%1000,3)}`};
const L=Object.entries(klip).sort((a,b)=>a[1].mula-b[1].mula),nama=i=>/^(kecil|besar)_/.test(i)?[(i[0]==='k'?'Huruf kecil ':'Huruf besar ')+i.split('_')[1]]:P[i]||[klip[i].teks];
await mkdir(D+'/output',{recursive:true});await writeFile(D+'/output/sari_kata_bahasa_melayu.srt',L.map(([i,k],n)=>`${n+1}\n${f(k.mula-.1)} --> ${f(Math.min(k.tamat+(/_/.test(i)?1.4:.45),(L[n+1]?.[1].mula??1e9)-.12))}\n${nama(i).join('\n')}\n`).join('\n'));console.log(L.length,'sari kata');
