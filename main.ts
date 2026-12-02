import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs'
const E=process.env,I=E.MAKEFUN_INPUT_DIR??'/input',O=E.MAKEFUN_OUTPUT_DIR??'/output'
const eV='#VALUE!',eD='#DIV/0!',eN='#NUM!',eM='#NAME?',eA='#N/A'
const ER=c=>({e:c}),ty=(v,t)=>typeof v===t,isE=v=>v&&ty(v,'object'),Th=v=>{throw v}
const E0=-25569
const TK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g
const at=q=>[q.charCodeAt()-64,+q.slice(1)]
function wb(text){const cs={},F=[]
function P(s){const t=[...s.matchAll(TK)];let i=0;P.RF=[];const op=v=>t[i]?.[5]===v
const pr=()=>{const x=t[i++];if(x[1]||x[2])return()=>x[1]?+x[1]:x[2].slice(1,-1).replace(/""/g,'"');if(x[3]){const s=x[3].replace(/\$/g,'').split(':'),a=at(s[0]),b=at(s[1]||s[0]),g=[Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];P.RF.push(g);const f=s[1]?()=>Th(ER(eV)):()=>val(a[0],a[1]);f.r=g;return f}if(x[4]){const w=x[4].toUpperCase();if(op('(')){i++;const a=[];if(!op(')')){do{a.push(ex(0))}while(op(',')&&i++)}i++;return()=>FN[w]?FN[w](a):ER(eM)}return()=>w==='TRUE'?true:w==='FALSE'?false:ER(eM)}const e=ex(0);i++;return e}
const un=()=>{let a;if(op('-')||op('+')){const o=t[i++][5],b=un();a=o==='+'?b:()=>(x=>x===0?0:-x)(N(b()))}else a=pr();while(op('%')){i++;const p=a;a=()=>N(p())/100}return a}
const LV=['=<><><=>=','&','+-','*/','^']
const ex=d=>{let a=d<5?ex(d+1):un();while(d<5&&t[i]&&LV[d].includes(t[i][5])){const o=t[i++][5],b=ex(d+1),p=a;a=()=>B(o,p(),b())}return a}
return ex(0)}
for(const ln of text.split('\n')){if(!ln)continue;const q=ln.split('\t'),f=q[0],s=q[1],[c,r]=at(f),x={c,r,f}
if(s[0]==='='){x.a=P(s.slice(1));x.g=P.RF;F.push(x)}else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s
cs[x.r*32+x.c]=x}
for(const f of F)f.d=F.filter(y=>f.g.some(q=>y.c>=q[0]&&y.c<=q[2]&&y.r>=q[1]&&y.r<=q[3]))
F.forEach(f=>{if(reach(f))f.i=1})
function reach(f){const s=new Set([f]),t=[f];while(t.length){const x=t.pop();for(const y of x.d){if(y===f)return true;if(!s.has(y)){s.add(y);t.push(y)}}}return false}
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>ty(v,'number')?v:v===null?0:isE(v)?Th(v):ty(v,'boolean')?(v?1:0):(m=>m?+m[1]/(m[2]?100:1):Th(ER(eV)))(NR.exec(v))
const T=v=>ty(v,'string')?v:v===null?'':isE(v)?Th(v):ty(v,'boolean')?(v?'TRUE':'FALSE'):''+(+v.toPrecision(15))
const Bo=v=>ty(v,'boolean')?v:isE(v)?Th(v):v===null?false:ty(v,'number')?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:Th(ER(eV)))(v.toUpperCase())
const R=v=>ty(v,'number')?0:ty(v,'string')?1:2
const O=(a,b)=>{a=a??[0,'',false][R(b)];b=b??[0,'',false][R(a)];const x=R(a),y=R(b);if(x!==y)return x<y?-1:1;if(x===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0}return a<b?-1:a>b?1:0}
const Fi=x=>isFinite(x)?x:ER(eN)
const K=v=>isE(v)&&Th(v)
const val=(c,r)=>{const x=cs[r*32+c];if(!x||!x.a)return x?x.v:null;if(x.i)return ER('#CIRC!');if(x.v===undefined)try{x.v=x.a()??0}catch(e){x.v=e}return x.v}
const all=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(val(c,r));return o}
const nums=a=>{const o=[];for(const n of a){const q=n.r;if(q){for(const v of all(q)){K(v);if(ty(v,'number'))o.push(v)}}else o.push(N(n()))}return o}
const lk=(v,l,t)=>{let f=-1,w=R(v);for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||R(x)!==w)continue;const d=O(x,v);if(!t){if(!d)return k}else if(t>0?d<=0:d>=0)f=k;else break}return f}
const W=(a,l,h)=>a.length<l||a.length>h
const Z=n=>Math.trunc(N(n()))
const Ag=(a,f)=>f(nums(a))
const RC=(q,r,c)=>r<1||c<1?ER(eV):r>q[3]-q[1]+1||c>q[2]-q[0]+1?ER('#REF!'):val(q[0]+c-1,q[1]+r-1)
const cb=v=>ty(v,'number')?1:ty(v,'boolean')||ty(v,'string')&&NR.test(v)?1:0
const FN={SUM:a=>Ag(a,x=>Fi(x.reduce((s,y)=>s+y,0))),
AVERAGE:a=>Ag(a,x=>x.length?Fi(x.reduce((s,y)=>s+y,0)/x.length):ER(eD)),
MIN:a=>Ag(a,x=>x.reduce((m,y)=>y<m?y:m,x.length?x[0]:0)),
MAX:a=>Ag(a,x=>x.reduce((m,y)=>y>m?y:m,x.length?x[0]:0)),
COUNT:a=>{let n=0;for(const x of a){const q=x.r;if(q){for(const v of all(q))n+=ty(v,'number')}else{try{n+=cb(x())}catch{}}}return n},
IF:a=>{if(W(a,2,3))return ER(eV);const c=Bo(a[0]());return c?a[1]():a.length>2?a[2]():false},
VLOOKUP:a=>{if(W(a,3,4))return ER(eV);const v=a[0]();K(v);if(v===null)return ER(eA);const q=a[1].r;if(!q)return ER(eV);const c=Z(a[2]);const p=a.length>3?Bo(a[3]()):true;if(c<1)return ER(eV);if(c>q[2]-q[0]+1)return ER('#REF!');const k=lk(v,all([q[0],q[1],q[0],q[3]]),p?1:0);return k<0?ER(eA):RC(q,k+1,c)},
INDEX:a=>{if(W(a,2,3))return ER(eV);const q=a[0].r;if(!q)return ER(eV);let r=Z(a[1]),c=1;if(a.length>2)c=Z(a[2]);else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}return RC(q,r,c)},
MATCH:a=>{if(W(a,2,3))return ER(eV);const v=a[0]();K(v);if(v===null)return ER(eA);const q=a[1].r;if(!q)return ER(eV);let t=1;if(a.length>2)t=Math.sign(Z(a[2]));if(q[1]!==q[3]&&q[0]!==q[2])return ER(eA);const k=lk(v,all(q),t);return k<0?ER(eA):k+1},
CONCAT:a=>{let s='';for(const n of a){const q=n.r;for(const v of q?all(q):[n()])s+=T(v)}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),
LEN:a=>{if(W(a,1,1))return ER(eV);return T(a[0]()).length},
DATE:a=>{if(W(a,3,3))return ER(eV);const p=a.map(Z);if(p[0]<1900||p[0]>9999)return ER(eN);const s=Date.UTC(p[0],p[1]-1,p[2])/864e5-E0;return s<61||s>2958465?ER(eN):s},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)}
function sd(a,l){if(W(a,1,2))return ER(eV);const t=T(a[0]()),n=a.length>1?Z(a[1]):1;if(n<0)return ER(eV);return l?t.slice(0,n):t.slice(t.length-n)}
function pt(a,k){if(W(a,1,1))return ER(eV);let n=Math.floor(N(a[0]()));if(n<61||n>2958465)return ER(eN);const d=new Date((E0+n)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const B=(o,a,b)=>{if(o==='&')return T(a)+T(b);if('<=>'.includes(o[0])){K(a);K(b);const d=O(a,b);return o==='='?d===0:o==='<>'?d!==0:(o[0]==='<'?d<0:d>0)||o[1]==='='&&d===0}const x=N(a),y=N(b);if(o==='/')return y===0?ER(eD):Fi(x/y);if(o==='^'){if(x===0&&y===0)return ER(eN);if(x===0&&y<0)return ER(eD);const p=x**y;return p!==p?ER(eN):Fi(p)}return Fi(o==='+'?x+y:o==='-'?x-y:x*y)}
const fm=v=>isE(v)?v.e:ty(v,'boolean')?(v?'TRUE':'FALSE'):ty(v,'string')?JSON.stringify(v):''+v
return F.map(x=>x.f+'\t'+fm(val(x.c,x.r))+'\n').join('')}
for(const id of readdirSync(I)){const o=O+'/'+id;mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',wb(readFileSync(I+'/'+id+'/workbook.txt')+''))}
