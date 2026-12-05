// tiny stats helpers
function sum(xs) {
  let t = 0;
  for (const x of xs) t += x;
  return t;
}

module.exports = { sum };
