const {test} = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const code = html.slice(html.indexOf('function effortStats('), html.indexOf('const formatDistance='));

test('effortStats totals every step and derives climb for old sessions', () => {
 const context = vm.createContext({});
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
