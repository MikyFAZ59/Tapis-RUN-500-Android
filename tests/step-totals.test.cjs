const withUnits=require('./with-units.js');
const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const code = html.slice(html.indexOf('function effortStats('), html.indexOf('const formatDistance='));

test('effortStats totals every step and derives climb for old sessions', () => {
 const context = withUnits(vm.createContext({}));
 vm.runInContext(code, context);
 context.session = {
  pts: Array.from({length: 10}, (_, i) => ({e: i * 2, hr: 100 + i})),
  laps: [{from: 0, T: 3, D: 30, type: 'warmup', U: 2}, {from: 3, T: 3, D: 30, type: 'effort'}, {from: 6, T: 4, D: 40, type: 'recovery'}]
 };
 const result = vm.runInContext('effortStats(session)', context);
 assert.equal(result.efforts.length, 1);
 assert.equal(result.climb, 6);
 assert.equal(result.steps.length, 3);
 assert.equal(result.all.duration, 10);
 assert.equal(result.all.climb, 16);
});

const profilesLogic = html.slice(html.indexOf('// profils : logique'), html.indexOf('// fin de la logique des profils'));

test('heart-rate zones use the profile limits and colors', () => {
 const context = withUnits(vm.createContext({}));
 vm.runInContext(profilesLogic, context);
 const zone = vm.runInContext('(bpm) => zoneIndex(bpm, {...standardProfile("x", "Test"), method: "bpm"})', context);
 assert.deepEqual([100, 118, 119, 137, 138, 155, 156, 173, 174, 200].map(zone), [0, 0, 1, 1, 2, 2, 3, 3, 4, 4]);
});

test('smoothing damps heart-rate spikes and the curve is split by zone color', () => {
 const context = withUnits(vm.createContext({}));
 vm.runInContext(profilesLogic, context);
 context.pts = [{hr: 120}, {hr: 120}, {hr: 180}, {paused: true}, {hr: 120}];
 const smooth = vm.runInContext('smoothedHeartRates(pts)', context);
 assert.equal(smooth[0], 120);
 assert.ok(smooth[2] > 120 && smooth[2] < 135);
 assert.equal(smooth[3], null);
 context.items = [{x: 0, y: 0, bpm: 100}, {x: 1, y: 1, bpm: 100}, {x: 2, y: 2, bpm: 140}, null, {x: 4, y: 4, bpm: 180}, {x: 5, y: 5, bpm: 180}];
 const svg = vm.runInContext('heartPaths(items, {...standardProfile("x", "Test"), method: "bpm"}, "")', context);
 assert.equal((svg.match(/<path /g) || []).length, 3);
 assert.match(svg, /stroke="#3dd16b"/);
 assert.match(svg, /stroke="#ff4d4d"/);
});

test('zone limits follow the chosen calculation method', () => {
 const context = withUnits(vm.createContext({}));
 vm.runInContext(profilesLogic, context);
 const ends = vm.runInContext('(method) => zoneEnds({...standardProfile("x", "Test"), method})', context);
 assert.deepEqual([...ends('bpm')], [118, 137, 155, 173]);
 assert.deepEqual([...ends('fcmax')], [114, 133, 152, 171]);
 assert.deepEqual([...ends('rfc')], [137, 148, 160, 173]);
 assert.deepEqual([...ends('lthr')], [143, 151, 160, 168]);
});

test('profiles saved before the calculation methods keep their bpm zones', () => {
 const context = withUnits(vm.createContext({}));
 vm.runInContext(profilesLogic, context);
 context.old = {id: 'p1', name: 'Ancien', maxHr: 185, ends: [110, 130, 150, 170]};
 const result = vm.runInContext('(() => { const p = normalizeProfile(old); return {method: p.method, ends: zoneEnds(p), rest: p.restHr, lthr: p.lthr}; })()', context);
 assert.equal(result.method, 'bpm');
 assert.deepEqual([...result.ends], [110, 130, 150, 170]);
 assert.equal(result.rest, 60);
 assert.equal(result.lthr, 167);
});

test('avatar de profil : initiale, couleur stable et photo valide', () => {
  const context = withUnits(vm.createContext({}));
  vm.runInContext(profilesLogic + ';this.api={profileInitial,avatarColor,validPhoto}', context);
  const { profileInitial, avatarColor, validPhoto } = context.api;
  assert.equal(profileInitial('  marc'), 'M');
  assert.equal(profileInitial(''), '?');
  assert.equal(avatarColor('Marc'), avatarColor('Marc'));
  assert.equal(validPhoto('data:image/jpeg;base64,/9j/4AAQ'), true);
  assert.equal(validPhoto('javascript:alert(1)'), false);
  assert.equal(validPhoto('data:image/jpeg;base64,abc")+x'), false);
  assert.equal(validPhoto(undefined), false);
});
