// Keadaan, bunyi, kanvas dan alat UI
const $=i=>document.getElementById(i),esc=t=>String(t).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const kocok=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a},had=(v,a,b)=>Math.max(a,Math.min(b,v)),tunggu=s=>new Promise(r=>setTimeout(r,s*1000));
const KUNCI='kelas-selamat-v1';
const baru=()=>({nama:'',kelas:'',tahun:1,p:'L',mula:false,xp:0,misi:{},guru:['','','','',''],peraturan:[],ikrar:false,jadual:[[],[],[],[]],matlamat:[],nilai:[0,0,0,0,0],rasa:-1,kutip:[],x:700,y:1290,bisu:false});
let S=baru();
function baca(){try{return JSON.parse(localStorage.getItem(KUNCI))}catch(e){return null}}
function simpan(){try{localStorage.setItem(KUNCI,JSON.stringify(S))}catch(e){}window.claude?.hot?.snapshot?.(()=>S)}
const besar=()=>S.tahun>3, wira=()=>S.p=='P'?{p:'P',baju:'#1fb8c9',kain:'#1fb8c9',tudung:'#ff4f8b',beg:'#ffd23f',kulit:'#f4c090'}:{p:'L',baju:'#ffd23f',kain:'#2f5fd0',beg:'#ff3048',kulit:'#eeb585',rambut:'#2c1a14'};
const GB={p:'L',dewasa:1,baju:'#3b5bdb',kain:'#241338',songkok:1,misai:1,tali:'#ff3048',kulit:'#dba577',rambut:'#5b5364'};

// suara & bunyi
let AC=null,suaraKini=null,muzikT=0;
function audio(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){}}AC?.state=='suspended'&&AC.resume();return AC}
function nada(f,t=.12,j='triangle',v=.16,l=0){const a=audio();if(!a||S.bisu)return;const o=a.createOscillator(),g=a.createGain(),m=a.currentTime+l;o.type=j;o.frequency.value=f;g.gain.setValueAtTime(0,m);g.gain.linearRampToValueAtTime(v,m+.012);g.gain.exponentialRampToValueAtTime(.0008,m+t);o.connect(g).connect(a.destination);o.start(m);o.stop(m+t+.03)}
const sfx={klik:()=>nada(620,.07),ok:()=>[659,784,1047].forEach((f,i)=>nada(f,.2,'triangle',.18,i*.08)),no:()=>{nada(220,.2,'sawtooth',.07);nada(175,.28,'sawtooth',.07,.12)},kutip:()=>{nada(988,.09,'square',.06);nada(1319,.2,'square',.06,.07)},pukul:()=>{nada(150,.2,'square',.12);nada(90,.25,'sawtooth',.1,.04)},lepas:()=>{nada(900,.1,'sine',.1);nada(500,.14,'sine',.1,.05)},menang:()=>[523,659,784,1047,784,1047,1319].forEach((f,i)=>nada(f,.32,'triangle',.18,i*.11))};
function diam(){if(suaraKini){const s=suaraKini;suaraKini=null;s.a.pause();s.r()}}
function suara(id){ // selesai apabila suara tamat (atau anggaran masa jika bisu)
 diam();const t=(SUARA_TEKS[id]||'').length*.062+.5;if(S.bisu||!SUARA[id])return tunggu(t);
 return new Promise(r=>{const a=new Audio(SUARA[id]);let s=0;const h=()=>{if(!s){s=1;clearTimeout(w);if(suaraKini?.a==a)suaraKini=null;r()}},w=setTimeout(h,t*1800+3000);suaraKini={a,r:h};a.onended=h;a.onerror=h;a.play().catch(()=>setTimeout(h,t*1000))})}
const LAGU=[[523,0],[659,1],[784,2],[659,3],[587,4],[698,5],[880,6],[698,7],[523,8],[659,9],[784,10],[1047,11],[880,12],[784,13],[659,14],[587,15]],BAS=[131,175,131,196];
setInterval(()=>{const a=AC;if(!a||S.bisu||document.hidden||a.state!='running')return;if(muzikT<a.currentTime)muzikT=a.currentTime+.1;if(muzikT-a.currentTime>.6)return;const v=suaraKini?.35:1,d=.27;LAGU.forEach(([f,i])=>nada(f,.3,'sine',.028*v,muzikT-a.currentTime+i*d));BAS.forEach((f,i)=>{nada(f,.9,'triangle',.05*v,muzikT-a.currentTime+i*4*d);nada(f*1.5,.5,'triangle',.03*v,muzikT-a.currentTime+(i*4+2)*d)});muzikT+=16*d},300);
addEventListener('pointerdown',()=>audio(),true);
document.addEventListener('visibilitychange',()=>{if(document.hidden){diam();AC?.suspend()}else AC?.resume()});

let jT=0;function jalur(t,k=''){const j=$('jalur');j.textContent=t;j.className='on '+k;clearTimeout(jT);jT=setTimeout(()=>j.className=k,1500)}
function betul(){sfx.ok();const i=1+(Math.random()*3|0);jalur(SUARA_TEKS['ok'+i],'ok');return suara('ok'+i)}
function salah(){sfx.no();const i=1+(Math.random()*2|0);jalur(SUARA_TEKS['no'+i],'no');return suara('no'+i)}
function goyang(e){e.classList.remove('goyang');void e.offsetWidth;e.classList.add('goyang')}

// kanvas: saiz ikut skrin
function siapKanvas(k){const d=Math.min(devicePixelRatio||1,2),w=k.clientWidth,h=k.clientHeight;if(k.width!=Math.round(w*d)||k.height!=Math.round(h*d)){k.width=Math.round(w*d);k.height=Math.round(h*d)}const c=k.getContext('2d');c.setTransform(d,0,0,d,0,0);return[c,w,h]}
function potret(k,o,s=1.55,y=1.22){const c=k.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,k.width,k.height);const z=k.width/100;o.raksasa?raksasa(c,k.width/2,k.height*.95,z*.6,o):orang(c,k.width/2,k.height*y+(o.dewasa?z*18*s*.5:0),z*s*(o.dewasa?.86:1),o)}

// dialog
let dlg=null;
function cakap(senarai,siapa={},lepas=()=>{}){let i=-1;const maju=()=>{i++;diam();if(i>=senarai.length){$('dialog').hidden=true;dlg=null;lepas();return}
 const id=senarai[i],[w,t]=KD.dialog[id],o=w=='gb'&&!siapa.orang?GB:w=='rk'?{raksasa:1,kawan:siapa.kawan}:siapa.orang||GB;
 $('dialog').hidden=false;$('dNama').textContent=w=='rk'?'Kalut':siapa.nama||'Guru Besar';$('dTeks').textContent=t.replace('{nama}',S.nama||'wira');potret($('dMuka'),{...o,arah:0},1.1,1.06);suara(id)};
 dlg={maju};maju();$('dialog').focus({preventScroll:true})}
$('dialog').onclick=()=>{sfx.klik();dlg?.maju()};
addEventListener('keydown',e=>{if(dlg&&!$('dialog').hidden&&(e.key=='Enter'||e.key==' ')){e.preventDefault();e.stopPropagation();dlg.maju()}},true);

let babak=null; // {k:canvas, f(c,w,h,t,dt)}
let hujan=[];function konfeti(){hujan=Array.from({length:90},()=>({x:Math.random(),y:-Math.random()*.6,v:.25+Math.random()*.35,a:Math.random()*6,f:['#ff3048','#ffd23f','#1f9bf0','#18b36b','#ff4f8b'][Math.random()*5|0]}))}
