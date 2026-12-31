/* Dikongsi oleh aplikasi interaktif dan versi MP4: gambar potongan monyet, nama nombor, kad persamaan dan kedudukan monyet di atas latar pokok. */
(g=>{const G=g.GAMBAR,NM=['momo','miko','mimi','moli','mumu'],ANG=['SIFAR','SATU','DUA','TIGA','EMPAT','LIMA'],WN=['#5b6472','#e8343c','#2374e1','#1f9d57','#e0700f','#8a45c4'];
// gambar dimuatkan ke dalam kotak W x H (em); nisbah asal dikekalkan
const gb=(n,W,H,k='')=>{const[u,w,h]=G[n],s=Math.min(W/w,H/h);return`<img class="gb ${k}" src="${u}" alt="" draggable="false" style="width:${(w*s).toFixed(2)}em;height:${(h*s).toFixed(2)}em">`};
// kad persamaan: T = senarai nombor atau tanda; n = bilangan jubin yang sudah kelihatan; o.kata = nama nombor di bawah; o.monyet = gambar di atas; o.tanya = soalan di atas persamaan
const pers=(T,o={})=>`<div class="pers ${o.kls||''}">${o.tanya?`<p>${o.tanya}</p>`:''}<div>${T.map((x,i)=>{const no=typeof x==='number',v=o.n===undefined||i<o.n,b=o.n!==undefined&&i===o.n-1&&o.baru!==0;return`<span class="${no?'ang':'tnd'} ${v?'':'sorok'} ${b?'pop':''}" style="--w:${no?WN[x]:'#143260'}">${o.monyet&&no&&o.monyet[i]?`<i>${gb(o.monyet[i],8,8)}</i>`:''}<b>${x}</b>${o.kata?`<small>${no?ANG[x]:({'–':'TOLAK','+':'TAMBAH','=':'BERSAMAAN','?':''})[x]??''}</small>`:''}</span>`}).join('')}</div></div>`;
// kedudukan (% pentas) monyet pada latar 'pokok': kamera [.2,2.3,12.4], fov 36; y ialah aras tapak gambar
const HD=[2.99,3.02,3.03,3.05,3.13],X5=[-2.35,-1.10,.15,1.40,2.65],XT=[-1.15,.75,2.65,4.55,6.2],pr=(x,y,z)=>{const h=Math.tan(Math.PI/10)*(12.4-z),w=h*16/9;return[50+(x-.2)/w*50,50-(y-2.3)/h*50,1/w*50]};
const atas=i=>pr(X5[i],HD[i]-.13,-.44),bawah=i=>pr(XT[i],0,.9);
g.PAPAN={gb,NM,ANG,WN,pers,atas,bawah}})(globalThis);
