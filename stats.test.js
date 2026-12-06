const assert = require('assert');
const { sum, range, variance } = require('./stats');
assert.strictEqual(sum([1, 2, 3]), 6);
assert.strictEqual(range([1, 2, 3]), 2);
assert.throws(() => range([]));
assert.strictEqual(variance([1, 2, 3]), 2 / 3);
assert.throws(() => variance([]));
console.log('ok');
