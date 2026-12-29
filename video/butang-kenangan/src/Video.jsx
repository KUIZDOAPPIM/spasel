// Video penuh: setiap babak ialah <Sequence>; babak baharu melarut masuk di atas babak sebelumnya
import React from 'react';import {AbsoluteFill,Sequence,Audio,staticFile,useCurrentFrame,useVideoConfig,interpolate} from 'remotion';import {Mula,useT} from './components/Dunia.jsx';import {BB,J,SariKata} from './components/Ui.jsx';
import {Intro,Cerita} from './scenes/BabakCerita.jsx';
import {Kenal} from './scenes/BabakKenal.jsx';import {MisiKecil,MisiBesar} from './scenes/BabakMisi.jsx';import {Demo} from './scenes/BabakDemo.jsx';import {Main} from './scenes/BabakMain.jsx';import {Cuba} from './scenes/BabakCuba.jsx';import {Tutup} from './scenes/BabakTutup.jsx';
const LARUT=.5,B=[[0,BB.cerita,Intro],[BB.cerita,BB.kenal,Cerita],[BB.kenal,BB.kecil,Kenal],[BB.kecil,BB.besar,MisiKecil],[BB.besar,BB.demo,MisiBesar],[BB.demo,BB.main,Demo],[BB.main,BB.cuba,Main],[BB.cuba,BB.tutup,Cuba],[BB.tutup,BB.tamat,Tutup]];
const Larut=({children,n})=>{const f=useCurrentFrame(),{fps}=useVideoConfig();return <AbsoluteFill style={{opacity:n?interpolate(f,[0,LARUT*fps],[0,1],{extrapolateRight:'clamp'}):1}}>{children}</AbsoluteFill>};
const Sk=()=><SariKata t={useT()}/>;
export const Video=()=>{const{fps}=useVideoConfig();return <AbsoluteFill style={{background:'#fff'}}>{B.map(([a,z,C],i)=>{const f0=Math.round(a*fps),f1=Math.round((z+(i<B.length-1?LARUT:0))*fps);return <Sequence key={i} from={f0} durationInFrames={f1-f0} name={C.name}><Mula.Provider value={f0}><Larut n={i}><C/></Larut></Mula.Provider></Sequence>})}<Sk/><Audio src={staticFile('audio/campuran.m4a')}/></AbsoluteFill>};
