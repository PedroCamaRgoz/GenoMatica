const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('www/labs/integral.html','utf8');
const source=html.match(/<script>([\s\S]*?)<\/script>/)[1];
class Elem{constructor(id){this.id=id;this.textContent='';this.value='';this.dataset={};this.attrs={};this.handlers={};this.style={setProperty:(k,v)=>{this.style[k]=v}}} setAttribute(k,v){this.attrs[k]=v} addEventListener(k,f){this.handlers[k]=f} dispatch(k){this.handlers[k]?.({key:'Enter'})} blur(){this.dispatch('change')} get valueAsNumber(){return this.value===''?NaN:Number(this.value)}}
const elements=new Map();
for(const match of html.matchAll(/<[^>]*\bid="([^"]+)"[^>]*>/g)){const e=new Elem(match[1]);const min=match[0].match(/min="([^"]+)"/),max=match[0].match(/max="([^"]+)"/);if(min)e.min=min[1];if(max)e.max=max[1];elements.set(e.id,e)}
const methods=['left','mid','right'].map(k=>{const b=new Elem(k);b.dataset.method=k;return b});
let seq=0,intervals=new Map();
const document={getElementById:id=>elements.get(id),querySelectorAll:s=>s==='[data-method]'?methods:[]};
const ctx=vm.createContext({document,Intl,Math,Number,console,setInterval:fn=>{const id=++seq;intervals.set(id,fn);return id},clearInterval:id=>intervals.delete(id)});
vm.runInContext(source,ctx);
const el=id=>elements.get(id),calc=(f,a,b,n,m)=>vm.runInContext('compute('+[JSON.stringify(f),a,b,n,JSON.stringify(m)].join(',')+')',ctx);
const near=(x,y,e=1e-9)=>assert(Math.abs(x-y)<=e*Math.max(1,Math.abs(y)),x+' != '+y);
assert.equal(el('exact').textContent,'9');assert.equal(el('approx').textContent,'11,375');assert.equal(el('error').textContent,'2,375');
methods[1].dispatch('click');assert.equal(el('approx').textContent,'8,9375');
const set=(k,v)=>{el('num-'+k).value=String(v);el('num-'+k).dispatch('change')};
set('a',3);set('b',0);assert.equal(el('exact').textContent,'-9');assert.match(el('note').textContent,/invertido/);assert(!/NaN|Infinity/.test(el('plot').innerHTML));
set('a',0);assert.equal(el('exact').textContent,'0');assert.equal(el('approx').textContent,'0');
el('reset').dispatch('click');
el('function').value='linear';el('function').dispatch('change');assert.equal(el('exact').textContent,'12');
el('function').value='sin';el('function').dispatch('change');set('a',-4);set('b',4);assert.equal(el('exact').textContent,'0');
assert(el('plot').innerHTML.includes('#67d995')&&el('plot').innerHTML.includes('#f2b573'));
el('reset').dispatch('click');el('animate').dispatch('click');assert.equal(el('n').value,1);for(let i=0;i<20;i++)for(const fn of [...intervals.values()])fn();assert.equal(el('n').value,80);assert.equal(intervals.size,0);
const exactOracle={square:(a,b)=>(b-a)*(a*a+a*b+b*b)/3,linear:(a,b)=>(b-a)*(a+b+1),sin:(a,b)=>2*Math.sin((b+a)/2)*Math.sin((b-a)/2),exp:(a,b)=>2*Math.exp(a/2)*Math.expm1((b-a)/2)};
let count=0;
for(let i=0;i<350;i++){let a=-4+8*Math.random(),b=-4+8*Math.random();for(const f of Object.keys(exactOracle)){const n=1+Math.floor(Math.random()*80),right=calc(f,a,b,n,'right'),leftReverse=calc(f,b,a,n,'left');near(right.exact,exactOracle[f](a,b));near(right.approx,-leftReverse.approx);near(right.error,Math.abs(right.approx-right.exact));near(right.rectangles.reduce((sum,z)=>sum+z.area,0),right.approx);near(right.rectangles.reduce((sum,z)=>sum+(z.x1-z.x0),0),b-a);const midpoint=calc(f,a,b,80,'mid'),midReverse=calc(f,b,a,80,'mid');near(midpoint.approx,-midReverse.approx);assert(Math.abs(midpoint.approx-midpoint.exact)<.2);count+=7;}}
console.log('PASS: '+count+' numerical invariants; reference solutions, reversed/equal bounds, three Riemann methods, signed areas, function selector and convergence animation.');
