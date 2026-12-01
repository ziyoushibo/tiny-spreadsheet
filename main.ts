import fs from'fs'
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env
const e=n=>{throw[n]},E=Array.isArray
const TOK=/\s*(?:(\d+\.?\d*)|("([^"]|"")*")|((\$?[A-Z]\$?\d+:)?\$?[A-Z]\$?\d+)(?![\w.(])|(\w[\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y
const at=s=>(s=s.replaceAll('$',''),{c:s.charCodeAt()-64,r:+s.slice(1)})
function P(s){const t=[];let m;TOK.lastIndex=0;while(m=TOK.exec(s))t.push(m[1]?'N'+m[1]:m[2]?'S'+m[2].slice(1,-1).replaceAll('""','"'):m[4]?(m[4].includes(':')?'G':'R')+m[4]:m[6]?'W'+m[6].toUpperCase():m[7]);let i=0;const lv='<=<>=>= & +- */ ^'.split(' ');const ex=d=>{let a,u=()=>d>3?un():ex(d+1);a=u();while(lv[d].includes(t[i]))a=['b',t[i++],a,u()];return a};const prim=()=>{const x=t[i++];if('NS'.includes(x[0]))return['l',x[0]<'S'?+x.slice(1):x.slice(1)];if('RG'.includes(x[0])){const v=x.slice(1).split(':'),a=at(v[0]),b=v[1]&&at(v[1]);return b?['g',a.c<b.c?a.c:b.c,a.r<b.r?a.r:b.r,a.c>b.c?a.c:b.c,a.r>b.r?a.r:b.r]:['r',a.c,a.r]}if(x[0]=='W'){if(t[i]=='('){i++;const a=[];while(t[i]!=')'){a.push(ex(0));if(t[i]==',')i++}i++;return['f',x.slice(1),a]}const w=x.slice(1);return w=='TRUE'||w=='FALSE'?['l',w=='TRUE']:['n',w]}const y=ex(0);return i++,y};const un=()=>{let a='+-'.includes(t[i])?['u',t[i++],un()]:prim();while(t[i]=='%'){i++;a=['p',a]}return a};return ex(0)}
function n(t,S,R){const k=t[0];if(k=='r'||k=='g')(k=='r'?S:R).push(t);else if(k=='b'){n(t[2],S,R);n(t[3],S,R)}else if(k=='u'||k=='p')n(t[1+(k=='u')],S,R);else if(k=='f')for(const a of t[2])n(a,S,R)}
function W(text){const A={},d=[];for(const line of text.split('\n').filter(Boolean)){const i=line.indexOf('\t'),r=line.slice(0,i),x=at(r),s=line.slice(i+1);s[0]=='='?(x.a=P(s.slice(1)),d.push(r)):x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;A[x.r*32+x.c]=x}
const Q=Object.values(A).filter(x=>x.a),dep=new Map()
for(const f of Q){const S=[],R=[];n(f.a,S,R);const o=new Set();for(const s of S){const g=A[s[2]*32+s[1]];g?.a&&o.add(g)}for(const q of R)for(const g of Q)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4])o.add(g);dep.set(f,o)}
const circ=new Set()
for(const f of Q){const seen=new Set([f]),st=[f];while(st.length){const v=st.pop();for(const w of dep.get(v)){if(w===f){circ.add(f);st.length=0;break}if(!seen.has(w)){seen.add(w);st.push(w)}}}}
const fin=x=>isFinite(x)?x:e(5)
const V=(c,r)=>{const x=A[r*32+c];if(!x||!x.a)return x?x.v:null;if(circ.has(x))return[6];if(x.v===undefined)try{x.v=J(x.a)??0}catch(y){x.v=y}return x.v}
const NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)([eE][+-]?\d+)?)\s*(%?)\s*$/
const N=v=>{if(typeof v=='string'){const m=NT.exec(v);if(!m)e(1);return +m[1]/(m[4]?100:1)}if(E(v))throw v;return v==null?0:+v}
const T=v=>{if(typeof v=='string')return v;if(v==null)return '';if(E(v))throw v;if(typeof v=='boolean')return v?'TRUE':'FALSE';return''+ +v.toPrecision(15)}
const B=v=>{if(typeof v=='string'){const u=v.toUpperCase();return u=='TRUE'||u=='FALSE'?u=='TRUE':e(1)}if(E(v))throw v;return v==null?false:!!v}
const K=v=>typeof v=='string'?1:typeof v=='number'?0:2
const D=v=>[0,'',false][K(v)]
const O=(a,b)=>{if(a==null)a=b==null?0:D(b);if(b==null)b=D(a);const x=K(a)-K(b),k=K(a);if(x)return x<0?-1:1;if(k==1)return(a=a.toLowerCase())<(b=b.toLowerCase())?-1:a>b?1:0;return a<b?-1:a>b?1:0}
const R=t=>t[0]=='g'?t.slice(1):t[0]=='r'?[t[1],t[2],t[1],t[2]]:null
const G=q=>{const o=[];for(let r=q[1],c;r<=q[3];r++)for(c=q[0];c<=q[2];c++)o.push(V(c,r));return o}
const L=(v,l,t)=>{if(v==null||E(v))return-1;let f=-1,k=-1;for(const x of l){k++;if(x==null||E(x)||K(x)!=K(v))continue;const o=O(x,v);if(!t){if(!o)return k}else if(t>0?o<=0:o>=0)f=k;else break}return f}
const M=a=>{const o=[];for(const t of a){const q=R(t);if(q){for(const v of G(q))if(E(v))throw v;else if(typeof v=='number')o.push(v)}else o.push(N(J(t)))}return o}
const h=x=>Math.trunc(N(J(x)))
const g=(a,l,h)=>a.length>=l&&a.length<=h
const Ar=(f,l,h)=>a=>{if(!g(a,l,h))e(1);return f(a)}
const U=(a,l)=>{if(!g(a,1,2))e(1);const t=T(J(a[0]));const n=a.length==2?h(a[1]):1;if(n<0)e(1);return l?t.slice(0,n):n==0?'':t.slice(-n)}
const Y=k=>a=>{if(!g(a,1,1))e(1);const n=Math.floor(N(J(a[0])));if(n<61||n>2958465)e(5);const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]}
const X=(a,i)=>{const x=M(a);return x.reduce((m,v)=>i&&v>m||!i&&v<m?v:m,x[0]??0)}
const F={SUM:a=>fin(M(a).reduce((s,v)=>s+v,0)),AVERAGE:a=>{const x=M(a);return x.length?fin(x.reduce((s,v)=>s+v,0)/x.length):e(0)},MIN:a=>X(a,0),MAX:a=>X(a,1),
COUNT:a=>{let n=0;for(const x of a){const q=R(x);if(q){for(const v of G(q))if(typeof v=='number')n++;continue}const v=C(x);if(typeof v=='number')n++;else if(typeof v=='boolean'||typeof v=='string'&&NT.test(v))n++}return n},
IF:Ar(a=>{const c=B(J(a[0]));return c?J(a[1]):a.length==3?J(a[2]):false},2,3),
VLOOKUP:Ar(a=>{const v=J(a[0]);if(E(v))throw v;if(v==null)e(4);const q=R(a[1]);if(!q)e(1);const col=h(a[2]);if(col<1)e(1);if(col>q[2]-q[0]+1)e(2);const k=L(v,G([q[0],q[1],q[0],q[3]]),a.length==4?B(J(a[3]))?1:0:1);return k<0?e(4):V(q[0]+col-1,q[1]+k)},3,4),
INDEX:Ar(a=>{const q=R(a[0]);if(!q)e(1);let r=h(a[1]),c=1;if(a.length==3)c=h(a[2]);else if(q[1]==q[3]&&q[2]>q[0]){c=r;r=1}if(r<1||c<1)e(1);if(r>q[3]-q[1]+1||c>q[2]-q[0]+1)e(2);return V(q[0]+c-1,q[1]+r-1)},2,3),
MATCH:Ar(a=>{const v=J(a[0]);if(E(v))throw v;if(v==null)e(4);const q=R(a[1]);if(!q)e(1);const t=a.length==3?h(a[2]):1;if(q[1]!=q[3]&&q[0]!=q[2])e(4);const k=L(v,G(q),t);return k<0?e(4):k+1},2,3),
CONCAT:a=>{let s='';for(const t of a){const q=R(t);for(const v of q?G(q):[J(t)])s+=T(v)}return s},
LEFT:a=>U(a,1),RIGHT:a=>U(a,0),
LEN:Ar(a=>T(J(a[0])).length,1,1),
DATE:Ar(a=>{const[y,m,d]=a.map(h);if(y<1900||y>9999)e(5);const mo=y*12+m-1,yy=Math.floor(mo/12),z=400*(yy<100),s=Date.UTC(yy+z,mo-yy*12,1)/864e5+25569+d-1-z*146097/400;return s!=s||s<61||s>2958465?e(5):s},3,3),
YEAR:Y(0),MONTH:Y(1),DAY:Y(2)}
function Z(op,a,b){if(op=='&')return T(a)+T(b);if('<=>'.includes(op[0])){if(E(a))throw a;if(E(b))throw b;const o=O(a,b);return op=='='?o==0:op=='<>'?o!=0:op=='<'?o<0:op=='>'?o>0:op=='<='?o<=0:o>=0}const x=N(a),y=N(b);if(op=='/')return y==0?e(0):fin(x/y);if(op!='^')return fin(op=='+'?x+y:op=='-'?x-y:x*y);if(!x&&y<=0)e(y?0:5);const p=x**y;return p!=p?e(5):fin(p)}
function J(t){const k=t[0];if(k=='l')return t[1];if(k=='r')return V(t[1],t[2]);if(k=='g')e(1);if(k=='n')e(3);if(k=='u'){const v=J(t[2]);if(t[1]=='+')return v;const x=N(v);return -x||0}if(k=='p')return N(J(t[1]))/100;if(k=='f')return Object.hasOwn(F,t[1])?F[t[1]](t[2]):e(3);return Z(t[1],C(t[2]),C(t[3]))}
const C=x=>{try{return J(x)}catch(y){return y}}
const $=v=>E(v)?['#DIV/0!','#VALUE!','#REF!','#NAME?','#N/A','#NUM!','#CIRC!'][v[0]]:typeof v=='boolean'?v?'TRUE':'FALSE':typeof v=='string'?JSON.stringify(v):''+(v||0)
return d.map(r=>{const p=at(r);return r+'\t'+$(V(p.c,p.r))+'\n'}).join('')}
fs.readdirSync(I).forEach(id=>(fs.mkdirSync(O+'/'+id,{recursive:true}),fs.writeFileSync(O+'/'+id+'/values.txt',W(fs.readFileSync(I+'/'+id+'/workbook.txt','utf8')))));
