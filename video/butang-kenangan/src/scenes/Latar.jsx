// Latar kabur untuk babak huruf: dirender sekali kepada public/latar/*.jpg
import React from 'react';import {Syot} from '../components/Syot.jsx';
export const LatarGambar=({n='kelas'})=><Syot set={n} senarai={[[0,10,n==='kelas'?[1.5,3.8,12.5,1.5,4.2,-3,40]:[-1,3.6,22,0,4.6,0,42],null,(D)=>{if(n==='kelas')D.set.kelas.papan('x',()=>{})},{sh:[0,2,2,18]}]]}/>;
