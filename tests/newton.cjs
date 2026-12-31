const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('www/labs/newton.html','utf8');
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
const modes=['F','m','a'].map(k=>{const b=new El('mode'+k);b.dataset.mode=k;return b});
const document={getElementById:id=>els.get(id)??null,createElement:()=>new El('temp'),querySelectorAll:s=>s==='[data-mode]'?modes:[]};
const ctx=vm.createContext({document,Intl,Math,Number,console,requestAnimationFrame:cb=>{const id=++seq;callbacks.set(id,cb);return id},cancelAnimationFrame:id=>callbacks.delete(id)});
vm.runInContext(src,ctx);
const el=id=>els.get(id);const result=()=>el('result').textContent;
const setRange=(k,v)=>{el('range-'+k).value=String(v);el('range-'+k).dispatch('input')};
const raf=t=>{const a=[...callbacks];callbacks.clear();for(const [id,cb] of a)cb(t)};
assert.equal(result(),'20 N');setRange('m',20);assert.equal(result(),'40 N');setRange('a',3);assert.equal(result(),'60 N');
el('play').dispatch('click');for(let i=0;i<100;i++)raf(i*16);assert(Number(el('distance').textContent.split(' ')[0].replace(',','.'))>0);assert.notEqual(el('cart').getAttribute('transform'),'translate(27.00 0)');
el('play').dispatch('click');assert.equal(el('play').textContent,'▶ Continuar');el('reset').dispatch('click');assert.equal(el('distance').textContent,'0,00 m');
modes[1].dispatch('click');assert.equal(result(),'20 kg');setRange('F',30);assert.equal(result(),'10 kg');modes[2].dispatch('click');assert.equal(result(),'3 m/s²');setRange('F',0);assert.equal(result(),'0 m/s²');el('play').dispatch('click');for(let i=0;i<100;i++)raf(i*16);assert.equal(el('distance').textContent,'0,00 m');el('reset').dispatch('click');

modes[1].dispatch('click');assert.equal(result(),'—');assert.equal(el('play').disabled,true);
assert.match(el('insight').textContent,/não pode ser determinada/);
setRange('F',20);assert.equal(result(),'—');assert.equal(el('play').disabled,true);
setRange('a',2);assert.equal(result(),'10 kg');assert.equal(el('play').disabled,false);
modes[0].dispatch('click');setRange('m',40);setRange('a',10);assert.equal(result(),'400 N');modes[1].dispatch('click');assert.equal(result(),'40 kg');modes[2].dispatch('click');assert.equal(result(),'10 m/s²');
modes[1].dispatch('click');setRange('a',0.5);assert.equal(result(),'800 kg');modes[0].dispatch('click');assert.equal(Number(el('num-m').value),800);assert.equal(result(),'400 N');assert.equal(Number(el('range-m').max),800);
modes[0].dispatch('click');el('num-m').value='10.25';el('num-m').dispatch('change');el('num-a').value='2.3';el('num-a').dispatch('change');assert.equal(Number(el('range-a').value),2.3);assert(Math.abs(vm.runInContext('state.F',ctx)-23.575)<1e-9);
setRange('a',0);assert.equal(result(),'0 N');el('play').dispatch('click');for(let i=0;i<300;i++)raf(i*16);assert.equal(el('distance').textContent,'0,00 m');assert.equal(el('time').textContent,'0,00 s');assert.equal(el('play').disabled,true);assert.match(el('positionLabel').textContent,/permanece em repouso/);
modes[0].dispatch('click');setRange('a',10);el('play').dispatch('click');for(let i=0;i<300;i++)raf(i*16);assert.equal(el('distance').textContent,'25,00 m');assert.match(el('positionLabel').textContent,/25 m concluídos/);
assert(Math.abs(vm.runInContext('state.v',ctx)-Math.sqrt(500))<1e-8);
for(const a of [0.1,0.5,1,2,3.125,5,10]){modes[0].dispatch('click');el('num-a').value=String(a);el('num-a').dispatch('change');el('play').dispatch('click');const expected=Math.sqrt(50/a);for(let i=0;i<Math.ceil(expected/.016)+10;i++)raf(i*16);assert.equal(el('distance').textContent,'25,00 m');assert(Math.abs(vm.runInContext('state.t',ctx)-expected)<1e-9);assert(Math.abs(vm.runInContext('state.v',ctx)-Math.sqrt(50*a))<1e-8);assert.equal(el('play').textContent,'▶ Simular novamente');}
for(let i=0;i<2000;i++){let m=0.1+Math.random()*1000,a=Math.random()*300,F=m*a;
 for(const [mode,k,v] of [['F','F',F],['m','m',m],['a','a',a]]){const actual=vm.runInContext('derive('+JSON.stringify(mode)+','+[F,m,a].join(',')+')',ctx);assert(actual.valid);assert(Math.abs(actual[k]-v)<=1e-10*Math.max(1,v));}
}
console.log('PASS: 6,000 checks of inverse calculations; zero/indeterminate cases, positive mass, decimal control synchronization, preserve state across modes, 25 m reached with seven distinct positive accelerations, zero acceleration stays stationary, animation endpoints, pause and reset.');
