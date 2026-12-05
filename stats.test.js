const assert = require('assert');
const { sum, median } = require('./stats');
assert.strictEqual(sum([1, 2, 3]), 6);
assert.strictEqual(median([3, 1, 2]), 2);
assert.strictEqual(median([4, 1, 3, 2]), 2.5);
assert.strictEqual(median([7]), 7);
assert.ok(Number.isNaN(median([])));
console.log('ok');
