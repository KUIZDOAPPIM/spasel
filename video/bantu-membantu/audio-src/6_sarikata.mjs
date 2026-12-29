// Sari kata daripada src/jadual.json -> output/subtitles_bahasa_melayu.srt  (node audio-src/6_sarikata.mjs)
import {readFile,writeFile,mkdir} from 'fs/promises';const D=import.meta.dirname+'/..',{klip}=JSON.parse(await readFile(D+'/src/jadual.json')),s=await readFile(D+'/src/components/paparan.js','utf8'),B=eval('('+s.match(/BAHAGI=(\{.*?\});/s)[1]+')');
const f=t=>{const m=Math.round(t*1000),p=(x,n=2)=>String(x).padStart(n,'0');return`${p(m/3600000|0)}:${p((m/60000|0)%60)}:${p((m/1000|0)%60)},${p(m%1000,3)}`};
const L=Object.entries(klip).sort((a,b)=>a[1].mula-b[1].mula),C=[];
L.forEach(([i,k],n)=>{const z=Math.min(k.tamat+.45,L[n+1]?.[1].mula-.05||1e9),b=B[i]||[k.teks];if(Array.isArray(b[0])){const m=k.kata[b[0].join(' ').split(' ').length][1]-.05;C.push([k.mula-.1,m,b[0]],[m,z,b[1]])}else C.push([k.mula-.1,z,b])});
await mkdir(D+'/output',{recursive:true});await writeFile(D+'/output/subtitles_bahasa_melayu.srt',C.map(([a,z,b],n)=>`${n+1}\n${f(a)} --> ${f(z)}\n${b.join('\n')}\n`).join('\n'));console.log(C.length,'sari kata');
