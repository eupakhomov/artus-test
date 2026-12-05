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

// NaN in sort comparator: when comparator returns NaN (treated as 0 by sort), order is unchanged
// median([5, NaN, 1]) stays as [5, NaN, 1], returns sorted[1] = NaN
const resultWithNaN = median([5, NaN, 1]);
assert(Number.isNaN(resultWithNaN), 'NaN input produces NaN output');

console.log('ok');
