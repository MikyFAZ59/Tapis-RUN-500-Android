const withUnits=require('./with-units.js');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const load = html.slice(html.indexOf('const load='), html.indexOf('const sec='));
const persist = html.slice(html.indexOf('function persistLibrary('), html.indexOf('function mayLeaveEditor(){'));
const history = html.slice(html.indexOf('function openHistoryDb(){'), html.indexOf('async function historyOperation('));

test('existing ClickRun library remains separate from the other application', () => {
 const steps = [{name:'Effort',d:'1:00',s:10,i:2}];
 const library = {'Séance':steps};
 const storage = new Map([
  ['clickrun:lib',JSON.stringify(library)],
  ['lib',JSON.stringify({'Autre':steps})]
 ]);
 const context = withUnits(vm.createContext({
  localStorage:{getItem:key=>storage.get(key) ?? null, setItem:(key,value)=>storage.set(key,value)},
  structuredClone, prog:steps, selectedName:null, lib:{},
  $:id=>id==='name'?{value:'Nouveau brouillon'}:{hidden:true,textContent:''}
 }));
 vm.runInContext(load+persist, context);
 assert.deepEqual(JSON.parse(vm.runInContext("JSON.stringify(load('lib',{}))", context)), library);
 assert.equal(vm.runInContext('persistLibrary({"Séance":prog})', context), true);
 assert.deepEqual(JSON.parse(storage.get('lib')), {'Autre':steps});
});

test('existing ClickRun history database is opened without changing its schema', async () => {
 const existing = {sessions:[{id:'saved-session'}]};
 let opened;
 const context = withUnits(vm.createContext({
  indexedDB:{open(name, version) {
   opened = {name,version};
   const request = {};
   queueMicrotask(()=>{request.result=existing;request.onsuccess();});
   return request;
  }}
 }));
 vm.runInContext(history, context);
 assert.equal(await vm.runInContext('openHistoryDb()', context), existing);
 assert.deepEqual(opened, {name:'clickrun-history',version:1});
 assert.equal(existing.sessions[0].id, 'saved-session');
});
