// Susunan versi MP4 (tayangan tanpa sentuhan): soalan dan pilihan dibaca, lima saat untuk berfikir, kemudian jawapan ditunjukkan. Dipakai oleh enjin/video.mjs.
import siar,{css as c} from '../../enjin/web/siar.mjs';import './papan.js';
export default X=>{const{klip,kuiz}=siar(X);['buka','alif','ba','ta','ulang'].forEach(i=>klip(i));klip('main','kuiz');[0,1,2].forEach(n=>kuiz(n));klip('cabar','kuiz');klip('tutup')};
export const css=c;
