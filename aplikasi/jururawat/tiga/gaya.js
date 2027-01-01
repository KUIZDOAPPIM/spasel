// Gaya badan siap guna untuk watak (koordinat tempatan watak, tinggi rujukan 1.65 m)
import{ss,mix,campur}from'./orang.js';const S=Math.sin,C=Math.cos,PI=Math.PI;
export const berdiri={badan:[0,0,0]};
const genggamR={p:[-.045,1.0,.235],jari:[.75,-.25,.45],tapak:[.2,-.1,-1],gg:[.35,.45,.45,.5,.5],siku:[-.9,-.5,-.35]},genggamL={p:[.05,.985,.255],jari:[-.78,-.22,.42],tapak:[-.2,-.1,-1],gg:[.35,.4,.4,.45,.45],siku:[.9,-.5,-.35]};
export const genggam={R:genggamR,L:genggamL};
const buka=(s,k=0)=>({p:[s*(.235+.03*k),1.08+.05*k,.33],jari:[s*.32,.25,1],tapak:[-s*.25,1,-.15],gg:[.1,.12,.14,.18,.22],siku:[s*.8,-.8,-.3]});
// pensyarah bercakap: tangan berselang antara genggam dan terbuka
export function cakap(t,f=0){const q=(t*.20+f)%1,w=q<.5?ss(.03,.13,q)*(1-ss(.36,.47,q)):0,w2=q>=.5?ss(.53,.63,q)*(1-ss(.86,.97,q)):0,b=S(t*2.3)*.015;const R=campur(genggamR,buka(-1,.5+.5*S(t*1.9)),Math.max(w,w2*.0)),L=campur(genggamL,buka(1,.5+.5*S(t*1.7+1)),Math.max(w2,w*.85));R.p=[R.p[0],R.p[1]+b*w,R.p[2]];return{R,L,badan:[.02,.05*S(t*.5),.01*S(t*.7)],kepala:[.02+.035*S(t*1.9)*S(t*.43),.07*S(t*.47+1),.04*S(t*.61)],muka:{senyum:.50,alisnaik:.02,alisluar:.10+.22*Math.max(0,S(t*1.1+f*5)),pipi:.24,sepet:.06}}}
export const silang={R:{p:[.10,1.13,.20],jari:[1,.12,.10],tapak:[.1,-.1,-1],gg:.35,siku:[-.6,-.9,.2]},L:{p:[-.11,1.09,.235],jari:[-1,.12,.0],tapak:[.1,-.1,-1],gg:.35,siku:[.6,-.9,.2]}};
// duduk di tepi katil/kerusi: h tinggi pinggul
export const duduk=(h=.60,o={})=>({pinggul:[0,h-.885,0],badan:[.10,0,0],kL:{p:[.115,.09,.43],lutut:[.1,.2,1],kaki:[0,.1,0]},kR:{p:[-.115,.09,.43],lutut:[-.1,.2,1],kaki:[0,-.1,0]},L:{p:[.145,h+.155,.30],jari:[-.15,-.25,1],tapak:[0,-1,0],gg:.22,siku:[.9,-.3,-.5]},R:{p:[-.145,h+.155,.30],jari:[.15,-.25,1],tapak:[0,-1,0],gg:.22,siku:[-.9,-.3,-.5]},...o});
// berbaring: muka ke atas, kepala -z. y = permukaan tilam, z = kedudukan pinggul
export const baring=(x,y,z,tg=.885,o={})=>({at:[x,y+.105,z+tg],condong:-PI/2,diam:1,L:{p:[.30,.86,.02],jari:[0,-1,.1],tapak:[-.2,0,-1],gg:.3},R:{p:[-.30,.86,.02],jari:[0,-1,.1],tapak:[.2,0,-1],gg:.3},...o});
export const separuh=(x,y,z,tg,a=.55,o={})=>baring(x,y,z,tg,{badan:[a,0,0],kepala:[.18,0,0],...o});
export const MUKA={tenang:{senyum:.18},senyum:{senyum:.55,pipi:.3,sepet:.2,alisnaik:.1},risau:{alisnaik:.95,alisturun:.15,murung:.45,celik:.35,bibiratas:.05},takut:{alisnaik:1,alisluar:.3,celik:.8,murung:.4,rahang:.10,lebar:.25},marah:{alisturun:.95,murung:.5,hidung:.25,rapat:.3,sepet:.35},sedih:{alisnaik:.8,murung:.6,kelip:.2}};
export const cm=(a,b,u)=>{const o={};for(const k of new Set([...Object.keys(a),...Object.keys(b)]))o[k]=mix(a[k]||0,b[k]||0,u);return o};
export{campur,ss,mix};
