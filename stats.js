// tiny stats helpers
function sum(xs) {
  let t = 0;
  for (const x of xs) t += x;
  return t;
}

// TODO: consider a streaming mean
function mean(xs) {
  return sum(xs) / xs.length;
}

module.exports = { sum, mean };
