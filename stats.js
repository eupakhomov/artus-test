// tiny stats helpers
function sum(xs) {
  let t = 0;
  for (const x of xs) t += x;
  return t;
}

// Note: NaN inputs are not currently handled — sort comparator with NaN returns NaN, treated as 0 by Array.sort, causing wrong results
function median(xs) {
  if (xs.length === 0) {
    throw new Error('median: empty array');
  }
  const sorted = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }
  return sorted[mid];
}

module.exports = { sum, median };
