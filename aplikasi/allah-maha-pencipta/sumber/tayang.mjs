// Susunan versi MP4 (tayangan tanpa sentuhan): soalan dan pilihan dibaca, lima saat untuk berfikir, kemudian jawapan ditunjukkan. Dipakai oleh enjin/video.mjs.
import siar,{css as c} from '../../enjin/web/siar.mjs';import './papan.js';
export default X=>{const{klip,kuiz}=siar(X);['buka','makkah','gajah','selawat','rimba','hsi','hzi','hga','hze','hmo','ramai','indah'].forEach(i=>klip(i));klip('cabar','kuiz');[0,1,2,3].forEach(n=>kuiz(n));klip('tutup')};
export const css=c;
