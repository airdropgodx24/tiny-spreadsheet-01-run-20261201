import*as S from'node:fs';
const{MAKEFUN_INPUT_DIR:I='/input',MAKEFUN_OUTPUT_DIR:O='/output'}=process.env,[eD,eV,eR,eN,eA,eU,eC]='#DIV/0!,#VALUE!,#REF!,#NAME?,#N/A,#NUM!,#CIRC!'.split(',').map(c=>({e:c}));
const E=v=>v?.e!==undefined,F=x=>isFinite(x)?x:eU,T=v=>typeof v,L=a=>a.length;
const TK=/(\d+(?:\.\d+)?)|("(?:[^"]|"")*")|(\$?[A-Z]\$?[1-9]\d{0,2}(?::\$?[A-Z]\$?[1-9]\d{0,2})?)(?![A-Za-z0-9_.(])|([A-Za-z_][A-Za-z0-9_.]*)|(<>|<=|>=|[-+*/^&=<>%(),])/g,cr=s=>[s.charCodeAt(0)-64,+s.slice(1)],PV=[['=','<>','<','>','<=','>='],['&'],['+','-'],['*','/'],['^']];
let RG;
const ps=src=>{RG=[];const ts=[...src.matchAll(TK)].map(m=>{const j=m.findIndex((x,k)=>k>0&&x!==undefined),v=m[j];return[j,j==1?+v:j==2?v.slice(1,-1).replaceAll('""','"'):j==3?v.replaceAll('$',''):j==4?v.toUpperCase():v]});
let i=0;const io=v=>ts[i]?.[0]==5&&ts[i][1]==v;
const pr=()=>{const t=ts[i++];if(t[0]==1||t[0]==2)return[0,t[1]];
if(t[0]==3){const[a,b]=t[1].split(':').map(cr),g=b?[1,Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1]),0]:[1,a[0],a[1],a[0],a[1],1];RG.push(g);return g}
if(t[0]==4){if(io('(')){i++;const g=[];while(!io(')')){g.push(cm());if(io(','))i++}i++;return[5,t[1],g]}return t[1]=='TRUE'?[0,true]:t[1]=='FALSE'?[0,false]:[2,t[1]]}
const e=cm();i++;return e},un=()=>io('-')||io('+')?[3,ts[i++][1],un()]:pr();
const cm=(l=0)=>{if(l==5){let a=un();while(io('%')){i++;a=[4,a]}return a}let a=cm(l+1);while(ts[i]?.[0]==5&&PV[l].includes(ts[i][1])){const o=ts[i++][1];a=[6,o,a,cm(l+1)]}return a};return cm()};
const wb=text=>{const M=new Map();
for(const ln of text.split('\n'))if(ln){const[ref,s]=ln.split('\t'),[c,r]=cr(ref),x={c,r,ref};
if(s[0]=='='){x.a=ps(s.slice(1));x.g=RG}else x.v=s[0]=="'"?s.slice(1):s=='TRUE'?true:s=='FALSE'?false:/^-?\d+(\.\d+)?$/.test(s)?+s:s;M.set(r*32+c,x)}
const fm=[...M.values()].filter(x=>x.a);
for(const f of fm){const sn=[],st=[f];let h=false;while(L(st)&&!h){const v=st.pop();for(const q of v.g)for(const g of fm)if(g.c>=q[1]&&g.c<=q[3]&&g.r>=q[2]&&g.r<=q[4]){if(g===f){h=true;break}if(!sn.includes(g)){sn.push(g);st.push(g)}}}if(h)f.z=1}
const gt=(c,r)=>{const x=M.get(r*32+c);if(!x)return null;if(!x.a)return x.v;if(x.z)return eC;if(x.v===undefined)x.v=(v=>v===null?0:v===undefined?eV:v)(ev(x.a));return x.v};
const NR=/^\s*([+-]?(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?)\s*(%?)\s*$/,tN=v=>T(v)=='number'?v:v===null?0:E(v)?v:T(v)=='boolean'?v?1:0:(m=>m?m[2]=='%'?+m[1]/100:+m[1]:eV)(NR.exec(v));
const tT=v=>T(v)=='string'?v:v===null?'':E(v)?v:T(v)=='boolean'?v?'TRUE':'FALSE':v===0?'0':String(Number(v.toPrecision(15))),tB=v=>T(v)=='boolean'?v:E(v)?v:v===null?false:T(v)=='number'?v!==0:(u=>u=='TRUE'?true:u=='FALSE'?false:eV)(v.toUpperCase());
const rk=v=>T(v)=='number'?0:T(v)=='string'?1:2,od=(a,b)=>{a=a===null?T(b)=='number'?0:T(b)=='string'?'':false:a;b=b===null?T(a)=='number'?0:T(a)=='string'?'':false:b;const ra=rk(a),rb=rk(b);if(ra!==rb)return ra<rb?-1:1;if(ra==1){const x=a.toLowerCase(),y=b.toLowerCase();return x<y?-1:x>y?1:0}return a<b?-1:a>b?1:0};
const rc=n=>n[0]==1?n:null,cs=q=>{const o=[];for(let r=q[2];r<=q[4];r++)for(let c=q[1];c<=q[3];c++)o.push(gt(c,r));return o};
const ns=g=>{const o=[];for(const a of g){const q=rc(a);if(q){for(const v of cs(q)){if(E(v))return v;if(T(v)=='number')o.push(v)}}else{const v=tN(ev(a));if(E(v))return v;o.push(v)}}return o};
const lk=(v,l,t)=>{let f=-1;for(let k=0;k<L(l);k++){const x=l[k];if(x===null||E(x)||rk(x)!==rk(v))continue;const o=od(x,v);if(t===0){if(o===0)return k}else if(t===1?o<=0:o>=0)f=k;else break}return f};
const W=n=>{const v=tN(ev(n));return E(v)?v:Math.trunc(v)},ct=(a,l,h)=>L(a)>=l&&L(a)<=h,sm=x=>x.reduce((s,y)=>s+y,0),SA=(a,f)=>{const x=ns(a);return E(x)?x:f(x)},mm=(x,hi)=>L(x)?hi?Math.max(...x):Math.min(...x):0;
const pt=(a,k)=>{if(!ct(a,1,1))return eV;let n=tN(ev(a[0]));if(E(n))return n;n=Math.floor(n);if(n<61||n>2958465)return eU;const d=new Date((n-25569)*864e5);return[d.getUTCFullYear(),d.getUTCMonth()+1,d.getUTCDate()][k]},sd=(a,l)=>{if(!ct(a,1,2))return eV;const t=tT(ev(a[0]));if(E(t))return t;const n=L(a)==2?W(a[1]):1;if(E(n))return n;if(n<0)return eV;return l?t.slice(0,n):n===0?'':t.slice(-n)},vq=a=>{const v=ev(a[0]),q=rc(a[1]);return E(v)?v:v===null?eA:q?[v,q]:eV};
const FN={SUM:a=>SA(a,x=>F(sm(x))),AVERAGE:a=>SA(a,x=>L(x)?F(sm(x)/L(x)):eD),MIN:a=>SA(a,x=>mm(x,0)),MAX:a=>SA(a,x=>mm(x,1)),
COUNT:a=>{let n=0;for(const x of a){const q=rc(x);if(q){for(const v of cs(q))if(T(v)=='number')n++}else{const v=ev(x);if(T(v)=='number'||T(v)=='boolean'||(T(v)=='string'&&!E(tN(v))))n++}}return n},
IF:a=>{if(!ct(a,2,3))return eV;const c=tB(ev(a[0]));return E(c)?c:c?ev(a[1]):L(a)==3?ev(a[2]):false},
VLOOKUP:a=>{if(!ct(a,3,4))return eV;const r=vq(a);if(E(r))return r;const[v,q]=r,cl=W(a[2]);if(E(cl))return cl;const ap=L(a)==4?tB(ev(a[3])):true;if(E(ap))return ap;if(cl<1||cl>q[3]-q[1]+1)return cl<1?eV:eR;const k=lk(v,cs([1,q[1],q[2],q[1],q[4]]),ap?1:0);return k<0?eA:gt(q[1]+cl-1,q[2]+k)},
INDEX:a=>{if(!ct(a,2,3))return eV;const q=rc(a[0]);if(!q)return eV;let rw=W(a[1]);if(E(rw))return rw;let cl=L(a)==3?W(a[2]):1;if(E(cl))return cl;if(L(a)<3&&q[2]===q[4]&&q[3]>q[1]){cl=rw;rw=1}if(rw<1||cl<1||rw>q[4]-q[2]+1||cl>q[3]-q[1]+1)return rw<1||cl<1?eV:eR;return gt(q[1]+cl-1,q[2]+rw-1)},
MATCH:a=>{if(!ct(a,2,3))return eV;const r=vq(a);if(E(r))return r;const[v,q]=r;let t=L(a)==3?W(a[2]):1;if(E(t))return t;if(q[2]!==q[4]&&q[1]!==q[3])return eA;const k=lk(v,cs(q),Math.sign(t));return k<0?eA:k+1},
CONCAT:a=>{let s='';for(const x of a){const q=rc(x);for(const v of q?cs(q):[ev(x)]){const t=tT(v);if(E(t))return t;s+=t}}return s},LEFT:a=>sd(a,true),RIGHT:a=>sd(a,false),
LEN:a=>{if(!ct(a,1,1))return eV;const t=tT(ev(a[0]));return E(t)?t:L(t)},
DATE:a=>{if(!ct(a,3,3))return eV;const p=a.map(W),er=p.find(E);if(er)return er;if(p[0]<1900||p[0]>9999)return eU;const sr=Date.UTC(p[0],p[1]-1,p[2])/864e5+25569;return sr<61||sr>2958465?eU:sr},
YEAR:a=>pt(a,0),MONTH:a=>pt(a,1),DAY:a=>pt(a,2)};
const bi=(op,a,b)=>{if(op=='&'){const s=tT(a);if(E(s))return s;const t=tT(b);return E(t)?t:s+t}
if(!'&+-*/^'.includes(op)){if(E(a))return a;if(E(b))return b;const o=od(a,b);return[o===0,o!==0,o<0,o>0,o<=0,o>=0][PV[0].indexOf(op)]}
const x=tN(a),y=tN(b);if(E(x))return x;if(E(y))return y;
return op=='+'?F(x+y):op=='-'?F(x-y):op=='*'?F(x*y):op=='/'?y===0?eD:F(x/y):x===0&&y===0?eU:x===0&&y<0?eD:F(Math.pow(x,y))};
const ev=n=>{const k=n[0];if(k==0)return n[1];if(k==1)return n[5]?gt(n[1],n[2]):eV;if(k==2)return eN;
if(k==3)return n[1]=='+'?ev(n[2]):(x=>E(x)?x:x===0?0:-x)(tN(ev(n[2])));
if(k==4){const x=tN(ev(n[1]));return E(x)?x:x/100}
if(k==5)return n[1]in FN?FN[n[1]](n[2]):eN;return bi(n[1],ev(n[2]),ev(n[3]))};
return fm.map(x=>x.ref+'\t'+(v=>E(v)?v.e:T(v)=='boolean'?v?'TRUE':'FALSE':T(v)=='string'?JSON.stringify(v):v===null?'0':String(v===0?0:v))(gt(x.c,x.r))+'\n').join('')};
for(const id of S.readdirSync(I).sort()){S.mkdirSync(O+'/'+id,{recursive:true});S.writeFileSync(O+'/'+id+'/values.txt',wb(S.readFileSync(I+'/'+id+'/workbook.txt','utf8')))}
