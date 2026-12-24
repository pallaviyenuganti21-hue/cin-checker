// Run with: node test.js
const assert = require('assert');
const { check, checkList } = require('./cin.js');
const Y = 2026;
const ok = v => assert.ok(check(v, Y).valid, 'should be valid: ' + v);
const bad = (v, word) => { const r = check(v, Y); assert.ok(!r.valid && r.errors.join(' ').includes(word), v + ' -> ' + r.errors); };
ok('L17110MH1973PLC019786'); ok('  l17110mh1973plc019786, '); ok('AAA-1234'); ok('aab – 9032');
bad('AAA1234', 'hyphen'); bad('AAA-123', 'LLPIN');
bad('L17110MH1973PLC01978', '20'); bad('X17110MH1973PLC019786', 'L or U');
bad('LI7110MH1973PLC019786', 'industry'); bad('L17110XX1973PLC019786', 'state');
bad('L17110MH2027PLC019786', 'future'); bad('L17110MH1700PLC019786', 'early');
bad('L17110MH1973ABC019786', 'company type'); bad('L17110MH1973PLC0197O6', 'registration');
bad('<script>alert(1)</script>', '21');
const list = checkList('AAA-1234\r\n\r\naaa-1234', Y);
assert.equal(list.length, 2); assert.equal(list[1].line, 3); assert.ok(list[1].notes[0].includes('line 1'));
assert.equal(checkList('  \n \n', Y).length, 0);
console.log('All tests passed');
