const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('www/labs/pitagoras.html','utf8');
const src=html.match(/<script>([\s\S]*?)<\/script>/)[1];
const els=new Map();let seq=0,callbacks=new Map();
class El {
 constructor(id){this.id=id;this.textContent='';this.value='';this.dataset={};this.attributes={};this.handlers={};this.children=[];this.style={setProperty:(k,v)=>{this.style[k]=v}}}
 setAttribute(k,v){this.attributes[k]=v} getAttribute(k){return this.attributes[k]}
 addEventListener(k,fn){this.handlers[k]=fn} dispatch(k){this.handlers[k]?.({key:'Enter'})}
 replaceChildren(){for(const k of [...els.keys()])if(k.startsWith('range-')||k.startsWith('num-'))els.delete(k);this.children=[]}
 append(n){this.children.push(n)}
 set innerHTML(s){this._html=s;for(const match of s.matchAll(/<input[^>]*id="([^"]+)"[^>]*min="([^"]+)"[^>]*max="([^"]+)"[^>]*>/g)){const e=new El(match[1]);e.min=match[2];e.max=match[3];els.set(e.id,e)}} get innerHTML(){return this._html}
 get valueAsNumber(){return this.value===''?NaN:Number(this.value)}
 blur(){this.dispatch('change')}
}
for(const match of html.matchAll(/\bid="([^"]+)"/g))els.set(match[1],new El(match[1]));
const modes=['c','a','b'].map(k=>{const b=new El('mode'+k);b.dataset.mode=k;return b});
const document={getElementById:id=>els.get(id)??null,createElement:()=>new El('temp'),querySelectorAll:s=>s==='[data-mode]'?modes:[]};

const timeouts=new Map();let timerId=0;
const ctx=vm.createContext({document,Intl,Math,Number,console,setTimeout:(cb,ms)=>{const id=++timerId;timeouts.set(id,{cb,ms});return id},clearTimeout:id=>timeouts.delete(id)});
vm.runInContext(src,ctx);
const result=()=>els.get('result').textContent;
const setRange=(k,value)=>{const e=els.get('range-'+k);e.value=String(value);e.dispatch('input')};
const mode=k=>modes.find(b=>b.dataset.mode===k).dispatch('click');
assert.equal(result(),'5 m');
assert.equal(els.get('areaSum').textContent,'25 m²');assert.equal(els.get('areaC').textContent,'25 m²');
function polygonArea(id){const p=els.get(id).getAttribute('points').split(' ').map(s=>s.split(',').map(Number));let sum=0;for(let i=0;i<p.length;i++){const j=(i+1)%p.length;sum+=p[i][0]*p[j][1]-p[j][0]*p[i][1]}return Math.abs(sum/2)}
function verifyGeometry(){const a=polygonArea('sqA'),b=polygonArea('sqB'),c=polygonArea('sqC');assert(Math.abs(a+b-c)<.5,'diagram areas must be equal');assert(Math.abs(polygonArea('tri')-Math.sqrt(a*b)/2)<.5,'triangle must be right-angled')}
verifyGeometry();setRange('a',6);setRange('b',8);assert.equal(result(),'10 m');verifyGeometry();
mode('a');assert.equal(result(),'6 m');setRange('c',5);assert.equal(result(),'—');assert.equal(els.get('show').disabled,true);assert.equal(els.get('invalid').hidden,false);setRange('c',10);assert.equal(result(),'6 m');verifyGeometry();
mode('b');assert.equal(result(),'8 m');els.get('reset').dispatch('click');assert.equal(result(),'5 m');verifyGeometry();
els.get('show').dispatch('click');assert.equal(els.get('canvas').className,'canvas highlight-a');for(const [id,t] of [...timeouts].sort((a,b)=>a[1].ms-b[1].ms)){t.cb();timeouts.delete(id)}assert.equal(els.get('canvas').className,'canvas');
for(let i=0;i<1000;i++){const a=.1+Math.random()*12,b=.1+Math.random()*12,c=Math.hypot(a,b);const obj=vm.runInContext('derive("c",'+[a,b,c].join(',')+')',ctx);assert(obj.valid&&Math.abs(obj.c-c)<1e-9);for(const mode of ['a','b']){const v=vm.runInContext('derive("'+mode+'",'+[a,b,c].join(',')+')',ctx);assert(v.valid&&Math.abs(v[mode]-(mode==='a'?a:b))<1e-9)}}
assert.equal(vm.runInContext('derive("a",1,4,4).valid',ctx),false);
console.log('PASS: 3000 trios de lados, cálculo dos três modos, casos inválidos, área dos polígonos desenhados, demonstração animada e reinício.');
