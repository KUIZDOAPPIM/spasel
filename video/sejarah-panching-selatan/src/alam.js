// Alam: bentuk muka bumi, langit, air, pokok, air terjun
import * as T from 'three';
import {clamp,mix,ss,rngOf,noise,fbm,U,NOISE,patch} from './alat.js';
export const SX=0,SZ=-2900,SY=24;           // pusat sekolah
export const riverZ=x=>155+28*Math.sin(x/260)+.00012*x*x;
export const streamX=z=>z<-1700?14*Math.sin((z+1700)/70):-38*Math.sin((z+1700)/150)*ss(-1700,-1560,z)-ss(-1420,-1150,z)*260;
export const roadX=z=>90+60*Math.sin(z/210)+ss(-1150,-1500,z)*330-ss(-2350,-2720,z)*230;
export const WF=[[0,20],[6,24],[14,42],[24,46],[33,68],[45,72],[54,96],[64,101],[72,118],[84,121]]; // profil tingkat air terjun (jarak ke belakang, tinggi)
export const wfY=s=>{if(s<=0)return 20;for(let i=0;i<WF.length-1;i++)if(s<WF[i+1][0]){const k=(s-WF[i][0])/(WF[i+1][0]-WF[i][0]);return mix(WF[i][1],WF[i+1][1],k)}return 121};
const streamY=z=>{const s=-1690-z;return s>0?wfY(s)+Math.max(0,s-84)*.01:mix(5,19,ss(-1150,-1660,z))};
export const hillMask=(x,z)=>ss(-1180,-1500,z)*(1-ss(-2250,-2470,z));
export const school=(x,z)=>ss(330,230,Math.hypot((x-SX)*.8,(z-SZ-20)));
export function H(x,z){
 const n=fbm(x/330+3,z/330+8,5),m=hillMask(x,z);
 let y=4+ss(-820,-1200,z)*8*n;
 const hill=46+190*n+50*ss(200,900,Math.abs(x));y=mix(y,hill,m);
 const e=ss(-2250,-2470,z);if(e>0){const f=SY+(fbm(x/190,z/190,3)-.45)*26*(1-school(x,z))+ss(520,1150,Math.abs(x-SX))*150*n+ss(-3380,-3900,z)*260*n;y=mix(y,f,e)}
 const sd=ss(650,1300,Math.abs(x))*ss(-700,-1250,z);y+=sd*60*n*(1-e);
 if(z<-1100&&z>-2330){const d=Math.abs(x-streamX(z)),open=z>-1700?mix(16,46,ss(-1560,-1680,z)):mix(34,9,ss(-1770,-1860,z));const k=ss(open,open+(z>-1700?120:mix(95,45,ss(-1770,-1860,z))),d);const sy=streamY(z)-(z<-1690&&z>-1790?5:1.6);y=mix(sy,Math.max(y,sy+10),k)*(ss(-1100,-1200,z)*(1-ss(-2250,-2330,z)))+y*(1-ss(-1100,-1200,z)*(1-ss(-2250,-2330,z)))}
 const rd=Math.abs(z-riverZ(x));if(z<riverZ(x))y=mix(-7,y,ss(62,84,rd));else y=mix(-7,5+12*fbm(x/120,z/120,3),ss(62,110,rd));
 y=mix(y,-9,ss(1180,1330,x+60*noise(z/90,1)));
 return y}
