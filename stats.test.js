const assert = require('assert');
const { sum, median } = require('./stats');
assert.strictEqual(sum([1, 2, 3]), 6);
assert.strictEqual(median([1, 2, 3]), 2);
assert.strictEqual(median([1, 2, 3, 4]), 2.5);
assert.strictEqual(median([5]), 5);
assert.strictEqual(median([3, 1, 4, 1, 5]), 3);
assert.strictEqual(median([10, 20]), 15);

// empty array throws
assert.throws(() => median([]), /empty array/);

// NaN in sort comparator: demonstrates current (broken) behavior where NaN doesn't propagate
// median([5, NaN, 1]) sorts to [1, NaN, 5] with NaN in middle, returns NaN + 5 / 2 = NaN
const resultWithNaN = median([5, NaN, 1]);
assert(Number.isNaN(resultWithNaN), 'NaN input produces NaN output');

console.log('ok');
