import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const T=(v,t)=>typeof v===t,E2=(v,f)=>v&&v.e?v:f(v),at=s=>[s.charCodeAt(0)-64,+s.slice(1)];
const[V,D0,RF,NM,NA,NU,CI]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(c=>({e:c}));
let RR=[];
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
function ps(src){const ts=[];let m,i=0;RR=[];while(m=TOK.exec(src))ts.push(m);
const op=v=>ts[i]?.[5]===v,
E=r=>{let a=un();while(ts[i]&&PR[ts[i][5]]>r){const o=ts[i++][5];a=['b',o,a,E(PR[o])]}return a},
pm=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at),g={c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])};RR.push(g);return['g',g,p===q]}
if(t[4]){const w=t[4].toUpperCase(),ar=[];if(!op('('))return w==='TRUE'||w==='FALSE'?['l',w==='TRUE']:['w',w];for(i++;!op(')');op(',')&&i++)ar.push(E(0));i++;return['f',w,ar]}
const e=E(0);i++;return e},
un=()=>{let a=op('-')||op('+')?['n',ts[i++][5],un()]:pm();for(;op('%');i++)a=['p',a];return a},
PR={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};return E(0)}
function W(tx){const cs=new Map,od=[];
for(const l of tx.split('\n'))if(l){const[ref,s]=l.split('\t'),[c,r]=at(ref),x={};
if(s[0]==='='){x.n=ps(s.slice(1));x.f=RR;od.push(ref)}else x.w=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cs.set(r*32+c,x)}
const cc={},dp={},ee=(q,f)=>{for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)f(r*32+c,c,r)},
rc=(f,t,s)=>{for(const x of dp[f]??[])if(x===t||!s[x]&&(s[x]=1)&&rc(x,t,s))return 1},
gt=(c,r)=>{const k=r*32+c,x=cs.get(k);return!x?null:x.w===undefined?x.w=(cc[k]?CI:ev(x.n)):x.w},
N=v=>T(v,'number')?v:v===null?0:v&&v.e?v:T(v,'boolean')?+v:(m=>m?+m[1]/(m[2]?100:1):V)(/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:[eE][+-]?\d+)?)(%?)\s*$/.exec(v)),
S=v=>T(v,'string')?v:v===null?'':v&&v.e?v:T(v,'boolean')?(v?'TRUE':'FALSE'):+v.toPrecision(15)+'',
B=v=>T(v,'boolean')?v:v&&v.e?v:v===null?false:T(v,'number')?v!==0:(u=>u==='TRUE'||(u!=='FALSE'&&V))(v.toUpperCase()),
fi=x=>isFinite(x)?x:NU,rk=v=>T(v,'number')?0:T(v,'string')?1:2,ok=n=>n>=61&&n<=2958465?n:NU,
ord=(a,b)=>{if(a===null)a=[0,'',false][rk(b)];if(b===null)b=[0,'',false][rk(a)];const r=rk(a)-rk(b);if(r)return r;if(rk(a)===1){a=a.toLowerCase();b=b.toLowerCase()}return a<b?-1:a>b?1:0},
rt=n=>n[0]==='g'?n[1]:null,al=q=>{const o=[];ee(q,(k,c,r)=>o.push(gt(c,r)));return o},
ns=a=>{const o=[];for(const n of a){const q=rt(n);if(q){for(const v of al(q)){if(v&&v.e)return v;if(T(v,'number'))o.push(v)}}else{const v=N(ev(n));if(v&&v.e)return v;o.push(v)}}return o},
lo=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||x&&x.e||rk(x)!==rk(v))continue;const o=ord(x,v);if(!t){if(o===0)return k;continue}if(t>0?o<=0:o>=0)f=k;else break}return f},
pk=(q,r,c)=>r<1||c<1?V:r>q.r2-q.r1+1||c>q.c2-q.c1+1?RF:gt(q.c1+c-1,q.r1+r-1),
Z=n=>E2(N(ev(n)),Math.trunc),sm=x=>x.reduce((s,y)=>s+y,0),
pt=(a,k)=>E2(N(ev(a[0])),v=>{const n=ok(Math.floor(v));return n&&n.e?n:new Date((n-25569)*864e5)['getUTC'+['FullYear','Month','Date'][k]]()+(k===1?1:0)}),
sd=(a,l)=>E2(S(ev(a[0])),t=>E2(a[1]?Z(a[1]):1,n=>n<0?V:l?t.slice(0,n):n?t.slice(-n):'')),
lk=a=>{const v=ev(a[0]);if(v&&v.e)return v;if(v===null)return NA;const q=rt(a[1]);return q?[v,q]:V},
F={SUM:a=>E2(ns(a),x=>fi(sm(x))),AVERAGE:a=>E2(ns(a),x=>x.length?fi(sm(x)/x.length):D0),MIN:a=>E2(ns(a),x=>x.length?Math.min(...x):0),MAX:a=>E2(ns(a),x=>x.length?Math.max(...x):0),
COUNT:a=>a.reduce((n,x)=>n+(q=>q?al(q).filter(v=>T(v,'number')).length:(v=>T(v,'number')||T(v,'boolean')||T(v,'string')&&!(N(v)&&N(v).e))(ev(x)))(rt(x)),0),
IF:a=>(c=>c&&c.e?c:c?ev(a[1]):a[2]?ev(a[2]):false)(B(ev(a[0]))),
VLOOKUP:a=>{const h=lk(a);if(h&&h.e)return h;const[v,q]=h,c=Z(a[2]);if(c&&c.e)return c;const ap=a[3]?B(ev(a[3])):true;if(ap&&ap.e)return ap;if(c<1)return V;if(c>q.c2-q.c1+1)return RF;const k=lo(v,al({...q,c2:q.c1}),ap?1:0);return k<0?NA:gt(q.c1+c-1,q.r1+k)},
INDEX:a=>{const q=rt(a[0]);if(!q)return V;const r=Z(a[1]),c=a[2]?Z(a[2]):1;if(r&&r.e)return r;if(c&&c.e)return c;return!a[2]&&q.r1===q.r2&&q.c2>q.c1?pk(q,1,r):pk(q,r,c)},
MATCH:a=>{const h=lk(a);if(h&&h.e)return h;const[v,q]=h,t=a[2]?E2(Z(a[2]),Math.sign):1;if(t&&t.e)return t;if(q.r1!==q.r2&&q.c1!==q.c2)return NA;const k=lo(v,al(q),t);return k<0?NA:k+1},
CONCAT:a=>{let s='';for(const n of a)for(const v of rt(n)?al(rt(n)):[ev(n)]){const t=S(v);if(t&&t.e)return t;s+=t}return s},
LEFT:a=>sd(a,1),RIGHT:a=>sd(a,0),LEN:a=>E2(S(ev(a[0])),t=>t.length),
DATE:a=>{const p=a.map(n=>Z(n)),e=p.find(v=>v&&v.e);if(e)return e;if(p[0]<1900||p[0]>9999)return NU;return ok(Date.UTC(p[0],p[1]-1,p[2])/864e5+25569)},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)},
AC={IF:203,VLOOKUP:304,INDEX:203,MATCH:203,LEFT:102,RIGHT:102,LEN:101,DATE:303,YEAR:101,MONTH:101,DAY:101},
C={'=':o=>o===0,'<>':o=>o!==0,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0},
A={'+':(u,v)=>fi(u+v),'-':(u,v)=>fi(u-v),'*':(u,v)=>fi(u*v),'/':(u,v)=>v===0?D0:fi(u/v),'^':(u,v)=>u===0?v===0?NU:v<0?D0:0:fi(Math.pow(u,v))};
function ev(n){const[k,a,b,c]=n;if(k==='l')return a;if(k==='w')return NM;if(k==='g')return b?gt(a.c1,a.r1):V;
if(k==='n'){if(a==='+')return ev(b);return E2(N(ev(b)),x=>x?-x:0)}
if(k==='p')return E2(N(ev(a)),x=>x/100);
if(k==='f'){const f=F[a];if(!f)return NM;const g=AC[a]||199;return b.length<(g/100|0)||b.length>g%100?V:f(b)}
const x=ev(b),y=ev(c);if(a==='&')return E2(S(x),s=>E2(S(y),t=>s+t));
if(C[a]){if(x&&x.e)return x;if(y&&y.e)return y;return C[a](ord(x,y))}
const u=N(x);if(u&&u.e)return u;const v=N(y);if(v&&v.e)return v;return A[a](u,v)}
const fm=v=>v&&v.e?v.e:T(v,'string')?JSON.stringify(v):T(v,'boolean')?(v?'TRUE':'FALSE'):v==null?'0':v+'';
for(const[k,x]of cs)if(x.n){const out=new Set;for(const q of x.f)ee(q,k2=>cs.get(k2)?.n&&out.add(k2));dp[k]=out}
for(const k in dp)if(rc(k,+k,{}))cc[k]=1;
return od.map(ref=>`${ref}\t${fm(gt(...at(ref)))}\n`).join('')}
for(const id of readdirSync(I)){const o=O+'/'+id;try{mkdirSync(o,{recursive:true});writeFileSync(o+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')))}catch{}}