export function terrain(scene){
 const mat=patch(new T.MeshStandardMaterial({vertexColors:true,roughness:1}),{f:`
 float n1=vn(vWP.xz*.9),n2=vn(vWP.xz*.13),n3=vn(vWP.xz*4.);
 diffuseColor.rgb*=.72+.28*n1+.22*n2+.12*n3;
 float sm=smoothstep(740.,560.,abs(vWP.x))*smoothstep(-2440.,-2520.,vWP.z)*smoothstep(-3560.,-3440.,vWP.z);
 vec3 so=mix(vec3(.235,.15,.095),vec3(.175,.125,.08),n2)*(.8+.4*n1);
 diffuseColor.rgb=mix(diffuseColor.rgb,so,clamp(uSoil*sm*(.65+.7*n2),0.,1.));
 diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.035,.06,.02)*(.6+.8*n1),uJ*sm);
 float sl=1.-vWN.y;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.06,.075,.03)*(.6+.8*n1+.6*n3),smoothstep(.3,.55,sl));`});
 const C=160,c=new T.Color(),g1=new T.Color(0x4c6b30),g2=new T.Color(0x365424),fl=new T.Color(0x182a10),town=new T.Color(0x908c80),sand=new T.Color(0xb9a57c),lawn=new T.Color(0x4d6634),est=new T.Color(0x3b5523);
 for(let cx=-1200;cx<1400;cx+=C)for(let cz=-4300;cz<700;cz+=C){
  const fine=(cz>-2000&&cz<-1120&&Math.abs(cx+80)<400),st=fine?4:10,n=C/st,p=[],k=[],id=[];
  for(let j=0;j<=n;j++)for(let i=0;i<=n;i++){const x=cx+i*st,z=cz+j*st;let y=H(x,z);p.push(x,y,z);
   const m=hillMask(x,z),e=ss(-2300,-2470,z);c.copy(g1).lerp(g2,noise(x/40,z/40));if(z>-820)c.lerp(town,z<-45&&z>-805&&x>-615&&x<700?.88:.2);c.lerp(fl,Math.max(m,ss(620,900,Math.abs(x))*ss(-1000,-1300,z)));
   if(e)c.lerp(est,e*.8);c.lerp(lawn,school(x,z)*.95);if(z>-3560&&z<-3380)c.lerp(fl,ss(-3400,-3520,z));if(z<-3520)c.copy(fl);if(y<2.6)c.copy(sand);k.push(c.r,c.g,c.b)}
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const a=j*(n+1)+i;id.push(a,a+n+1,a+1,a+1,a+n+1,a+n+2)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(k,3));g.setIndex(id);g.computeVertexNormals();
  const o=new T.Mesh(g,mat);o.receiveShadow=true;o.castShadow=fine;scene.add(o)}
}
// ---------- langit & air ----------
export const SKY={sun:{value:new T.Vector3(.72,.42,.5).normalize()},top:{value:new T.Color()},hor:{value:new T.Color()},glow:{value:new T.Color()},cl:{value:.5}};
const skyF=`uniform vec3 sun,top,hor,glow;uniform float cl;
vec3 sky(vec3 d){float h=max(d.y,0.);vec3 c=mix(hor,top,1.-exp(-h*3.6));float s=max(dot(d,sun),0.);c+=glow*(pow(s,6.)*.28+pow(s,90.)*.6);return c;}`;
const fb='float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+7.;a*=.5;}return s;}';
export function langit(scene){const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,uniforms:{...SKY,uTime:U.time},vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
 fragmentShader:NOISE+fb+skyF+`uniform float uTime;varying vec3 d;void main(){vec3 n=normalize(d);vec3 c=sky(n);
 if(n.y>.01){vec2 p=n.xz/(n.y+.12)*1.15+vec2(uTime*.006,0.);float f=fb(p+3.),g=fb(p+3.+sun.xz*.16);float k=smoothstep(.5,.78,f+cl*.12)*smoothstep(.01,.16,n.y);vec3 cc=mix(hor*.86,vec3(1.)+glow*.35,clamp(.55+(f-g)*4.,0.,1.));c=mix(c,cc,k*.85);}
 float s=dot(n,sun);c+=glow*smoothstep(.9993,.9997,s)*3.;gl_FragColor=vec4(c,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});const o=new T.Mesh(new T.SphereGeometry(5000,32,20),m);o.frustumCulled=false;o.renderOrder=-1;scene.add(o);return o}
const fogU=T.UniformsLib.fog;
export function airMat(base,opt={}){return new T.ShaderMaterial({fog:true,transparent:!!opt.tr,uniforms:{...T.UniformsUtils.clone(fogU),...SKY,uTime:U.time,base:{value:new T.Color(base)},flow:{value:new T.Vector2(...(opt.flow||[.3,.1]))},sc:{value:opt.sc||1}},
 vertexShader:'varying vec3 w;\n#include <fog_pars_vertex>\nvoid main(){vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;vec4 mvPosition=viewMatrix*q;gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
 fragmentShader:NOISE+skyF+`uniform float uTime,sc;uniform vec3 base;uniform vec2 flow;varying vec3 w;
 #include <fog_pars_fragment>
 float wv(vec2 p){return vn(p*.11+flow*uTime*.5)*1.6+vn(p*.35-flow.yx*uTime*.8)*.7+vn(p*1.1+flow*uTime*1.7)*.3;}
 void main(){vec3 v=normalize(cameraPosition-w);float ds=length(cameraPosition-w);vec2 p=w.xz*sc;float e=.6,a=wv(p),fa=1./(1.+ds*.004);
 vec3 n=normalize(vec3((a-wv(p+vec2(e,0.)))*.35*fa,1.,(a-wv(p+vec2(0.,e)))*.35*fa));
 float f=.03+.97*pow(1.-max(dot(n,v),0.),5.);vec3 r=reflect(-v,n);r.y=abs(r.y);vec3 c=mix(base*(.8+.25*a*.5),sky(r),f*.85+.08);
 c+=glow*pow(max(dot(r,sun),0.),260.)*2.5;gl_FragColor=vec4(c,1.);
 #include <fog_fragment>
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`})}
export function air(scene){const s=new T.Mesh(new T.PlaneGeometry(9000,9000).rotateX(-Math.PI/2).translate(2000,.6,0),airMat(0x24594f));
 // satah sungai/laut dihadkan supaya tidak muncul di kawasan bukit
 s.geometry=new T.PlaneGeometry(7000,8000).rotateX(-Math.PI/2).translate(2300,.6,0);scene.add(s);
 // anak sungai & kolam
 const strip=(z0,z1,wf,yf,m)=>{const p=[],id=[];let n=0;for(let z=z0;z>=z1;z-=5){const c=streamX(z),w=wf(z),y=yf(z);p.push(c-w,y,z,c+w,y,z);if(n){const a=(n-1)*2;id.push(a,a+1,a+2,a+1,a+3,a+2)}n++}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(id);g.computeVertexNormals();const o=new T.Mesh(g,m);o.material.side=T.DoubleSide;scene.add(o)};
 strip(-1150,-1696,z=>mix(20,58,ss(-1560,-1660,z)),z=>streamY(z)+.35,airMat(0x2f5c44,{sc:1.6,flow:[.1,-1.2]}));
 strip(-1772,-2260,z=>mix(30,9.5,ss(-1775,-1860,z)),z=>streamY(z)+.2,airMat(0x35573f,{sc:1.6,flow:[.1,-1.4]}))}
// ---------- air terjun ----------
export function airTerjun(scene){
 const W=54,rough=(x,s)=>{const bulge=-Math.pow(Math.abs(x)/W,2)*15;return{dy:(noise(x/7,s/6)-.5)*3.2+(noise(x/2.6+9,s/2.6)-.5)*1.1,ds:-bulge*-1+(noise(x/11+4,s/9+2)-.5)*7}};
 const pt=(x,s,off)=>{const r=rough(x,s),side=ss(26,W,Math.abs(x));return[x+streamX(-1700)*0,wfY(s)+r.dy*(s<2?0:1)-side*9+off*.55,-1690-s-r.ds*.6*ss(0,8,s)*ss(84,70,s)+off]};
 const grid=(x0,x1,nx,s0,s1,ns,off,uv)=>{const p=[],u=[],id=[];for(let j=0;j<=ns;j++)for(let i=0;i<=nx;i++){const x=mix(x0,x1,i/nx),s=mix(s0,s1,j/ns);p.push(...pt(x,s,off));u.push(x,s)}for(let j=0;j<ns;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;id.push(a,a+1,a+nx+1,a+1,a+nx+2,a+nx+1)}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(id);g.computeVertexNormals();return g};
 const rock=new T.Mesh(grid(-W,W,90,-4,92,90,0),patch(new T.MeshStandardMaterial({color:0x8a8174,roughness:.55}),{f:`float r1=vn(vWP.xy*.5+vWP.z*.3),r2=vn(vWP.xy*2.3+vWP.z),r3=vn(vec2(vWP.x*1.6,vWP.y*.16));
  diffuseColor.rgb*=.45+.5*r1+.25*r2;diffuseColor.rgb*=mix(1.,.55,smoothstep(.45,.75,r3));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.07,.12,.035),smoothstep(.6,.8,r1)*smoothstep(18.,40.,abs(vWP.x))*.9);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.045,.075,.022)*(.5+r2),smoothstep(28.,46.,abs(vWP.x)+9.*r2)*.92);`}));
 rock.castShadow=rock.receiveShadow=true;scene.add(rock);
 const wm=new T.ShaderMaterial({fog:true,transparent:true,depthWrite:false,uniforms:{...T.UniformsUtils.clone(fogU),uTime:U.time,li:{value:new T.Color(1,1,1)}},
  vertexShader:'varying vec2 u;varying vec3 nn;\n#include <fog_pars_vertex>\nvoid main(){u=uv;nn=normal;vec4 mvPosition=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*mvPosition;\n#include <fog_vertex>\n}',
  fragmentShader:NOISE+`varying vec2 u;varying vec3 nn;uniform float uTime;uniform vec3 li;
  #include <fog_pars_fragment>
  void main(){float x=u.x,s=u.y;float steep=1.-abs(nn.y);float bend=(vn(vec2(s*.09,3.))-.5)*7.+(vn(vec2(s*.25,x*.05))-.5)*3.;float X=x+bend;
  float fl=s*.34+uTime*(1.1+.5*steep);
  float a=vn(vec2(X*1.7,fl)),b=vn(vec2(X*4.3+5.,fl*2.1)),c=vn(vec2(X*.42,s*.05+2.)),d=vn(vec2(X*9.,fl*3.3));
  float ch=smoothstep(.3,.56,c+.24*(1.-smoothstep(8.,30.,abs(X))));float edge=1.-smoothstep(20.,34.,abs(X)+6.*vn(vec2(s*.2,X*.2)));
  float st=a*.5+b*.32+d*.18;float al=ch*edge*smoothstep(.2,.62,st+.28*steep);al=max(al,ch*edge*.42);al*=smoothstep(92.,84.,s);
  vec3 col=mix(vec3(.6,.72,.72),vec3(1.),smoothstep(.3,.75,st+.2*steep))*li;gl_FragColor=vec4(col*1.05,al*.96);
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  }`});
 const w=new T.Mesh(grid(-36,36,72,-1,90,120,.9),wm);w.renderOrder=2;scene.add(w);
 // batu besar
 const R=rngOf(5),bg=new T.IcosahedronGeometry(1,2),P=bg.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=.78+.4*noise(x*1.7+5+z,y*1.7+z*1.3+8);P.setXYZ(i,x*k,y*k*.75,z*k)}bg.computeVertexNormals();
 const bm=new T.InstancedMesh(bg,patch(new T.MeshStandardMaterial({color:0x8d8578,roughness:.8}),{f:'float r=vn(vWP.xz*1.3+vWP.y);diffuseColor.rgb*=.55+.6*r;diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.09,.14,.04),smoothstep(.55,.8,r)*step(.4,vWN.y)*.7);'}),230);
 const M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();for(let i=0;i<230;i++){let x,y,z,s;if(i<26){x=(R()-.5)*76;z=-1688+R()*8;s=1.5+R()*3.6;y=19.5}else{z=-1230-R()*445;const sd=R()<.5?-1:1,w=mix(20,58,ss(-1560,-1660,z));x=streamX(z)+sd*(w*(.35+R()*.8));s=.8+Math.pow(R(),2.5)*5;y=streamY(z)}e.set(R()*.5,R()*7,R()*.5);M.compose(new T.Vector3(x,y,z),q.setFromEuler(e),new T.Vector3(s,s,s));bm.setMatrixAt(i,M)}
 bm.castShadow=bm.receiveShadow=true;bm.frustumCulled=false;scene.add(bm);
 return wm}
// kabus/percikan: papan iklan lembut
export function kabus(scene,list){const g=new T.PlaneGeometry(1,1),n=list.length,ig=new T.InstancedBufferGeometry();ig.index=g.index;ig.attributes.position=g.attributes.position;ig.attributes.uv=g.attributes.uv;
 ig.setAttribute('o',new T.InstancedBufferAttribute(new Float32Array(list.flatMap(l=>[l[0],l[1],l[2]])),3));ig.setAttribute('s',new T.InstancedBufferAttribute(new Float32Array(list.flatMap(l=>[l[3],l[4],l[5]])),3));ig.instanceCount=n;
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTime:U.time,uA:{value:1},co:{value:new T.Color(1,1,1)}},vertexShader:`attribute vec3 o,s;varying vec2 u;varying float a,sd;uniform float uTime;void main(){u=uv;sd=s.z;vec3 p=o;p.x+=sin(uTime*.25+s.z*9.)*s.x*.12;p.y+=sin(uTime*.35+s.z*5.)*s.x*.05;vec4 v=viewMatrix*vec4(p,1.);a=s.y*smoothstep(8.,45.,-v.z);v.xy+=position.xy*vec2(s.x,s.x*.6);gl_Position=projectionMatrix*v;}`,
 fragmentShader:NOISE+`varying vec2 u;varying float a,sd;uniform float uTime,uA;uniform vec3 co;void main(){vec2 p=u-.5;float r=1.-smoothstep(.05,.5,length(p));float n=vn(u*4.+sd*40.+uTime*.15)*.6+vn(u*9.+sd*11.-uTime*.2)*.4;gl_FragColor=vec4(co,r*a*uA*(.35+.9*n));
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`});const o=new T.Mesh(ig,m);o.frustumCulled=false;o.renderOrder=5;scene.add(o);return o}

// ---------- pokok ----------
function merge(list){const p=[],n=[],c=[];const k=new T.Color();for(const [g0,colf] of list){const g=g0.index?g0.toNonIndexed():g0;const P=g.attributes.position,N=g.attributes.normal;for(let i=0;i<P.count;i++){const v=[P.getX(i),P.getY(i),P.getZ(i)];p.push(...v);n.push(N.getX(i),N.getY(i),N.getZ(i));colf(k,v[0],v[1],v[2],Math.floor(i/6));c.push(k.r,k.g,k.b)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g}
const bark=(k,x,y)=>k.setRGB(.2,.15,.1).multiplyScalar(.7+.3*noise(y,x));
function daunan(R,bl,n,sz,lo,hi,top){ // kad daun pada permukaan gumpalan
 const p=[],nn=[],v=new T.Vector3(),a=new T.Vector3(),b=new T.Vector3();const tot=bl.reduce((s,q)=>s+q[3]*q[3],0);
 for(const q of bl){const m=Math.round(n*q[3]*q[3]/tot);for(let i=0;i<m;i++){let u=R()*2-1;if(u<-.35)u=-u;const t=R()*6.283,r=Math.sqrt(1-u*u);v.set(r*Math.cos(t),u,r*Math.sin(t));a.set(R()-.5,R()-.5,R()-.5).cross(v).normalize();b.crossVectors(v,a).addScaledVector(v,(R()-.5)*1.3).normalize();const s=sz*(.6+R()*.8),k=q[3]*(.86+R()*.24),c=[q[0]+v.x*k,q[1]+v.y*k*.78,q[2]+v.z*k];
  const P=(i,j)=>{p.push(c[0]+(a.x*i+b.x*j)*s,c[1]+(a.y*i+b.y*j)*s,c[2]+(a.z*i+b.z*j)*s);nn.push(v.x*.8,v.y*.8+.3,v.z*.8)};P(-.5,-.5);P(.5,-.5);P(0,.8);P(-.5,-.5);P(0,.8);P(-.8,.2)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));return[g,(k,x,y,z,i)=>{const h=clamp((y-lo)/(top-lo)),r=noise(i*3.7,5);k.setHSL(hi[0]+(r-.5)*.045,hi[1],hi[2]*(.35+.75*h)*(.75+.5*r))}]}
const gump=(q,d,hi,lo,top)=>{const g=new T.IcosahedronGeometry(q[3],d),P=g.attributes.position;for(let i=0;i<P.count;i++){const x=P.getX(i),y=P.getY(i),z=P.getZ(i),k=.86+.3*noise(x*.7+q[0]+9,z*.7+y*.6+q[2]+9);P.setXYZ(i,x*k+q[0],y*k*.78+q[1],z*k+q[2])}
 const N=g.attributes.normal;for(let i=0;i<P.count;i++){const v=new T.Vector3(P.getX(i)-q[0],(P.getY(i)-q[1])/.7+.25*q[3],P.getZ(i)-q[2]).normalize();N.setXYZ(i,v.x,v.y,v.z)}
 return[g,(k,x,y,z)=>{const h=clamp((y-lo)/(top-lo));k.setHSL(hi[0],hi[1],hi[2]*(.25+.7*h)*(.7+.6*noise(x*1.3+z,y*1.3+z)))}]};
function rimba(seed,h,r,hue){const R=rngOf(seed),bl=[[0,h-r*.6,0,r]];const nb=4+Math.floor(R()*2);for(let i=0;i<nb;i++){const a=i/nb*6.28+R(),d=r*(.6+.35*R());bl.push([Math.cos(a)*d,h-r*(.75+.7*R()),Math.sin(a)*d,r*(.5+.25*R())])}
 const lo=h-r*1.9,top=h+r*.2,tr=()=>[new T.CylinderGeometry(r*.045,r*.1,h-r*.5,6).translate(0,(h-r*.5)/2,0),bark];
 const L0=merge([tr(),...bl.map(q=>gump([q[0],q[1],q[2],q[3]*.86],1,[hue[0],hue[1],hue[2]*.7],lo,top)),daunan(R,bl,2600,r*.12,lo,hue,top)]);
 const L1=merge([tr(),...bl.slice(0,4).map(q=>gump([q[0],q[1],q[2],q[3]*.92],1,[hue[0],hue[1],hue[2]*.85],lo,top)),daunan(R,bl,340,r*.3,lo,hue,top)]);
 const hd=[hue[0],hue[1],hue[2]*.8];const L2=merge([...bl.slice(0,5).map(q=>gump([q[0],q[1],q[2],q[3]*1.02],0,hd,lo,top)),daunan(R,bl,46,r*.62,lo,hue,top)]);const L3=merge([...bl.slice(0,3).map(q=>gump([q[0],q[1],q[2],q[3]*1.12],0,hd,lo,top)),daunan(R,bl,14,r*.8,lo,hue,top)]);return[L0,L1,L2,L3]}
function sawit(){const mk=(nf,seg,leaf,trunk)=>{const p=[],n=[],R=rngOf(3);const tri=(a,b,c)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),C=new T.Vector3(...c),m=B.clone().sub(A).cross(C.clone().sub(A)).normalize();if(m.y<0)m.negate();m.y+=.35;m.normalize();[A,B,C].forEach(v=>{p.push(v.x,v.y,v.z);n.push(m.x,m.y,m.z)})};
  for(let i=0;i<nf;i++){const a=i*2.399,ti=i/nf,el=1.25-1.35*ti+R()*.1,L=5.1+R()*.8,dx=Math.cos(a),dz=Math.sin(a);const pt=u=>{const e=el-u*1.55*(.6+.5*ti);const q=L*u;return[dx*q*Math.cos(e*.75),5.4+q*Math.sin(e)*.75,dz*q*Math.cos(e*.75)]};
   if(leaf){for(let j=1;j<=seg;j++){const u=j/seg,c=pt(u*.97),c0=pt((j-1)/seg),w=1.25*Math.sin(Math.PI*Math.min(1,.12+u*.85))+.12,w1=.09;for(const s of[-1,1])tri([c0[0]+dz*-.0,c0[1],c0[2]],[c0[0]+(c[0]-c0[0])*.75,c0[1]+(c[1]-c0[1])*.75,c0[2]+(c[2]-c0[2])*.75],[c[0]-dz*w*s+dx*.35,c[1]-w*.42,c[2]+dx*w*s+dz*.35]);}
   for(let j=0;j<4;j++){const A=pt(j/4),B=pt((j+1)/4);tri([A[0]-dz*.06,A[1],A[2]+dx*.06],[A[0]+dz*.06,A[1],A[2]-dx*.06],B)}}
   else for(let j=0;j<seg;j++){const A=pt(j/seg),B=pt((j+1)/seg),w0=.75*Math.sin(Math.PI*(.12+.8*j/seg)),w1=.75*Math.sin(Math.PI*(.12+.8*(j+1)/seg));tri([A[0]-dz*w0,A[1]-.2,A[2]+dx*w0],[A[0]+dz*w0,A[1]-.2,A[2]-dx*w0],[B[0]-dz*w1,B[1]-.2,B[2]+dx*w1]);if(j<seg-1)tri([A[0]+dz*w0,A[1]-.2,A[2]-dx*w0],[B[0]+dz*w1,B[1]-.2,B[2]-dx*w1],[B[0]-dz*w1,B[1]-.2,B[2]+dx*w1])}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));
  const l=[[g,(k,x,y,z)=>{const d=Math.hypot(x,z)/5;k.setHSL(.262-.02*d,.5,(.07+.115*d)*(.8+.4*noise(x*2,z*2)))}]];if(trunk)l.push([new T.CylinderGeometry(.42,.55,5.4,trunk).translate(0,2.7,0),(k,x,y)=>k.setRGB(.19,.14,.09).multiplyScalar(.6+.6*noise(y*3,x*3))]);return merge(l)};
 return[mk(30,14,true,7),mk(20,4,false,5),mk(11,2,false,0),mk(7,2,false,0)]}
const LODD=[54,210,620];
export class Rimba{constructor(scene){this.R=rngOf(11);this.sp=[rimba(1,19,6.2,[.275,.5,.165]),rimba(2,25,7,[.245,.5,.19]),rimba(3,15,5.4,[.31,.42,.14]),sawit(),rimba(7,8,3.4,[.255,.5,.2])];
  this.mat=patch(new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.85}),{noflip:true,v:`
  #ifdef USE_INSTANCING
  float ph=instanceMatrix[3].x*.07+instanceMatrix[3].z*.05;float sw=max(0.,position.y-3.)*.011;transformed.x+=sin(uTime*1.3+ph)*sw;transformed.z+=cos(uTime*1.7+ph*1.3)*sw*.7;
  #endif`,f:'float q1=vn(vWP.xz*1.7+vWP.y*1.3),q2=vn(vWP.xz*.55+vWP.yx*.6);diffuseColor.rgb*=(.45+.75*q1)*(.7+.6*q2);'});
  this.cap=[[1400,6000,16000,30000],[900,4000,12000,22000]];this.m=this.sp.map((s,i)=>s.map((g,l)=>{const cap=[1500,6500,14000,22000][l];const o=new T.InstancedMesh(g,this.mat,cap);o.instanceMatrix.setUsage(T.DynamicDrawUsage);o.setColorAt(0,new T.Color(1,1,1));o.instanceColor.setUsage(T.DynamicDrawUsage);o.castShadow=l<3;o.receiveShadow=true;o.frustumCulled=false;o.count=0;scene.add(o);return o}));
  this.t=[]} // [x,y,z,spesies,skala,putaran,lapisan,fasa,warna]
 add(x,z,sp,s,layer=0,y=null){const R=this.R;this.t.push({x,y:(y??H(x,z))-.3,z,sp,s,r:R()*6.28,l:layer,p:R(),c:.78+R()*.42,w:R()})}
 update(cam,fr,scaleOf,focus,far=2300){const c=cam.position,cnt=this.m.map(l=>l.map(()=>0)),sph=new T.Sphere();
  for(const t of this.t){const dx=t.x-c.x,dz=t.z-c.z,d2=dx*dx+dz*dz;if(d2>far*far)continue;const k=t.l?scaleOf(t):1;if(k<=.01)continue;const s=t.s*k;
   sph.center.set(t.x,t.y+9*s,t.z);sph.radius=15*s+(d2<90000?26:0);if(!fr.intersectsSphere(sph))continue;const d=Math.sqrt(d2+(t.y-c.y)**2);const l=d<LODD[0]?0:d<LODD[1]?1:d<LODD[2]?2:3,m=this.m[t.sp][l],i=cnt[t.sp][l];if(i>=m.instanceMatrix.count)continue;cnt[t.sp][l]++;
   const a=m.instanceMatrix.array,o=i*16,co=Math.cos(t.r)*s,si=Math.sin(t.r)*s;a[o]=co;a[o+1]=0;a[o+2]=-si;a[o+3]=0;a[o+4]=0;a[o+5]=s*(.88+.24*t.w);a[o+6]=0;a[o+7]=0;a[o+8]=si;a[o+9]=0;a[o+10]=co;a[o+11]=0;a[o+12]=t.x;a[o+13]=t.y;a[o+14]=t.z;a[o+15]=1;
   const q=m.instanceColor.array;q[i*3]=t.c*(.9+.35*t.w);q[i*3+1]=t.c;q[i*3+2]=t.c*(1.1-.3*t.w)}
  this.m.forEach((l,i)=>l.forEach((m,j)=>{m.count=cnt[i][j];m.visible=m.count>0;if(m.count){for(const [at,w] of[[m.instanceMatrix,16],[m.instanceColor,3]]){at.clearUpdateRanges();at.addUpdateRange(0,m.count*w);at.needsUpdate=true}}}));this.cnt=cnt}}
