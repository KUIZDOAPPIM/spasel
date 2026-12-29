// Rakam bingkai untuk satu episod (EP=22). Guna: EP=22 node rakam.mjs syot | gambar 5,20,35 | klip <mula> <tamat> <fps> <fail.mp4>
import {createRequire} from 'module';import {createServer} from 'http';import {readFile,mkdir,writeFile} from 'fs/promises';import {spawn,execSync} from 'child_process';import path from 'path';
const E=process.env.EP,AK=path.dirname(import.meta.dirname),D=`${AK}/ep${E}-src`,rq=createRequire(execSync('npm root -g').toString().trim()+'/');const {chromium}=rq('playwright');
const MT={'.html':'text/html','.js':'text/javascript','.ttf':'font/ttf','.json':'application/json','.jpg':'image/jpeg'};
const sv=createServer(async(q,a)=>{try{const p=path.join(AK,decodeURIComponent(q.url.split('?')[0]));if(!p.startsWith(AK))throw 0;const b=await readFile(p);a.writeHead(200,{'content-type':MT[path.extname(p)]||'application/octet-stream'});a.end(b)}catch{a.writeHead(404);a.end()}}).listen(0);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const pg=await b.newPage({viewport:{width:1080,height:1920}});
pg.on('console',m=>{const s=m.text();if(/error|warn/i.test(m.type())&&!/ReadPixels|404/.test(s))console.error(m.type(),s.slice(0,900))});pg.on('pageerror',e=>console.error('PAGEERR',e.message,e.stack?.slice(0,300)));
await pg.goto(`http://localhost:${sv.address().port}/enjin/index.html?ep=${E}`);await pg.waitForFunction('window.SEDIA',null,{timeout:90000}).catch(async e=>{console.error('TIDAK SIAP');await b.close();process.exit(1)});
const [mode,...a]=process.argv.slice(2);
const grab=(t,q)=>pg.evaluate(([t,q])=>{const i=lukis(t);return[document.getElementById('o').toDataURL('image/jpeg',q),i]},[t,q]);
if(mode==='syot')console.log(JSON.stringify(await pg.evaluate('({s:SYT,c:CAPT})')));
else if(mode==='gambar'){await mkdir(D+'/pratonton',{recursive:true});for(const t of a[0].split(',')){const s=Date.now();let u,i;try{[u,i]=await grab(+t,.9)}catch(e){console.log('RALAT',t,String(e.message).split('\n').slice(0,4).join(' | '));process.exitCode=0;continue}await writeFile(`${D}/pratonton/p_${t}.jpg`,Buffer.from(u.split(',')[1],'base64'));console.log(t,Date.now()-s+'ms',JSON.stringify(i))}}
else{const [t0,t1,fps,out]=[+a[0],+a[1],+a[2],a[3]];const n0=Math.round(t0*fps),n1=Math.round(t1*fps);const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',fps,'-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p','-r',fps,out],{stdio:['pipe','inherit','inherit']});
 for(let n=n0;n<n1;n++){const [u]=await grab(n/fps,.95);if(!ff.stdin.write(Buffer.from(u.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));if((n-n0)%50===0)console.log(`${n-n0}/${n1-n0}`)}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('SIAP',out)}
await b.close();sv.close();
