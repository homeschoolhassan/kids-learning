// Step 2 of 4 for data/w: the letters of each word, for timing. See w-words.py.
import fs from 'fs';import {sounds,pieces} from '../js/say.js';
const NM={'ا':'الف','ل':'لام','م':'ميم','ص':'صاد','ر':'را','ك':'كاف','ه':'ها','ي':'يا','ع':'عين','ط':'طا','س':'سين','ح':'حا','ق':'قاف','ن':'نون'},VM={a:'َ',i:'ِ',u:'ُ'},LM={a:'ا',i:'ي',u:'و'};
function toks(items){return items.map((x,i)=>{if(x.kind==='quiet')return '';if(x.kind==='name')return NM[x.b];if(x.kind==='long')return x.b==='ا'||x.b==='ى'?'ا':x.b==='و'&&/a/.test(items[i-1]?.v)?'ا':x.b;if(x.kind==='twice')return x.b;
 let s=items[i-1]?.kind==='twice'?'ّ':x.b==='ٱ'?'ا':x.b;if(x.v){s+=x.b==='ٱ'?'':VM[x.v];if(x.long&&items[i+1]?.kind!=='long')s+=LM[x.v];if(x.tan)s+='ن'}return s})}
const m=new Map(),order=[1,...Array.from({length:37},(_,i)=>114-i),...Array.from({length:75},(_,i)=>77-i-0).filter(x=>x>1),];
for(const c of [...new Set(order)]){const s=JSON.parse(fs.readFileSync(`/tmp/taj/Islam/noor-path/data/s/${String(c).padStart(3,'0')}.json`));for(const v of s.v)v.w.forEach((w,k)=>{const last=k===v.w.length-1,key=w.t+(last?'|':'');if(m.has(key))return;const f=[false,true].map(stop=>{const it=sounds(w.t,{start:true,stop});return{t:toks(it),k:it.map(x=>x.kind)}});m.set(key,{key,ref:[c,v.n,k+1],f})})}
fs.writeFileSync('/tmp/q/gen.json',JSON.stringify([...m.values()]));console.log(m.size);console.log(JSON.stringify([...m.values()].slice(0,8)))
