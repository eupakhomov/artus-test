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

module.exports = { sum, range };
