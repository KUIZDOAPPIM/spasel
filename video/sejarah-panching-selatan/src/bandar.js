// Bandar Kuantan (ilustrasi): Menara Kuantan 188, bangunan, masjid, jalan, kereta, bot
import * as T from 'three';
import {mix,ss,rngOf,noise,U,patch,Bina} from './alat.js';
import {H,riverZ,roadX} from './alam.js';
export function menara(scene){const g=new T.Group();scene.add(g);
 const white=patch(new T.MeshStandardMaterial({color:0xf3f1ec,roughness:.42,side:T.DoubleSide}),{f:'diffuseColor.rgb*=.95+.05*step(.06,fract(vWP.y/4.));'});
 const glass=new T.MeshPhysicalMaterial({color:0x16405e,roughness:.12,metalness:.35,emissive:0x0a2438,emissiveIntensity:.5});
 const steel=new T.MeshStandardMaterial({color:0xcfd8de,roughness:.35,metalness:.35}),gold=new T.MeshStandardMaterial({color:0xe7b23c,roughness:.35,metalness:.3});
 const add=(geo,m,y=0)=>{const o=new T.Mesh(geo,m);o.position.y=4+y;o.castShadow=o.receiveShadow=true;g.add(o);return o};
 // batang tirus berusuk
 add(new T.LatheGeometry([[6.2,0],[5.2,20],[4.5,50],[4.3,78],[5,90]].map(a=>new T.Vector2(...a)),36),white);
 for(let i=0;i<5;i++){const a=i/5*6.283,sh=[];const p=[],id=[];for(let j=0;j<=24;j++){const u=j/24,y=u*92,r=mix(13,4.6,Math.pow(u,.45))+ss(.8,1,u)*5,b=a+u*.55;const c=Math.cos(b),s=Math.sin(b),t=.75;p.push(3*c-s*t,y,3*s+c*t,r*c-s*t*.6,y,r*s+c*t*.6,r*c+s*t*.6,y,r*s-c*t*.6,3*c+s*t,y,3*s-c*t)}
  for(let j=0;j<24;j++)for(let k=0;k<3;k++){const q=j*4+k;id.push(q,q+4,q+1,q+1,q+4,q+5)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setIndex(id);const G2=G.toNonIndexed();G2.computeVertexNormals();add(G2,white)}
 // kelopak bunga teruntum: dua lapis
 const petal=(L,w,lift)=>{const p=[],id=[],n=10,m=6;for(let j=0;j<=n;j++)for(let i=0;i<=m;i++){const u=j/n,v=i/m*2-1,ww=w*Math.pow(Math.sin(Math.PI*Math.min(1,.16+u*.8)),.8);p.push(4+u*L*(1-.12*u),lift*Math.pow(u,1.7)+Math.abs(v)*v*v*0+v*v*1.6*(1-u*.5),v*ww)}for(let j=0;j<n;j++)for(let i=0;i<m;i++){const a=j*(m+1)+i;id.push(a,a+m+1,a+1,a+1,a+m+1,a+m+2)}const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(p,3));G.setIndex(id);G.computeVertexNormals();return G};
 for(let i=0;i<5;i++){let o=add(petal(16,6.4,10),white,82);o.rotation.y=-i/5*6.283;o=add(petal(12.5,5.4,14),white,86);o.rotation.y=-(i+.5)/5*6.283}
 // dek pemerhati & restoran (kaca) + lantai
 add(new T.LatheGeometry([[4,86],[11,91],[12.4,92.5],[12.4,96]].map(a=>new T.Vector2(...a)),48),glass);add(new T.CylinderGeometry(13.2,13.2,.8,48),white,96.3);
 add(new T.CylinderGeometry(11.6,11.9,4.6,48),glass,99.2);add(new T.CylinderGeometry(12.8,12.8,.7,48),white,102);add(new T.CylinderGeometry(9.8,10.6,3.6,48),glass,105);
 for(let i=0;i<30;i++){const a=i/30*6.283;const o=add(new T.BoxGeometry(.25,4.6,.25),white,99.2);o.position.x=11.9*Math.cos(a);o.position.z=11.9*Math.sin(a);const r=add(new T.BoxGeometry(.12,1.3,.12),steel,102.9);r.position.x=12.4*Math.cos(a);r.position.z=12.4*Math.sin(a)}
 add(new T.TorusGeometry(12.4,.1,6,60).rotateX(Math.PI/2),steel,103.6);
 // mata lembing: kaca + kekisi berpilin
 const R=y=>10*Math.pow(1-(y-106)/42,.62)*(1+.16*Math.sin((y-106)/42*Math.PI))+.5;const pr=[];for(let y=106;y<=148;y+=2)pr.push(new T.Vector2(R(Math.min(y,147.9))*.93,y));add(new T.LatheGeometry(pr,36),glass);
 for(const d of[-1,1])for(let i=0;i<10;i++){const pts=[];for(let j=0;j<=14;j++){const y=106+j*3,a=i/10*6.283+d*j*.085;pts.push(new T.Vector3(Math.cos(a)*R(Math.min(y,147.9)),y,Math.sin(a)*R(Math.min(y,147.9))))}add(new T.TubeGeometry(new T.CatmullRomCurve3(pts),22,.26,5),white)}
 add(new T.CylinderGeometry(.45,1,22,8),steel,158);add(new T.CylinderGeometry(.16,.4,18,8),steel,179);add(new T.SphereGeometry(.8,10,8),gold,169);
 // podium
 add(new T.CylinderGeometry(30,32,1.2,60),white,.4);add(new T.CylinderGeometry(21,22,7,48),glass,4.4);add(new T.CylinderGeometry(25,25,1,60),white,8.4);add(new T.CylinderGeometry(15,18,3,48),white,10)}
