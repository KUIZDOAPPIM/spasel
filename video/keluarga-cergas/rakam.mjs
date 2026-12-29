// Rakam bingkai. Guna: node rakam.mjs gambar 5,20,35  |  node rakam.mjs langit fajar,pagi  |  node rakam.mjs klip <mula> <tamat> <fps> <fail.mp4>
import {createRequire} from 'module';import {createServer} from 'http';import {readFile,mkdir,writeFile} from 'fs/promises';import {spawn,execSync} from 'child_process';import path from 'path';
const D=import.meta.dirname,rq=createRequire(execSync('npm root -g').toString().trim()+'/');const {chromium}=rq('playwright');
const MT={'.html':'text/html','.js':'text/javascript','.ttf':'font/ttf','.json':'application/json','.jpg':'image/jpeg'};
const sv=createServer(async(q,a)=>{try{const p=path.join(D,decodeURIComponent(q.url.split('?')[0]));if(!p.startsWith(D))throw 0;const b=await readFile(p);a.writeHead(200,{'content-type':MT[path.extname(p)]||'application/octet-stream'});a.end(b)}catch{a.writeHead(404);a.end()}}).listen(0);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1920,height:1080}});
pg.on('console',m=>{const s=m.text();if(/error|warn/i.test(m.type())&&!/ReadPixels|404/.test(s))console.error(m.type(),s.slice(0,900))});pg.on('pageerror',e=>{console.error('PAGEERR',e.message,e.stack?.slice(0,300));process.exit(1)});
await pg.goto(`http://localhost:${sv.address().port}/${(process.env.HAL||'index.html')}`);await pg.waitForFunction('window.siap',null,{timeout:90000});
const [mode,...a]=process.argv.slice(2);
const grab=(t,q)=>pg.evaluate(([t,q])=>{const i=lukis(t);return[document.getElementById('o').toDataURL('image/jpeg',q),i]},[t,q]);
if(mode==='langit'){await mkdir(D+'/public/langit',{recursive:true});for(const n of a[0].split(',')){const s=Date.now(),u=await pg.evaluate(n=>bakar(n),n);await writeFile(`${D}/public/langit/${n}.jpg`,Buffer.from(u.split(',')[1],'base64'));console.log(n,Date.now()-s+'ms')}}
else if(mode==='gambar'){await mkdir(D+'/pratonton',{recursive:true});for(const t of a[0].split(',')){const s=Date.now(),[u,i]=await grab(+t,.9);await writeFile(`${D}/pratonton/p_${t}.jpg`,Buffer.from(u.split(',')[1],'base64'));console.log(t,Date.now()-s+'ms',JSON.stringify(i))}}
else{const [t0,t1,fps,out]=[+a[0],+a[1],+a[2],a[3]];const n0=Math.round(t0*fps),n1=Math.round(t1*fps);const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',fps,'-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p','-r',fps,out],{stdio:['pipe','inherit','inherit']});
 for(let n=n0;n<n1;n++){const [u]=await grab(n/fps,.95);if(!ff.stdin.write(Buffer.from(u.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));if((n-n0)%50===0)console.log(`${n-n0}/${n1-n0}`)}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('SIAP',out)}
await b.close();sv.close();
