// node rakam.mjs gambar 5,20 <folder> | node rakam.mjs klip <bingkai0> <bingkai1> <fail.mp4>   (THREE = folder three/build)
import {createRequire} from 'module';import {createServer} from 'http';import {readFile,mkdir,writeFile} from 'fs/promises';import {spawn,execSync} from 'child_process';import path from 'path';
const D=import.meta.dirname,B=process.env.THREE||D+'/node_modules/three/build',{chromium}=createRequire(execSync('npm root -g').toString().trim()+'/')('playwright'),FPS=30;
const MT={'.html':'text/html','.js':'text/javascript','.json':'application/json','.woff2':'font/woff2'};
const sv=createServer(async(q,a)=>{try{const u=decodeURIComponent(q.url.split('?')[0]),r=u.startsWith('/three/')?B:D,p=path.join(r,u.replace('/three/','/'));if(!p.startsWith(r))throw 0;const b=await readFile(p);a.writeHead(200,{'content-type':MT[path.extname(p)]||'application/octet-stream'});a.end(b)}catch{a.writeHead(404);a.end()}}).listen(0);
const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']}),pg=await b.newPage({viewport:{width:1920,height:1080}});
pg.on('console',m=>{const s=m.text();if(/error|warn/i.test(m.type())&&!/ReadPixels|404/.test(s))console.error(m.type(),s.slice(0,600))});pg.on('pageerror',e=>console.error('PAGEERR',e.message,e.stack?.slice(0,300)));
await pg.goto(`http://localhost:${sv.address().port}/index.html`);await pg.waitForFunction('window.siap',null,{timeout:90000});
const[mode,...a]=process.argv.slice(2),grab=(t,q)=>pg.evaluate(([t,q])=>{const i=lukis(t);return[document.getElementById('o').toDataURL('image/jpeg',q),i]},[t,q]);
if(mode=='gambar'){await mkdir(a[1],{recursive:true});for(const t of a[0].split(',')){const s=Date.now(),[u,i]=await grab(+t,.9);await writeFile(`${a[1]}/p_${t.padStart(6,'0')}.jpg`,Buffer.from(u.split(',')[1],'base64'));console.log(t,Date.now()-s+'ms',JSON.stringify(i))}}
else{const[n0,n1]=[+a[0],+a[1]],ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-framerate',FPS,'-i','-','-c:v','libx264','-preset','veryfast','-crf','14','-pix_fmt','yuv420p','-r',FPS,a[2]],{stdio:['pipe','inherit','inherit']});
 for(let n=n0;n<n1;n++){const[u]=await grab(n/FPS,.94);if(!ff.stdin.write(Buffer.from(u.split(',')[1],'base64')))await new Promise(r=>ff.stdin.once('drain',r));if((n-n0)%60==0)console.log(`${n-n0}/${n1-n0}`)}
 ff.stdin.end();await new Promise(r=>ff.on('close',r));console.log('SIAP')}
await b.close();sv.close();
