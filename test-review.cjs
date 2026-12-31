const assert=require('node:assert/strict'),vm=require('node:vm'),fs=require('node:fs');
const listeners={},root={innerHTML:'',addEventListener(n,f){listeners[n]=f}};
const data=new Map([['mathema.profile.v1',JSON.stringify({name:'Teste',xp:130,total:13,correct:13,sessions:2,topics:{add:{attempts:5,correct:5,level:2,mastered:true,stage:1,due:'2026-12-30'}},days:{},track:'math',goal:15})]]);
const document={querySelector:s=>s==='#app'?root:null,documentElement:{dataset:{}}};
const c=vm.createContext({document,window:{scrollTo(){},matchMedia(){return {matches:false,addEventListener(){}}}},localStorage:{getItem:k=>data.get(k),setItem:(k,v)=>data.set(k,v)},console,alert:s=>{throw Error(s)},confirm:()=>true});
const run=s=>vm.runInContext(s,c);
for(const f of ['questions','physics','mentors','lessons','app'])run(fs.readFileSync('www/'+f+'.js','utf8'));
const click=d=>listeners.click({target:{closest:()=>({dataset:d,disabled:false})}});
const change=(id,value)=>listeners.change({target:{id,value}});
assert.equal(run('state.xp'),130);
assert.equal(document.documentElement.dataset.theme,'dark');
click({page:'settings'});change('theme','light');assert.equal(document.documentElement.dataset.theme,'light');
change('theme','auto');assert.equal(document.documentElement.dataset.theme,'light');
change('theme','dark');assert.equal(document.documentElement.dataset.theme,'dark');
click({page:'home'});click({study:'mul'});assert.match(root.innerHTML,/REGRAS E FÓRMULAS/);assert.match(root.innerHTML,/Exemplos resolvidos/);
click({start:'mul'});assert.equal(run('page'),'quiz');
let i=run('quiz.items[quiz.index].options.indexOf(quiz.items[quiz.index].correct)');click({option:String(i)});click({action:'check'});assert.match(root.innerHTML,/Mais sobre a regra/);assert.equal(run('state.xp'),140);
click({action:'quit'});assert.equal(run('page'),'home');
click({page:'labs'});for(const id of ['p_force','pyth','int']){
 click({lab:id});assert.equal(run('page'),'lab');assert.match(root.innerHTML,/iframe/);click({page:'labs'});
 click({study:id});assert.match(root.innerHTML,/NO DIA A DIA/);assert.match(root.innerHTML,/Abrir simulador/);click({lab:id});assert.equal(run('labBack'),'study');click({page:'study'});assert.equal(run('studyId'),id);click({action:'back-origin'});assert.equal(run('page'),'labs');
}
let topics=run('ALL_TOPICS'), count=0;
assert.equal(topics.length,51);assert.equal(run('Object.keys(LESSONS).length'),51);
for(const t of topics){click({study:t.id});for(const x of ['REGRAS E FÓRMULAS','NO DIA A DIA','Exemplos resolvidos','Mais sobre o conceito','Mais · por que funciona?'])assert.ok(root.innerHTML.includes(x),t.id+' '+x);
 const l=run('LESSONS['+JSON.stringify(t.id)+']');assert.ok(l.formula&&l.rules&&l.use&&l.more&&l.examples.every(e=>e.problem&&e.steps.length>=2&&e.result&&e.more),t.id);
}
click({page:'mentors'});run("setTrack('math')");assert.equal(run('page'),'mentors');assert.equal((root.innerHTML.match(/Mais sobre o mentor/g)||[]).length,6);run("setTrack('physics')");assert.equal(run('page'),'mentors');assert.equal((root.innerHTML.match(/Mais sobre o mentor/g)||[]).length,6);run("setTrack('math')");
for(const file of run('Object.values(MENTOR_IMAGES)'))assert.ok(fs.existsSync('www/images/'+file));
const parse=p=>Array.from(p.matchAll(/-?\d+(?:,\d+)?/g),m=>Number(m[0].replace(',','.')));
function value(s){s=String(s).replace(',','.');if(s.includes('/')){const [a,b]=s.split('/');return value(a)/value(b)}if(s.startsWith('√'))return Math.sqrt(+s.slice(1));if(s.includes('π'))return Number(s.replace('π','')||1)*Math.PI;return +s}
const rad={'π/6':Math.PI/6,'π/4':Math.PI/4,'π/3':Math.PI/3,'π/2':Math.PI/2,'2π/3':2*Math.PI/3,'π':Math.PI};
function expected(id,p){let [a,b,d,e]=parse(p);
 switch(id){
 case 'add':return p.includes('−')?a-b:a+b;
 case 'mul':return a*b;
 case 'div':return a/b;
 case 'frac':{const left=a/b,right=d/e;return p.includes(' + ')?left+right:p.includes(' − ')?left-right:p.includes(' × ')?left*right:left/right}
 case 'decimal':return a+b;
 case 'pct':return b*a/100;
 case 'pow':return p.includes('√')?Math.sqrt(a):a**b;
 case 'expr':return a+b*d;
 case 'gcd':{let candidate=Math.min(a,b);while(a%candidate||b%candidate)candidate--;return candidate}
 case 'linear':return (d-b)/a;
 case 'system':return (a+b)/2;
 case 'quad':return (a+Math.sqrt(a*a-4*b))/2;
 case 'ineq':return 'x > '+(d-b)/a;
 case 'area':return p.startsWith('Volume')?a*b*d:a*b;
 case 'pyth':return Math.hypot(a,b);
 case 'angle':return 180-a-b;
 case 'fun':return a*(p.includes('x²')?d*d:d)+b;
 case 'expo':return Math.log(b)/Math.log(a);
 case 'log':return Math.log(a)/Math.log(b);
 case 'trig':return p.includes('sen')?Math.sin(a*Math.PI/180):p.includes('cos')?Math.cos(a*Math.PI/180):Math.tan(a*Math.PI/180);
 case 'rad':return a*Math.PI/180;
 case 'mean':{const v=[a,b,d,e].sort((a,b)=>a-b);return p.includes('Mediana')?(v[1]+v[2])/2:v.reduce((x,y)=>x+y)/4;}
 case 'prob':return a/(a+b);
 case 'comb':{let n=0;for(let i=0;i<a;i++)for(let j=i+1;j<a;j++)n++;return n}
 case 'lim':return p.includes('x²')?2*a:a*b+d;
 case 'der':return a*b+'x^'+(b-1);
 case 'int':return p.startsWith('Calcule')?a/(b+1)*(e**(b+1)-d**(b+1)):(a/(b+1))+'x^'+(b+1)+' + C';
 case 'vec':return a*d+b*e;
 case 'mat':return a*e-b*d;
 case 'ode':return d+'e^('+a+'x)';
 case 'p_units':return p.includes('km/h')?a/3.6:a*1000;
 case 'p_speed':return a/b;
 case 'p_acc':return p.includes('distância')?a*b*b/2:a/b;
 case 'p_force':return p.includes('uniforme')?'É igual a zero':p.includes('parede')?a:a*b;
 case 'p_work':return p.includes('potência')?a/b:a*b;
 case 'p_energy':return p.includes('potencial')?a*b*d:a*b*b/2;
 case 'p_momentum':return a*b;
 case 'p_temp':return a+273.15;
 case 'p_heat':return a*b*d;
 case 'p_gas':return b/2;
 case 'p_carnot':return (1-a/b)*100;
 case 'p_ohm':return p.startsWith('Tensão')?a/b:a*b;
 case 'p_power':return p.includes('kWh')?a*b/1000:a*b;
 case 'p_res':return a+b;
 case 'p_flux':return a*b/d;
 case 'p_wave':return a*b;
 case 'p_period':return 1/a;
 case 'p_light':return a;
 case 'p_mass':return 9*d;
 case 'p_rel':return p.startsWith('Na relatividade')?'Velocidade da luz':p.startsWith('Em relação')?'Marca menos tempo':'E = mc²';
 case 'p_half':return a*Math.pow(.5,d/b);
 default:throw Error(id)
 }
}
for(const t of topics)for(let l=1;l<=3;l++)for(let j=0;j<300;j++){
 const q=run('generate('+JSON.stringify(t.id)+','+l+')');
 try{
 assert.equal(new Set(q.options).size,4);
 let ans=expected(t.id,q.prompt);
 const match=opt=>typeof ans==='string'?opt===ans:Math.abs((t.id==='rad'?rad[opt]:value(opt))-ans)<1e-6;
 assert.ok(match(q.correct),'Resposta incorreta: '+q.correct+' vs '+ans);
 assert.equal(q.options.filter(match).length,1,'Mais ou menos de uma alternativa correta');
 count++;
 }catch(e){console.log(t.id,l,q);throw e}
}
assert.equal(run('state.xp'),140);assert.equal(JSON.parse(data.get('mathema.profile.v1')).goal,15);
console.log('OK: 51 conteúdos renderizados, 11 histórias e imagens, navegação de 3 laboratórios, temas, progresso preservado e '+count+' questões verificadas por cálculo independente.');
