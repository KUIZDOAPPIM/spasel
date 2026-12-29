// Rangka tulang bersama untuk pemahat (node) dan pelayar. Ruang ikatan: kaki di y=0, muka menghala +z, lengan terbuka 38 darjah.
export const SUDUT=38*Math.PI/180;
export const JENIS={
 lelaki:{bk:.19,sh:.86,th:.86,spS:1.13,bh:.50,up:.64,fo:.60,hw:.19,kr:.56,ky:.90,tangan:1.12,kaki:1.12},
 wanita:{bk:.17,sh:.82,th:.82,spS:1.00,bh:.385,up:.58,fo:.54,hw:.17,kr:.55,ky:.86,tangan:.95,kaki:.95},
 budakL:{bk:.14,sh:.47,th:.47,spS:.72,bh:.30,up:.40,fo:.38,hw:.135,kr:.52,ky:.77,tangan:.80,kaki:.82},
 budakP:{bk:.14,sh:.49,th:.49,spS:.72,bh:.285,up:.40,fo:.38,hw:.13,kr:.52,ky:.77,tangan:.78,kaki:.80}};
export function sendi(j){const o=JENIS[j],h=o.bk+o.sh+o.th,s=h+o.spS,a=[Math.sin(SUDUT),-Math.cos(SUDUT)],S={pinggul:[0,h,0],pinggang:[0,h+o.spS*.22,0],dada:[0,h+o.spS*.55,0],leher:[0,s+.04,0],kepala:[0,s+.16,.02]};
 for(const[n,d]of[['L',-1],['R',1]]){const b=[d*o.bh,s-.06,0],e=[b[0]+d*a[0]*o.up,b[1]+a[1]*o.up,0],w=[e[0]+d*a[0]*o.fo,e[1]+a[1]*o.fo,0];S['bahu'+n]=b;S['siku'+n]=e;S['tangan'+n]=w;S['paha'+n]=[d*o.hw,h-.02,0];S['lutut'+n]=[d*o.hw,o.bk+o.sh,0];S['kaki'+n]=[d*o.hw,o.bk,0]}
 return{o,h,s,S,pusatKepala:[0,s+.16+o.kr*o.ky+.10,.04]}}
export const TULANG=['pinggul','pinggang','dada','leher','kepala','bahuL','sikuL','tanganL','bahuR','sikuR','tanganR','pahaL','lututL','kakiL','pahaR','lututR','kakiR'];
export const INDUK={pinggul:null,pinggang:'pinggul',dada:'pinggang',leher:'dada',kepala:'leher',bahuL:'dada',sikuL:'bahuL',tanganL:'sikuL',bahuR:'dada',sikuR:'bahuR',tanganR:'sikuR',pahaL:'pinggul',lututL:'pahaL',kakiL:'lututL',pahaR:'pinggul',lututR:'pahaR',kakiR:'lututR'};
