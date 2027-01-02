const withUnits=require('./with-units.js');
const test=require('node:test'),assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const context=withUnits(vm.createContext({}));
vm.runInContext(html.slice(html.indexOf('// séance similaire : calcul'),html.indexOf('// fin du calcul de la séance similaire'))+';globalThis.make=similarSteps;globalThis.short=similarShort',context);
const step=(type,t,v,g)=>({name:type,type,t,v,g}),V=15,R=9;
const base=[step('warmup',600,R,G0()),...Array.from({length:5},()=>[step('effort',180,V,1),step('recovery',120,R,0)]).flat(),step('cooldown',360,R,0)];
function G0(){return 0}
const efforts=steps=>steps.filter(s=>s.type==='effort'),total=list=>list.reduce((a,s)=>a+s.t,0);
const make=options=>context.make(base,{p:0,parts:{t:Math.abs(options.p||0)},form:'same',seed:0,...options}).steps;

test('the time lever changes the effort volume by the requested percentage',()=>{
 for(const form of ['same','short','long','pyramid'])for(const p of [-10,-5,0,5,10])for(const seed of [0,1,2]){
  const volume=total(efforts(make({form,p,seed})));assert.ok(Math.abs(volume/900-(1+p/100))<.035,`${form} ${p} ${seed}: ${volume}`)
 }
});
test('warm-up and cool-down are kept and durations stay valid',()=>{
 for(const form of ['same','short','long','pyramid']){
  const steps=make({form,p:10});assert.deepEqual([steps[0].t,steps.at(-1).t,steps.at(-1).type],[600,360,'cooldown']);
  assert.ok(steps.every(s=>s.t>0&&s.t%5===0&&Number.isFinite(s.v)))
 }
 assert.ok(efforts(make({form:'short'})).length>5);assert.ok(efforts(make({form:'long'})).length<5)
});
test('speed moves in 0.5 steps, on just enough efforts, and never exceeds the treadmill limit',()=>{
 const steps=make({parts:{v:10},p:10});assert.equal(total(efforts(steps)),900);assert.deepEqual(Array.from(efforts(steps),s=>s.v).sort(),[15,15.5,15.5,15.5,15.5]);
 for(const form of ['same','short','long','pyramid'])for(const p of [-10,-5,5,10])for(const seed of [0,1,2]){
  const list=efforts(make({form,p,seed,parts:{t:1,v:2,g:2}}));assert.ok(list.every(s=>s.v*2%1===0&&s.g*2%1===0&&s.v<=16&&s.g>=0&&s.g<=10),`${form} ${p} ${seed}`)
 }
 const full=context.make(base.map(s=>({...s,v:s.type==='effort'?16:s.v})),{p:10,parts:{v:10},form:'same',seed:0});
 assert.ok(efforts(full.steps).every(s=>s.v===16));assert.equal(full.notes.length,1);
 const odd=context.make([step('effort',300,12.3,1)],{p:5,parts:{v:5},form:'same',seed:0}).steps;assert.equal(odd[0].v,12.5)
});
test('a split difficulty spares the hardest efforts and a pyramid keeps the hill profile',()=>{
 const hills=[[300,12,4],[300,11,6],[240,11,8],[240,10,10],[240,11,6],[240,12,4]].flatMap(([t,v,g])=>[step('effort',t,v,g),step('recovery',120,R,0)]);
 const same=efforts(context.make(hills,{p:10,parts:{v:5,g:5},form:'same',seed:0}).steps);
 assert.deepEqual(Array.from(same,s=>s.v),[12,11.5,11,10,11.5,12]);assert.deepEqual(Array.from(same,s=>s.g),[4.5,6.5,8.5,10,6,4.5]);
 const easier=efforts(context.make(hills,{p:-5,parts:{v:5},form:'same',seed:0}).steps);assert.ok(easier[3].v<10||easier[2].v<11);assert.equal(easier[0].v,12);
 const slopes=Array.from(efforts(context.make(hills,{p:0,parts:{},form:'pyramid',seed:0}).steps),s=>s.g);assert.ok(Math.max(...slopes)>=8&&slopes[0]<=4&&slopes.at(-1)<=4)
});
test('mixed sessions keep each effort when the shape is unchanged, and sessions without effort are refused',()=>{
 const mixed=[step('effort',60,V,1),step('recovery',60,R,0),step('effort',120,R,2)];
 assert.deepEqual(Array.from(context.make(mixed,{p:0,parts:{},form:'same',seed:0}).steps,s=>[s.t,s.v]),[[60,V],[60,R],[120,R]]);
 assert.equal(context.make([step('warmup',60,R,0)],{p:0,parts:{},form:'same',seed:0}),null);
 const single=context.make([step('effort',3000,R,0)],{p:0,parts:{},form:'short',seed:0}).steps;assert.ok(efforts(single).length>1&&single.some(s=>s.type==='recovery'))
});
