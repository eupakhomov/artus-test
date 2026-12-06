// tiny stats helpers
function sum(xs) {
  let t = 0;
  for (const x of xs) t += x;
  return t;
}

function range(values) {
  if (values.length === 0) throw new Error('range: empty array');
  return Math.max(...values) - Math.min(...values);
}

function variance(values) {
  if (values.length === 0) throw new Error('variance: empty array');
  const mean = sum(values) / values.length;
  return sum(values.map((x) => (x - mean) ** 2)) / values.length;
}

function stddev(values) {
  return Math.sqrt(variance(values));
}

module.exports = { sum, range, variance, stddev };
