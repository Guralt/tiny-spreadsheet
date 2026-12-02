import*as f from'node:fs';
const I=process.env.MAKEFUN_INPUT_DIR??'/input',O=process.env.MAKEFUN_OUTPUT_DIR??'/output',E=c=>({e:c}),e=v=>v!==null&&typeof v=='object'&&typeof v.e=='string',V='#VALUE!',D='#DIV/0!',U='#NUM!',Q='#N/A',R='#REF!',M='#NAME?',C='#CIRC!',J=v=>typeof v=='number',S=v=>typeof v=='string',H=v=>typeof v=='boolean',NT=/^\s*([+-]?(\d+\.?\d*|\.\d+)(e[+-]?\d+)?)\s*(%?)\s*$/i,TK=/\s*(?:(\d+\.?\d*)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![\w.(])|([A-Za-z_][\w.]*)|(<>|<=|>=|[-+*/^&=<>%(),]))/y;
const tok=s=>{const o=[];let a=0,m;while(a<s.length){if(!s.slice(a).trim())break;TK.lastIndex=a;m=TK.exec(s);if(!m)throw 0;a=TK.lastIndex;o.push(m[1]?['n',+m[1]]:m[2]?['s',m[2].slice(1,-1).replaceAll('""','"')]:m[3]?['r',m[3].replaceAll('$','')]:m[4]?['w',m[4].toUpperCase()]:['o',m[5]]);}return o;},
prs=s=>{
const t=tok(s);let i=0;
const op=v=>t[i]?.[0]==='o'&&t[i][1]===v,ex=v=>{if(!op(v))throw 0;i++;},bin=(nx,ops)=>()=>{let a=nx();while(t[i]?.[0]==='o'&&ops.includes(t[i][1])){const o=t[i++][1];a=['b',o,a,nx()];}return a;};
const prim=()=>{
const x=t[i++];if(!x)throw 0;
if(x[0]==='n'||x[0]==='s')return['l',x[1]];
if(x[0]==='r'){const z=x[1].split(':').map(s=>[s.charCodeAt(0)-64,+s.slice(1)]),a=z[0],b=z[1];return b?['g',Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])]:['r',...a];}
if(x[0]==='w'){
if(op('(')){i++;const a=[];while(!op(')')){a.push(cmp());if(op(','))i++;}ex(')');return['f',x[1],a];}
if(x[1]==='TRUE'||x[1]==='FALSE')return['l',x[1]==='TRUE'];return['m',x[1]];
}
if(x[1]==='('){const y=cmp();ex(')');return y;}throw 0;
};
const un=()=>op('-')||op('+')?['u',t[i++][1],un()]:prim(),pct=()=>{let a=un();while(op('%')){i++;a=['p',a];}return a;};
const pow=bin(pct,'^'),prd=bin(pow,'*/'),sum=bin(prd,'+-'),cat=bin(sum,'&'),cmp=bin(cat,'=<> <= >=');
const r=cmp();if(t[i]!==undefined)throw 0;return r;
};
const wb=text=>{
const at=[];
for(const line of text.split('\n')){
const m=/^([A-Z])([1-9]\d{0,2})\t(.*)$/.exec(line);if(!m)continue;
const c=m[1].charCodeAt(0)-64,r=+m[2],s=m[3],f=s[0]==='=';at[r*32+c]={c,r,ref:m[1]+m[2],f,a:f?prs(s.slice(1)):null,v:f?undefined:s[0]==="'"?s.slice(1):s==='TRUE'?true:s==='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s};
}
const F=at.filter(x=>x&&x.f),dp=(n,o)=>{
if(n[0]==='r'){const y=at[n[2]*32+n[1]];if(y&&y.f)o.add(y);}else if(n[0]==='g'){for(const y of F)if(y.c>=n[1]&&y.c<=n[3]&&y.r>=n[2]&&y.r<=n[4])o.add(y);}else if(n[0]==='b'){dp(n[2],o);dp(n[3],o);}else if(n[0]==='u')dp(n[2],o);else if(n[0]==='p')dp(n[1],o);else if(n[0]==='f')for(const a of n[2])dp(a,o);
};
for(const x of F){const o=new Set();dp(x.a,o);x.d=o;}for(const x of F){const s=new Set(),t=[...x.d];while(t.length){const z=t.pop();if(z===x){x.i=1;break;}if(!s.has(z)){s.add(z);t.push(...z.d);}}}
const N=v=>{
if(J(v))return v;if(v===null)return 0;if(e(v))return v;if(H(v))return v?1:0;
const m=NT.exec(v);return m?+m[1]/(m[4]?100:1):E(V);
},
T=v=>{
if(S(v))return v;if(v===null)return '';if(e(v))return v;if(H(v))return v?'TRUE':'FALSE';
return+v.toPrecision(15)+'';
},
B=v=>{
if(H(v))return v;if(e(v))return v;if(v===null)return false;if(J(v))return v!==0;
return{TRUE:true,FALSE:false}[v.toUpperCase()]??E(V);
},
rk=v=>J(v)?0:S(v)?1:2,
W=(a,b)=>{
a=a??(J(b)?0:S(b)?'':false);b=b??(J(a)?0:S(a)?'':false);
const x=rk(a),y=rk(b);if(x!==y)return x<y?-1:1;
if(x===1){a=a.toLowerCase();b=b.toLowerCase();}return a<b?-1:a>b?1:0;
},
X=x=>isFinite(x)?x:E(U);
const get=(c,r)=>{
const x=at[r*32+c];if(!x)return null;if(!x.f)return x.v;if(x.i)return E(C);
if(x.v===undefined&&(x.v=ev(x.a))===null)x.v=0;return x.v;
},
P=n=>n[0]==='g'?n:n[0]==='r'?['g',n[1],n[2],n[1],n[2]]:null,
L=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(get(c,r));return o;},
G=args=>{
const o=[];
for(const a of args){
const q=P(a);if(q){for(const v of L(q)){if(e(v))return v;if(J(v))o.push(v);}continue;}
const v=N(ev(a));if(e(v))return v;o.push(v);
}
return o;
},
look=(v,l,t)=>{
let f=-1;for(let k=0;k<l.length;k++){
if(l[k]===null||v===null||e(l[k])||e(v)||rk(l[k])!==rk(v))continue;const o=W(l[k],v);
if(t===0){if(o===0)return k;}else if(t===1?o<=0:o>=0)f=k;else break;
}
return f;
};
const w=v=>e(v)?v:Math.trunc(v),Z=(a,l,h)=>a.length>=l&&a.length<=h,g=a=>w(N(ev(a))),side=(a,l)=>{
if(!Z(a,1,2))return E(V);const t=T(ev(a[0]));if(e(t))return t;
const n=a.length===2?g(a[1]):1;if(e(n))return n;if(n<0)return E(V);
return l?t.slice(0,n):n===0?'':t.slice(-n);
},
part=(a,k)=>{
if(!Z(a,1,1))return E(V);let n=N(ev(a[0]));if(e(n))return n;
n=Math.floor(n);if(!(n>=61&&n<=2958465))return E(U);
const z=new Date((n-25569)*864e5);return[z.getUTCFullYear(),z.getUTCMonth()+1,z.getUTCDate()][k];
};
const Fn={
SUM:a=>{const x=G(a);return e(x)?x:X(x.reduce((s,y)=>s+y,0));},AVERAGE:a=>{const x=G(a);return e(x)?x:x.length?X(x.reduce((s,y)=>s+y,0)/x.length):E(D);},MIN:a=>{const x=G(a);return e(x)?x:x.length?Math.min(...x):0;},MAX:a=>{const x=G(a);return e(x)?x:x.length?Math.max(...x):0;},COUNT:a=>{let n=0;for(const x of a){const q=P(x);if(q){n+=L(q).filter(J).length;continue;}const v=ev(x);if(J(v)||H(v)||(S(v)&&!e(N(v))))n++;}return n;},IF:a=>{if(!Z(a,2,3))return E(V);const c=B(ev(a[0]));if(e(c))return c;return c?ev(a[1]):a.length===3?ev(a[2]):false;},
VLOOKUP:a=>{
if(!Z(a,3,4))return E(V);const v=ev(a[0]);if(e(v))return v;if(v===null)return E(Q);
const q=P(a[1]);if(!q)return E(V);const c=g(a[2]);if(e(c))return c;
const p=a[3]?B(ev(a[3])):true;if(e(p))return p;if(c<1||c>q[3]-q[1]+1)return E(c<1?V:R);
const k=look(v,L(['g',q[1],q[2],q[1],q[4]]),p?1:0);if(k<0)return E(Q);
return get(q[1]+c-1,q[2]+k);
},
INDEX:a=>{
if(!Z(a,2,3))return E(V);const q=P(a[0]);if(!q)return E(V);
let r=g(a[1]);if(e(r))return r;let c=1;
if(a[2]){c=g(a[2]);if(e(c))return c;}else if(q[2]===q[4]&&q[3]>q[1]){c=r;r=1;}
if(r<1||c<1||r>q[4]-q[2]+1||c>q[3]-q[1]+1)return E(r<1||c<1?V:R);
return get(q[1]+c-1,q[2]+r-1);
},
MATCH:a=>{
if(!Z(a,2,3))return E(V);const v=ev(a[0]);if(e(v))return v;if(v===null)return E(Q);
const q=P(a[1]);if(!q)return E(V);let t=a[2]?g(a[2]):1;if(e(t))return t;t=Math.sign(t);
if(q[2]!==q[4]&&q[1]!==q[3])return E(Q);const k=look(v,L(q),t);
return k<0?E(Q):k+1;
},
CONCAT:a=>{let s='';for(const x of a){const q=P(x);for(const v of q?L(q):[ev(x)]){const t=T(v);if(e(t))return t;s+=t;}}return s;},LEFT:a=>side(a,1),RIGHT:a=>side(a,0),LEN:a=>{if(!Z(a,1,1))return E(V);const t=T(ev(a[0]));return e(t)?t:t.length;},
DATE:a=>{
if(!Z(a,3,3))return E(V);const p=a.map(g);for(const v of p)if(e(v))return v;
const[y,m,d]=p;if(y<1900||y>9999)return E(U);
const s=Date.UTC(y,m-1,d)/864e5+25569;return !(s>=61&&s<=2958465)?E(U):s;
},
YEAR:a=>part(a,0),MONTH:a=>part(a,1),DAY:a=>part(a,2),
},
Y={
l:n=>n[1],r:n=>get(n[1],n[2]),g:()=>E(V),m:()=>E(M),
u:n=>{const v=ev(n[2]),x=N(v);return n[1]==='+'?v:e(x)?x:-x||0;},p:n=>{const x=N(ev(n[1]));return e(x)?x:x/100;},f:n=>Fn[n[1]]?Fn[n[1]](n[2]):E(M),b:n=>bn(n[1],ev(n[2]),ev(n[3])),
},
ev=n=>Y[n[0]](n),bn=(o,a,b)=>{
if(o==='&'){const s=T(a);if(e(s))return s;const t=T(b);return e(t)?t:s+t;}
if('=<>'.includes(o[0])){if(e(a))return a;if(e(b))return b;
const r=W(a,b);return{'=':r===0,'<>':r!==0,'<':r<0,'>':r>0,'<=':r<=0,'>=':r>=0}[o];
}
const x=N(a);if(e(x))return x;const y=N(b);if(e(y))return y;
if(o==='+')return X(x+y);if(o==='-')return X(x-y);if(o==='*')return X(x*y);if(o==='/')return y===0?E(D):X(x/y);
if(x===0)return y===0?E(U):y<0?E(D):0;const p=x**y;
return p!==p?E(U):X(p);
},
fv=v=>e(v)?v.e:H(v)?(v?'TRUE':'FALSE'):S(v)?JSON.stringify(v):v===null?'0':v+'';
return F.map(x=>x.ref+'\t'+fv(get(x.c,x.r))+'\n').join('');
};
for(const id of f.readdirSync(I)){
f.mkdirSync(O+'/'+id,{recursive:true});f.writeFileSync(O+'/'+id+'/values.txt',wb(f.readFileSync(I+'/'+id+'/workbook.txt','utf8')));
}
