// tiny stats helpers
function sum(xs) {
  let t = 0;
  for (const x of xs) t += x;
  return t;
}

function median(xs) {
  if (xs.some(Number.isNaN)) return NaN;
  const sorted = [...xs].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  if (sorted.length % 2 === 0) {
    return (sorted[mid - 1] + sorted[mid]) / 2;
  }
  return sorted[mid];
}

module.exports = { sum, median };
