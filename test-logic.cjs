const assert = require('node:assert/strict');
const vm=require('node:vm'),fs=require('node:fs');
const store=new Map();
let exported,shared;
function boot(){
 const root={innerHTML:'',addEventListener(){}};
 const c=vm.createContext({document:{querySelector:()=>root},window:{scrollTo(){},Capacitor:{isNativePlatform:()=>true,Plugins:{Filesystem:{async writeFile(o){exported=o;return {uri:'file:///cache/'+o.path}}},Share:{async share(o){shared=o;}}}}},localStorage:{getItem:k=>store.get(k)||null,setItem:(k,v)=>store.set(k,v)},alert:msg=>{throw Error(msg)},console});
 for(const f of ['questions','physics','mentors','lessons','app'])vm.runInContext(fs.readFileSync('www/'+f+'.js','utf8'),c);
 return {root,run:s=>vm.runInContext(s,c)};
}
(async()=>{
 store.set('mathema.profile.v1',JSON.stringify({name:'Teste',xp:50,goal:10,topics:{add:{attempts:5,correct:5,level:2,mastered:true,stage:1,due:'2026-12-30'}},days:{},sessions:1,total:5,correct:5}));
 let a=boot();assert.match(a.root.innerHTML,/GenoMatica/);assert.equal(a.run('state.xp'),50);
 assert.equal(a.run('current().id'),'mul');assert.equal(a.run('MATH_TOPICS.length'),30);assert.equal(a.run('PHYS_TOPICS.length'),21);
 assert.equal(a.run('Object.keys(MENTORS).length'),11);
 for(let i=0;i<150;i++)a.run('for(const t of ALL_TOPICS)for(let l=1;l<=3;l++){const q=generate(t.id,l);if(q.options.length!==4||!q.options.includes(q.correct)||new Set(q.options).size!==4||!q.explain)throw Error(t.id)}');
 a.run("setTrack('physics')");assert.equal(a.run('current().id'),'p_units');assert.match(a.root.innerHTML,/Unidades e conversões/);assert.equal(a.run('state.xp'),50);
 a.run("start(['p_units']);for(let i=0;i<5;i++){quiz.selection=quiz.items[i].correct;check();if(i!==4){quiz.index++;quiz.checked=false;quiz.selection=null}}finish()");
 assert.equal(a.run('state.xp'),100);assert.equal(a.run('state.sessions'),2);assert.equal(a.run('record("p_units").mastered'),true);
 a.run("page='mentors';render()");assert.match(a.root.innerHTML,/Marie Curie/);assert.match(a.root.innerHTML,/DESBLOQUEADO/);
 a.run("page='path';render()");assert.match(a.root.innerHTML,/Termodinâmica/);assert.match(a.root.innerHTML,/Base: Frações/);
 a.run("page='progress';render()");assert.match(a.root.innerHTML,/Física/);
 await a.run('exportProgress()');assert.equal(JSON.parse(exported.data).xp,100);assert.match(shared.files[0],/genomatica/);
 let b=boot();assert.equal(b.run('state.track'),'physics');assert.equal(b.run('state.xp'),100);b.run("setTrack('math')");assert.equal(b.run('current().id'),'mul');
 console.log('OK: 51 temas, 11 mentores, 22.950 questões geradas, mudança de trilha, progresso anterior preservado, progresso de Física salvo e exportação simulada.');
})().catch(e=>{console.error(e);process.exitCode=1});
