const assert = require('assert');
const { sum, range } = require('./stats');
assert.strictEqual(sum([1, 2, 3]), 6);
assert.strictEqual(range([1, 2, 3]), 2);
assert.throws(() => range([]));
console.log('ok');
