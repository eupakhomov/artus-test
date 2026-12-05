const assert = require('assert');
const { sum } = require('./stats');
assert.strictEqual(sum([1, 2, 3]), 6);
console.log('ok');
