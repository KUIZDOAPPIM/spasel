// Jambatan React <-> three.js: kanvas dilukis semula pada setiap bingkai Remotion (tiada requestAnimationFrame, jadi render sentiasa sama)
import React,{useLayoutEffect,useRef,createContext,useContext,useEffect,useState} from 'react';import {useCurrentFrame,useVideoConfig,delayRender,continueRender,cancelRender} from 'remotion';import {dunia,tampal} from '../tiga/dunia.js';
export const Mula=createContext(0);
// masa sebenar dalam video (saat), walaupun di dalam <Sequence>
export const useT=()=>{const f=useCurrentFrame(),{fps}=useVideoConfig();return(f+useContext(Mula))/fps};
// sedia(D): muat watak/set sekali; lukis(D,t,g): lukis babak pada saat t
export function Dunia({sedia,lukis,kesan,gaya}){const t=useT(),c=useRef(null),[D,setD]=useState(null),[h]=useState(()=>delayRender('Memuatkan dunia 3D'));
 useEffect(()=>{let hidup=true;(async()=>{const d=await dunia();await sedia(d);if(hidup)setD(d)})().catch(cancelRender);return()=>{hidup=false;continueRender(h)}},[]);
 useLayoutEffect(()=>{if(!D)return;const g=c.current.getContext('2d');g.clearRect(0,0,1920,1080);lukis(D,t,g,()=>tampal(D,g,kesan));continueRender(h)},[D,t]);
 return <canvas ref={c} width={1920} height={1080} style={{position:'absolute',inset:0,width:1920,height:1080,...gaya}}/>}
