import fs from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output';
const E=c=>({e:c}),V=E('#VALUE!'),Z=E('#DIV/0!'),H=E('#REF!'),N=E('#NAME?'),K=E('#N/A'),U=E('#NUM!'),Y=E('#CIRC!'),e=v=>v&&v.e,L=Math.floor;
const R=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?\d+(?::\$?[A-Z]\$?\d+)?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/g;
const A=s=>[s.charCodeAt(0)-64,+s.slice(1)];
function B(t){
const s=[...t.matchAll(R)];let i=0;
const o=v=>s[i]&&s[i][5]===v;
const b=(n,a)=>()=>{let x=n();while(s[i]&&a.includes(s[i][5]))x=['b',s[i++][5],x,n()];return x};
const u=()=>{
const t=s[i++];
if(t[1])return['l',+t[1]];
if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const v=t[3].replaceAll('$','').split(':'),n=A(v[0]);if(v.length<2)return['r',n[0],n[1]];const w=A(v[1]);return['g',Math.min(n[0],w[0]),Math.min(n[1],w[1]),Math.max(n[0],w[0]),Math.max(n[1],w[1])]}
if(t[4]){
const v=t[4].toUpperCase();
if(o('(')){const a=[];for(i++;!o(')');i+=o(',')?1:0)a.push(c());i++;return['f',v,a]}
return v==='TRUE'?['l',true]:v==='FALSE'?['l',false]:['m',v];
}
const v=c();i++;return v;
};
const n=()=>o('-')||o('+')?['n',s[i++][5],n()]:u();
const h=()=>{let t=n();while(o('%')){i++;t=['p',t]}return t};
const c=b(b(b(b(b(h,['^']),['*','/']),['+','-']),['&']),['=','<>','<','>','<=','>=']);
return c();
}
function W(t){
const S=new Map(),o=[];
for(const l of t.split('\n')){
if(!l)continue;
const[q,s]=l.split('\t'),c=q.charCodeAt(0)-64,r=+q.slice(1),x={c,r};
if(s[0]==='='){x.f=1;x.a=B(s.slice(1));o.push([q,c,r])}
else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;
S.set(r*32+c,x);
}
const F=[...S.values()].filter(x=>x.f),D=new Map();
for(const f of F){
const u=new Set(),s=[f.a];
while(s.length){const t=s.pop(),k=t[0];
if(k==='r'){const x=S.get(t[2]*32+t[1]);if(x&&x.f)u.add(x)}
else if(k==='g'){for(const h of F)if(h.c>=t[1]&&h.c<=t[3]&&h.r>=t[2]&&h.r<=t[4])u.add(h)}
else if(k==='b')s.push(t[2],t[3]);
else if(k==='n')s.push(t[2]);
else if(k==='p')s.push(t[1]);
else if(k==='f')for(const a of t[2])s.push(a);
}
D.set(f,[...u]);
}
const C=new Set();
for(const f of F){
const s=[...D.get(f)],v=new Set();
while(s.length){const t=s.pop();if(t===f){C.add(f);break}if(v.has(t))continue;v.add(t);s.push(...D.get(t))}
}
const h2=v=>typeof v==='number',s2=v=>typeof v==='string',b2=v=>typeof v==='boolean',c2=(a,x,y)=>a.length<x||a.length>y;
const NT=/^\s*([+-]?(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/;
const M=v=>{
if(h2(v))return v;
if(v===null)return 0;
if(e(v))return v;
if(b2(v))return v?1:0;
const m=NT.exec(v);
return m?m[2]==='%'?+m[1]/100:+m[1]:V;
};
const T=v=>{
if(s2(v))return v;
if(v===null)return'';
if(e(v))return v;
if(b2(v))return v?'TRUE':'FALSE';
return''+ +v.toPrecision(15);
};
const J=v=>{
if(b2(v))return v;
if(e(v))return v;
if(v===null)return false;
if(h2(v))return v!==0;
return{TRUE:true,FALSE:false}[v.toUpperCase()]??V;
};
const k=v=>h2(v)?0:s2(v)?1:2;
const O=(a,b)=>{
if(a===null)a=h2(b)?0:s2(b)?'':b===null?null:false;
if(b===null)b=h2(a)?0:s2(a)?'':false;
if(a===null)return 0;
const c=k(a),d=k(b);
if(c!==d)return c<d?-1:1;
if(c===1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}
const x=+a,y=+b;
return x<y?-1:x>y?1:0;
};
const f=x=>isFinite(x)?x:U;
const w=v=>e(v)?v:Math.trunc(v);
const $=n=>n[0]==='g'?n.slice(1):n[0]==='r'?[n[1],n[2],n[1],n[2]]:null;
const z=(c,r)=>{
const x=S.get(r*32+c);
if(!x)return null;
if(!x.f)return x.v;
if(C.has(x))return Y;
if(x.v===undefined)x.v=Q(x.a)??0;
return x.v;
};
const y=q=>{const o=[];for(let r=q[1];r<=q[3];r++)for(let c=q[0];c<=q[2];c++)o.push(z(c,r));return o};
const _=a=>{
const o=[];
for(const t of a){
const q=$(t);
if(q){for(const v of y(q)){if(e(v))return v;if(h2(v))o.push(v)}}
else{const v=M(Q(t));if(e(v))return v;o.push(v)}
}
return o;
};
const G2=(v,l,t)=>{
let f=-1;
for(let n=0;n<l.length;n++){
const x=l[n];
if(x===null||e(x)||k(x)!==k(v))continue;
const o=O(x,v);
if(t===0){if(o===0)return n}
else if(t===1?o<=0:o>=0)f=n;
else break;
}
return f;
};
const h=(a,l)=>{
if(c2(a,1,2))return V;
const t=T(Q(a[0]));if(e(t))return t;
const n=a.length===2?w(M(Q(a[1]))):1;if(e(n))return n;
if(n<0)return V;
return l?t.slice(0,n):n===0?'':t.slice(-n);
};
const u=(a,n)=>{
if(c2(a,1,1))return V;
let t=M(Q(a[0]));if(e(t))return t;
t=L(t);
if(t<61||t>2958465)return U;
const d=new Date((t-25569)*864e5);
return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][n];
};
const b=(o,a,c)=>{
if(o==='&'){const s=T(a);if(e(s))return s;const t=T(c);return e(t)?t:s+t}
if('=<>'.includes(o[0])){
if(e(a))return a;if(e(c))return c;
const x=O(a,c);
return o==='='?x===0:o==='<>'?x!==0:o==='<'?x<0:o==='>'?x>0:o==='<='?x<=0:x>=0;
}
const x=M(a);if(e(x))return x;const s=M(c);if(e(s))return s;
if(o!=='^')return o==='+'?f(x+s):o==='-'?f(x-s):o==='*'?f(x*s):s===0?Z:f(x/s);
if(x===0&&s===0)return U;
if(x===0&&s<0)return Z;
const p=Math.pow(x,s);
return Number.isNaN(p)?U:f(p);
};
const Q=n=>{
const t=n[0];
if(t==='l')return n[1];
if(t==='r')return z(n[1],n[2]);
if(t==='g'||t==='m')return t==='g'?V:N;
if(t==='n'){const v=Q(n[2]);if(n[1]==='+')return v;const x=M(v);return e(x)?x:x===0?0:-x}
if(t==='p'){const x=M(Q(n[1]));return e(x)?x:x/100}
if(t==='f')return(G[n[1]]||(()=>N))(n[2]);
return b(n[1],Q(n[2]),Q(n[3]));
};
const R2=(a,k)=>{
const x=_(a);if(e(x))return x;
let s=0,l=1/0,u=-1/0;
for(const y of x){s+=y;if(y<l)l=y;if(y>u)u=y}
return k===0?f(s):k===1?x.length?f(s/x.length):Z:k===2?x.length?l:0:x.length?u:0;
};
const G={
SUM:a=>R2(a,0),
AVERAGE:a=>R2(a,1),
MIN:a=>R2(a,2),
MAX:a=>R2(a,3),
COUNT:a=>{let n=0;for(const t of a){const q=$(t);if(q){for(const v of y(q))if(h2(v))n++}else{const v=Q(t);if(h2(v))n++;else if(b2(v)||(s2(v)&&!e(M(v))))n++}}return n},
IF:a=>{
if(c2(a,2,3))return V;
const c=J(Q(a[0]));if(e(c))return c;
return c?Q(a[1]):a.length===3?Q(a[2]):false;
},
VLOOKUP:a=>{
if(c2(a,3,4))return V;
const v=Q(a[0]);if(e(v))return v;if(v===null)return K;
const q=$(a[1]);if(!q)return V;
const c=w(M(Q(a[2])));if(e(c))return c;
const p=a.length===4?J(Q(a[3])):true;if(e(p))return p;
if(c<1)return V;
if(c>q[2]-q[0]+1)return H;
const n=G2(v,y([q[0],q[1],q[0],q[3]]),p?1:0);
return n<0?K:z(q[0]+c-1,q[1]+n);
},
INDEX:a=>{
if(c2(a,2,3))return V;
const q=$(a[0]);if(!q)return V;
let r=w(M(Q(a[1])));if(e(r))return r;
let c=1;
if(a.length===3){c=w(M(Q(a[2])));if(e(c))return c}
else if(q[1]===q[3]&&q[2]>q[0]){c=r;r=1}
if(r<1||c<1)return V;
if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)return H;
return z(q[0]+c-1,q[1]+r-1);
},
MATCH:a=>{
if(c2(a,2,3))return V;
const v=Q(a[0]);if(e(v))return v;if(v===null)return K;
const q=$(a[1]);if(!q)return V;
let t=1;
if(a.length===3){t=w(M(Q(a[2])));if(e(t))return t;t=Math.sign(t)}
if(q[1]!==q[3]&&q[0]!==q[2])return K;
const n=G2(v,y(q),t);
return n<0?K:n+1;
},
CONCAT:a=>{let s='';for(const t of a){const q=$(t);for(const v of q?y(q):[Q(t)]){const n=T(v);if(e(n))return n;s+=n}}return s},
LEFT:a=>h(a,1),
RIGHT:a=>h(a,0),
LEN:a=>{if(c2(a,1,1))return V;const t=T(Q(a[0]));return e(t)?t:t.length},
DATE:a=>{
if(c2(a,3,3))return V;
const p=[];
for(const t of a){const v=w(M(Q(t)));if(e(v))return v;p.push(v)}
if(p[0]<1900||p[0]>9999)return U;
const s=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;
return s<61||s>2958465?U:s;
},
YEAR:a=>u(a,0),
MONTH:a=>u(a,1),
DAY:a=>u(a,2),
};
const F2=v=>e(v)?v.e:s2(v)?JSON.stringify(v):b2(v)?v?'TRUE':'FALSE':String(v);
return o.map(([q,c,r])=>q+'\t'+F2(z(c,r))+'\n').join('');
}
for(const id of fs.readdirSync(I).sort()){fs.mkdirSync(O+'/'+id,{recursive:true});fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
