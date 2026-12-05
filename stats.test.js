const assert = require('assert');
const { sum, median } = require('./stats');
assert.strictEqual(sum([1, 2, 3]), 6);
assert.strictEqual(median([1, 2, 3]), 2);
assert.strictEqual(median([1, 2, 3, 4]), 2.5);
assert.strictEqual(median([5]), 5);
assert.strictEqual(median([3, 1, 4, 1, 5]), 3);
assert.strictEqual(median([10, 20]), 15);
console.log('ok');
