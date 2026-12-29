// Thumbnail 16:9: HAL=thumbnail.html node rakam.mjs gambar 0 -> pratonton/p_0.jpg
import {T,U} from './components/bina.js';import {sediaLangit} from './components/langit.js';
const W=1920,H=1080,r=new T.WebGLRenderer({antialias:true,preserveDrawingBuffer:true});r.setSize(W,H);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.NeutralToneMapping;await sediaLangit(r,['suria']);
const {set,pentas,sorok,org,letak,cekup,V3,diam,G,kaunter,meja}=await import('./scenes/pentas.js');const P=await import('./components/paparan.js');const g=document.getElementById('o').getContext('2d');P.guna(g);const cam=new T.PerspectiveCamera(33,W/H,.2,900);
window.lukis=t=>{sorok();pentas('dapur');U.t.value=1;kaunter();meja({semua:1});const z=4.6;
 org('ayah',t,{...diam(t,2),x:-3.45,z,ry:.18,senyum:1,buka:.6,L:G.pinggang(-1),R:G.buka(1)},{kelip:0});
 letak('ikan',2.72,2.05,z+1.0,-.1,1.05,.1,.12);org('ibu',t,{...diam(t,1),x:2.75,z,ry:-.12,senyum:1,buka:.45,L:cekup(-1,V3(2.38,2.0,z+.95),{tapak:[.3,1,0]}),R:cekup(1,V3(3.08,2.05,z+.95),{tapak:[-.3,1,0]})},{kelip:0});
 org('nabila',t,{...diam(t,3),x:-1.35,z:z+.7,ry:.05,senyum:1,buka:.75,kening:.5,L:G.sorak(-1,t,.24),R:G.sorak(1,t,.24)},{kelip:0});
 letak('susu',.95,1.72,z+1.42,0,.9);org('nasri',t,{...diam(t,4),x:.70,z:z+.7,ry:-.05,senyum:1,buka:.55,kening:.4,L:cekup(-1,V3(.74,1.92,z+1.36)),R:cekup(1,V3(1.16,1.92,z+1.36))},{kelip:0});
 cam.position.set(0,2.9,16.2);cam.lookAt(0,3.62,3);cam.updateProjectionMatrix();cam.updateMatrixWorld();const s=set.dapur;s.waktu('suria',cam,r,{f:.0001,sh:[0,1,1,14],hi:.95,si:.8});s.hemi.groundColor.set(0xf1e2cf);r.render(s,cam);g.drawImage(r.domElement,0,0);
 const L=(x,y,rot,f)=>{g.save();g.translate(x,y);g.rotate(rot);f();g.restore()};
 L(960,190,-.012,()=>{P.bayang(()=>P.pil(-900,-150,1800,300,84,'#0f8f7a','#fff',13),36,14);const q=g.createLinearGradient(0,-140,0,140);q.addColorStop(0,'#19b79c');q.addColorStop(1,'#0b7f6d');P.pil(-900,-150,1800,300,84,q);P.jahit(-876,-126,1752,252,66);P.teks('BANTU-MEMBANTU',0,-52,142,{f:'#ffe12e',st:'#06493f',lw:.14});P.teks('DI DAPUR',0,82,118,{f:'#fff',st:'#06493f',lw:.14})});
 L(330,985,0,()=>{P.bayang(()=>P.pil(-300,-62,600,124,58,'#ffc21f','#fff',10),24,9);P.teks('BM TAHUN 3 KSSR',0,8,70,{f:'#5a2200',st:null})});
 L(1560,985,0,()=>{P.bayang(()=>P.pil(-330,-62,660,124,58,'#fff','#d6141f',10),24,9);P.teks('CIKGU SYAZONE',0,8,76,{f:'#b30f1a',st:null})});return 0};window.siap=1;
