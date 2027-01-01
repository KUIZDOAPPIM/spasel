/* Shared by the interactive app and the MP4 version: the Yes and No cards, picture situations and colour theme. */
(g=>{const T=g.TERAS;if(!T)return;Object.assign(T.tema,{w:'#2f7fd0',ikon:T.IKON.bintang});
Object.assign(T.teks,{soalan:'Question',markah:'Score',pilih:'Choose your answer: A, B or C?',cuba:'Good try! Try again.',mainS:'Play again',terus:'Next',bintang:'stars',ulangS:'REPLAY',dengar:'Listen again'});
const TK='<path d="M29 53 L44 69 L72 34"/>',SL='<path d="M32 34 L68 68"/><path d="M68 34 L32 68"/>',simb=(ya,c='')=>`<svg class="sbY ${c}" viewBox="0 0 100 100" fill="none" stroke="${ya?'#2f9e3a':'#b3202c'}" stroke-linecap="round" stroke-linejoin="round"><circle cx="50" cy="51" r="42" stroke-width="8"/><g stroke-width="14">${ya?TK:SL}</g></svg>`;
// a card on a stick, as in the textbook
const kadH=ya=>`<span class="kdY ${ya?'ya':'tak'}">${simb(ya)}<u>${ya?'YES!':'NO!'}</u></span>`;
// picture situation: question at the top, the scene fills the screen (or the top of a phone), one card in each corner. st = answer already shown
const ynH=(o,{no='',dengar,st,soal,an=1}={})=>`${soal||T.soalH(o.q,dengar,an?'pop':'')}<div class="ynN">${no}</div><div class="kd"></div><div class="pilihS ynB">${[1,0].map(y=>`<button class="${an?'naik':''} ${st===undefined?'':st===y?'betul':'pudar'}" data-y="${y}" aria-label="${y?'Yes, it is safe':'No, it is not safe'}">${kadH(y)}</button>`).join('')}</div>`;
g.PAPAN={simb,kadH,ynH}})(globalThis);