export function bandar(scene){const R=rngOf(21),b=new Bina(),rd=new Bina();
 // jalan
 const pita=(pts,w,c,y=.25)=>{const p=[],id=[];pts.forEach((q,i)=>{const a=pts[Math.max(0,i-1)],z=pts[Math.min(pts.length-1,i+1)];const dx=z[0]-a[0],dz=z[1]-a[1],l=Math.hypot(dx,dz);const nx=-dz/l*w/2,nz=dx/l*w/2;p.push(q[0]+nx,H(q[0]+nx,q[1]+nz)+y,q[1]+nz,q[0]-nx,H(q[0]-nx,q[1]-nz)+y,q[1]-nz);if(i){const k=i*2;id.push(k-2,k-1,k,k-1,k+1,k)}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();const N=g.attributes.normal;for(let i=0;i<N.count;i++)N.setXYZ(i,0,1,0);const m=new T.Mesh(g,patch(new T.MeshStandardMaterial({color:c,roughness:.95,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-2-y*4,polygonOffsetUnits:-4}),{noflip:true,f:'diffuseColor.rgb*=.85+.3*vn(vWP.xz*.6);'}));m.receiveShadow=true;scene.add(m);return m};
 const line=(f,a,z,n=120)=>[...Array(n+1)].map((_,i)=>f(mix(a,z,i/n)));
 const GX=[-560,-430,-300,-170,-40,90,220,350,480,620],GZ=[-70,-190,-310,-430,-550,-670,-790];
 GX.forEach(x=>pita(line(z=>[x,z],-60,-800,40),11,0x4a4c50));GZ.forEach(z=>{pita(line(x=>[x,z],-600,680,50),11,0x4a4c50,.3);pita(line(x=>[x,z],-600,680,50),.35,0xe8e4d4,.36)});
 pita(line(x=>[x,riverZ(x)-96],-700,800,100),10,0xcab79a,.3);
 const main=z=>[z>-790?90:roadX(z)-(roadX(-790)-90)*(1-ss(-790,-1000,z)),z];pita(line(main,-780,-1330,110),12,0x45474b,.45);pita(line(main,-780,-1330,110),.4,0xeeeadd,.6);
 // bangunan bertingkap prosedur
 const wm=patch(new T.MeshStandardMaterial({roughness:.6}),{f:`if(abs(vWN.y)<.5){float uu=abs(vWN.x)>.5?vWP.z:vWP.x;vec2 g=vec2(uu/3.4,(vWP.y-4.)/3.5);vec2 f=fract(g);float fw=clamp(length(fwidth(g))*1.4,0.,1.);float k=step(.16,f.x)*step(f.x,.84)*step(.3,f.y)*step(f.y,.8);k=mix(k,.36,fw);vec3 wc=mix(vec3(.05,.1,.15),vec3(.22,.33,.4),hh(floor(g)+3.));diffuseColor.rgb=mix(diffuseColor.rgb,wc,k*.9);}else diffuseColor.rgb*=.62+.2*vn(vWP.xz*.4);`});
 const box=new T.BoxGeometry(1,1,1).translate(0,.5,0),I=[],roofs=[0xb5502f,0xa84a2c,0xc2643b,0x8e4030,0x5c6d7a],cs=[0xf0e6d2,0xe8d7bd,0xdfe5e6,0xf3efe6,0xd9c4a6,0xcfdbe0,0xe9cfc0,0xf4e3b4];
 for(let i=0;i<GX.length-1;i++)for(let j=0;j<GZ.length-1;j++){const x0=GX[i]+10,x1=GX[i+1]-10,z1=GZ[j]-10,z0=GZ[j+1]+10,cx=(x0+x1)/2,cz=(z0+z1)/2;
  if(i===2&&j===1)continue; // tapak masjid
  const tall=R()<.34&&!(Math.abs(cx)<160&&j<1);
  if(tall){const n=1+Math.floor(R()*2);for(let k=0;k<n;k++){const w=26+R()*16,d=24+R()*16,h=32+R()*52,x=mix(x0+20,x1-20,(k+.5)/n),z=cz+(R()-.5)*30;I.push([x,z,w,h,d,cs[Math.floor(R()*8)]]);b.box(x,4+h,z,w*.5,3,d*.5,0xb9bcbd);b.box(x,4,z,w+10,9,d+10,0xd8d2c6)}}
  else for(const s of R()<.7?[0,1,2]:[0,1]){const z=s===2?cz:s?z1-13:z0+13,c=cs[Math.floor(R()*8)],rc=roofs[Math.floor(R()*5)];let x=x0+4;while(x<x1-14){const w=14+R()*12,h=7.5+Math.floor(R()*3)*3.5;if(R()<.9){I.push([x+w/2,z,w,h,20,R()<.5?c:cs[Math.floor(R()*8)]]);b.roof(x+w/2,4+h,z,w+.8,3.6,22,rc)}x+=w+(R()<.2?7:.4)}}}
 const im=new T.InstancedMesh(box,wm,I.length),M=new T.Matrix4(),c=new T.Color();I.forEach((q,i)=>{M.makeScale(q[2],q[3],q[4]).setPosition(q[0],4,q[1]);im.setMatrixAt(i,M);im.setColorAt(i,c.set(q[5]))});im.castShadow=im.receiveShadow=true;im.frustumCulled=false;scene.add(im);
 // masjid berkubah biru dengan empat menara
 const mx=-235,mz=-250;b.box(mx,4,mz,96,1.4,92,0xe9e6dd);b.box(mx,5.4,mz,56,13,56,0xf7f5ee);for(let i=0;i<9;i++)for(const s of[-1,1]){b.box(mx-24+i*6,6,mz+s*28.2,3,9,.5,0x2c6ea6);b.box(mx+s*28.2,6,mz-24+i*6,.5,9,3,0x2c6ea6)}
 b.cyl(mx,18.4,mz,19,18,5,0xf7f5ee,-10,1e6,28);b.dome(mx,23.4,mz,18,0x2f7fc0,-10,1e6,1.1);b.cyl(mx,42,mz,.4,.1,7,0xe7b23c);for(const a of[-1,1])for(const d of[-1,1]){const x=mx+a*36,z=mz+d*34;b.cyl(x,5,z,2.6,2,46,0xf7f5ee,-10,1e6,12);b.cyl(x,38,z,3.4,3.4,1.2,0x2f7fc0,-10,1e6,12);b.cyl(x,51,z,2.4,.1,11,0x2f7fc0,-10,1e6,12)}
 // jambatan & jeti
 const bx=-520,bz=riverZ(bx);b.box(bx,9,bz,16,1.4,230,0xd8d5cc);for(let i=-4;i<=4;i++)b.box(bx,-6,bz+i*24,13,15,3,0xc3bfb5);for(const s of[-1,1])b.box(bx+s*8,10.4,bz,.5,1.2,230,0xf0eee6);
 b.box(46,1.2,riverZ(46)-70,40,.7,8,0xa98d66);
 scene.add(b.mesh({side:T.DoubleSide}));
 // kereta
 const cg=new Bina();cg.box(0,.35,0,1.9,.8,4.4,0xffffff);cg.box(0,1.1,-.2,1.65,.75,2.3,0x20303c);const cm=cg.mesh().geometry;const cars=new T.InstancedMesh(cm,new T.MeshStandardMaterial({vertexColors:true,roughness:.4}),150);cars.castShadow=true;cars.frustumCulled=false;scene.add(cars);
 const CL=[0xffffff,0xc9322d,0x2b5fa8,0x222629,0xd9d9d9,0xe0b23a],C=[];for(let i=0;i<150;i++){const k=i%5;C.push({k,l:k<2?GX[Math.floor(R()*10)]:GZ[Math.floor(R()*7)],o:R()*2000,s:R()<.5?-1:1,v:9+R()*7});cars.setColorAt(i,c.set(CL[Math.floor(R()*6)]))}
 // bot
 const bo=new Bina();bo.box(0,0,0,2.6,1.1,9,0xf4f1e8);bo.box(0,1.1,-.8,2,1.5,3.6,0x2f7fc0);bo.box(0,2.6,-.8,2.4,.15,4.4,0xf4f1e8);const boats=[0,1,2,3].map(i=>{const m=bo.mesh();m.userData=[(-250+i*210),i%2?1:-1,20*(i-1.5)];scene.add(m);return m});
 const q=new T.Quaternion(),Y=new T.Vector3(0,1,0),P=new T.Vector3(),S=new T.Vector3(1,1,1);
 return t=>{C.forEach((a,i)=>{let x,z,r;if(a.k<2){z=-790+((a.o+a.s*a.v*t)%730+730)%730;x=a.l-a.s*2.8;r=a.s>0?0:Math.PI}else if(a.k<4){x=-600+((a.o+a.s*a.v*t)%1270+1270)%1270;z=a.l+a.s*2.8;r=a.s*Math.PI/2}else{z=-1320+((a.o+a.s*a.v*1.3*t)%530+530)%530;const p=main(z),d=main(z+2);x=p[0]-a.s*3;r=Math.atan2(d[0]-p[0],2)+(a.s>0?0:Math.PI)}
   P.set(x,H(x,z)+.4,z);cars.setMatrixAt(i,M.compose(P,q.setFromAxisAngle(Y,r),S))});cars.instanceMatrix.needsUpdate=true;cars.visible=t<30;
  boats.forEach((m,i)=>{const[a,s,o]=m.userData;const x=a+s*t*7;m.position.set(x,.5+.15*Math.sin(t*1.5+i),riverZ(x)+o);m.rotation.y=s*Math.PI/2;m.visible=t<25})}}
