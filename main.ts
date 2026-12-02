import{mkdirSync,readdirSync,readFileSync,writeFileSync}from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env;
const TOK=/\s*(?:(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const at=s=>[s.charCodeAt(0)-64,+s.slice(1)],er=c=>({e:c}),isE=v=>v!==null&&typeof v==='object'&&v.e!==undefined,T=(v,t)=>typeof v===t,E2=(v,f)=>isE(v)?v:f(v);
const[V,D0,RF,NM,NA,NU,CI]='#VALUE! #DIV/0! #REF! #NAME? #N/A #NUM! #CIRC!'.split(' ').map(er);
let RS=[];
function parse(src){const ts=[];let m,i=0;RS=[];while(m=TOK.exec(src))ts.push(m);
const op=v=>ts[i]?.[5]===v;
const prim=()=>{const t=ts[i++];if(t[1])return['l',+t[1]];if(t[2])return['l',t[2].slice(1,-1).replaceAll('""','"')];
if(t[3]){const[p,q=p]=t[3].replaceAll('$','').split(':').map(at),g={c1:Math.min(p[0],q[0]),r1:Math.min(p[1],q[1]),c2:Math.max(p[0],q[0]),r2:Math.max(p[1],q[1])};RS.push(g);return['g',g,p===q];}
if(t[4]){const w=t[4].toUpperCase(),args=[];if(!op('('))return['TRUE','FALSE'].includes(w)?['l',w==='TRUE']:['w',w];for(i++;!op(')');op(',')&&i++)args.push(E(0));i++;return['f',w,args];}
const e=E(0);i++;return e;};
const un=()=>{let a=op('-')||op('+')?['n',ts[i++][5],un()]:prim();for(;op('%');i++)a=['p',a];return a;};
const PR={'^':5,'*':4,'/':4,'+':3,'-':3,'&':2,'=':1,'<>':1,'<':1,'>':1,'<=':1,'>=':1};
const E=r=>{let a=un();while(ts[i]&&PR[ts[i][5]]>r){const o=ts[i++][5];a=['b',o,a,E(PR[o])];}return a;};return E(0);}
function W(text){const cells=new Map(),order=[];
for(const line of text.split('\n'))if(line){const[ref,s]=line.split('\t'),[c,r]=at(ref),x={};
if(s[0]==='=')(x.ast=parse(s.slice(1))),x.refs=RS,order.push(ref);else x.v=s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;cells.set(r*32+c,x);}
const circ={},deps={},each=(q,f)=>{for(let r=q.r1;r<=q.r2;r++)for(let c=q.c1;c<=q.c2;c++)f(r*32+c,c,r);};
for(const[k,x]of cells)if(x.ast){const out=new Set();for(const q of x.refs)each(q,k2=>{const y=cells.get(k2);if(y&&y.ast)out.add(k2);});deps[k]=out;}
const reach=(f,t,s)=>{for(const x of deps[f]??[])if(x===t||!s[x]&&(s[x]=1)&&reach(x,t,s))return 1;};
for(const k in deps)if(reach(k,+k,{}))circ[k]=1;
const get=(c,r)=>{const k=r*32+c,x=cells.get(k);if(!x)return null;if(x.v===undefined)x.v=(v=>v===null?0:v===undefined?V:v)(circ[k]?CI:ev(x.ast));return x.v;};
const N=v=>T(v,'number')?v:v===null?0:isE(v)?v:T(v,'boolean')?(v?1:0):(m=>m===null?V:m[2]==='%'?+m[1]/100:+m[1])(/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/.exec(v));
const S=v=>T(v,'string')?v:v===null?'':isE(v)?v:T(v,'boolean')?(v?'TRUE':'FALSE'):Number(v.toPrecision(15))+'';
const B=v=>T(v,'boolean')?v:isE(v)?v:v===null?false:T(v,'number')?v!==0:(u=>u==='TRUE'?true:u==='FALSE'?false:V)(v.toUpperCase());
const fin=x=>isFinite(x)?x:NU,rank=v=>T(v,'number')?0:T(v,'string')?1:2,ok=n=>n<61||n>2958465?NU:n;
const ord=(a,b)=>{const d=(x,y)=>x===null?[0,'',false][rank(y)]:x;a=d(a,b);b=d(b,a);const ra=rank(a),rb=rank(b);if(ra!==rb)return ra<rb?-1:1;if(ra===1){a=a.toLowerCase();b=b.toLowerCase();return a<b?-1:a>b?1:0;}return Math.sign(Number(a)-Number(b));};
const rect=n=>n[0]==='g'?n[1]:null,all=q=>{const o=[];each(q,(k,c,r)=>o.push(get(c,r)));return o;};
const nums=a=>{const out=[];for(const n of a){const q=rect(n);if(q)for(const v of all(q)){if(isE(v))return v;if(T(v,'number'))out.push(v);}else{const v=N(ev(n));if(isE(v))return v;out.push(v);}}return out;};
const look=(v,l,t)=>{let f=-1;for(let k=0;k<l.length;k++){const x=l[k];if(x===null||isE(x)||rank(x)!==rank(v))continue;const o=ord(x,v);if(!t){if(o===0)return k;continue;}if(t>0?o<=0:o>=0)f=k;else break;}return f;};
const pick=(q,r,c)=>r<1||c<1?V:r>q.r2-q.r1+1||c>q.c2-q.c1+1?RF:get(q.c1+c-1,q.r1+r-1);
const Z=n=>E2(N(ev(n)),Math.trunc),sum=x=>x.reduce((s,y)=>s+y,0),agg=(a,f)=>{const x=nums(a);return isE(x)?x:f(x);};
const part=(a,k)=>E2(N(ev(a[0])),v=>{const n=ok(Math.floor(v));return isE(n)?n:new Date((n-25569)*864e5)['getUTC'+['FullYear','Month','Date'][k]]()+(k===1?1:0);});
const side=(a,left)=>E2(S(ev(a[0])),t=>E2(a[1]?Z(a[1]):1,n=>n<0?V:left?t.slice(0,n):n?t.slice(-n):''));
const lk=a=>{const v=ev(a[0]);if(isE(v))return v;if(v===null)return NA;const q=rect(a[1]);return q?[v,q]:V;};
const F={SUM:a=>agg(a,x=>fin(sum(x))),AVERAGE:a=>agg(a,x=>x.length?fin(sum(x)/x.length):D0),MIN:a=>agg(a,x=>x.length?Math.min(...x):0),MAX:a=>agg(a,x=>x.length?Math.max(...x):0),
COUNT:a=>a.reduce((n,x)=>n+(q=>q?all(q).filter(v=>T(v,'number')).length:(v=>T(v,'number')||T(v,'boolean')||T(v,'string')&&!isE(N(v))?1:0)(ev(x)))(rect(x)),0),
IF:a=>(c=>isE(c)?c:c?ev(a[1]):a[2]?ev(a[2]):false)(B(ev(a[0]))),
VLOOKUP:a=>{const h=lk(a);if(isE(h))return h;const[v,q]=h;const c=Z(a[2]);if(isE(c))return c;const ap=a[3]?B(ev(a[3])):true;if(isE(ap))return ap;if(c<1)return V;if(c>q.c2-q.c1+1)return RF;const k=look(v,all({...q,c2:q.c1}),ap?1:0);return k<0?NA:get(q.c1+c-1,q.r1+k);},
INDEX:a=>{const q=rect(a[0]);if(!q)return V;let r=Z(a[1]),c=a[2]?Z(a[2]):1;if(isE(r))return r;if(isE(c))return c;if(!a[2]&&q.r1===q.r2&&q.c2>q.c1){c=r;r=1;}return pick(q,r,c);},
MATCH:a=>{const h=lk(a);if(isE(h))return h;const[v,q]=h;let t=a[2]?E2(Z(a[2]),Math.sign):1;if(isE(t))return t;if(q.r1!==q.r2&&q.c1!==q.c2)return NA;const k=look(v,all(q),t);return k<0?NA:k+1;},
CONCAT:a=>{let s='';for(const n of a)for(const v of rect(n)?all(rect(n)):[ev(n)]){const t=S(v);if(isE(t))return t;s+=t;}return s;},
LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>E2(S(ev(a[0])),t=>t.length),
DATE:a=>{const p=a.map(n=>Z(n)),e=p.find(isE);if(e)return e;if(p[0]<1900||p[0]>9999)return NU;return ok(Date.UTC(p[0],p[1]-1,p[2])/864e5+25569);},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2)};
const FC={IF:23,VLOOKUP:34,INDEX:23,MATCH:23,LEFT:12,RIGHT:12,LEN:11,DATE:33,YEAR:11,MONTH:11,DAY:11};
const C={'=':o=>o===0,'<>':o=>o!==0,'<':o=>o<0,'>':o=>o>0,'<=':o=>o<=0,'>=':o=>o>=0};
const A={'+':(u,v)=>fin(u+v),'-':(u,v)=>fin(u-v),'*':(u,v)=>fin(u*v),'/':(u,v)=>v===0?D0:fin(u/v),'^':(u,v)=>u===0?(v===0?NU:v<0?D0:0):fin(Math.pow(u,v))};
function ev(n){const[k,a,b,c]=n;if(k==='l')return a;if(k==='w')return NM;if(k==='g')return b?get(a.c1,a.r1):V;
if(k==='n'){if(a==='+')return ev(b);return E2(N(ev(b)),x=>x===0?0:-x);}
if(k==='p')return E2(N(ev(a)),x=>x/100);
if(k==='f'){const g=FC[a];if(g&&(b.length<(g/10|0)||b.length>g%10))return V;return F[a]?F[a](b):NM;}
const x=ev(b),y=ev(c);if(a==='&')return E2(S(x),s=>E2(S(y),t=>s+t));
if(C[a]){if(isE(x))return x;if(isE(y))return y;return C[a](ord(x,y));}
const u=N(x);if(isE(u))return u;const v=N(y);if(isE(v))return v;return A[a](u,v);}
const fmt=v=>isE(v)?v.e:T(v,'string')?JSON.stringify(v):T(v,'boolean')?(v?'TRUE':'FALSE'):v==null?'0':v+'';
return order.map(ref=>`${ref}\t${fmt(get(at(ref)[0],at(ref)[1]))}\n`).join('');}
for(const id of readdirSync(I)){const d=O+'/'+id;mkdirSync(d,{recursive:true});writeFileSync(d+'/values.txt',W(readFileSync(I+'/'+id+'/workbook.txt','utf8')));}
