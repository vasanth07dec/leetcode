// sum-dsa-demo.js

// Convert various inputs to BigInt
function toBigInt(n) {
  if (typeof n === 'bigint') return n;
  if (typeof n === 'number') return BigInt(Math.floor(n));
  if (typeof n === 'string') return BigInt(n);
  throw new Error('Unsupported input type for toBigInt');
}

// 1) O(n) loop sum using Number (fast for moderate n)
function sumLoopNumber(n) {
  if (!Number.isFinite(n) || n < 0) throw new Error('n must be a non-negative finite number');
  let sum = 0;
  for (let i = 1; i <= n; i++) {
    sum += i;
  }
  return sum;
}

// 1b) O(n) loop sum using BigInt (for very large n - but looping very large n is impractical)
function sumLoopBigInt(nBig) {
  const n = toBigInt(nBig);
  let sum = 0n;
  for (let i = 1n; i <= n; i++) {
    sum += i;
  }
  return sum;
}

// 2) O(1) formula using Number
function sumFormulaNumber(n) {
  if (!Number.isFinite(n) || n < 0) throw new Error('n must be a non-negative finite number');
  return (n * (n + 1)) / 2;
}

// 2b) O(1) formula using BigInt (safe for huge integers)
function sumFormulaBigInt(nBig) {
  const n = toBigInt(nBig);
  return (n * (n + 1n)) / 2n;
}

// Simple timing helper (works in Node/browser console.time style)
function timeIt(label, fn) {
  console.time(label);
  const result = fn();
  console.timeEnd(label);
  return result;
}

// Estimate how long a loop would take given iterations/sec (useful for back-of-envelope)
function estimateLoopTimeSeconds(n, iterationsPerSecond = 100_000_000) {
  // n may be BigInt or number
  const nNum = (typeof n === 'bigint') ? Number(n) : n;
  return nNum / iterationsPerSecond;
}

/* ==== Example usages ==== */

// NOTE: DO NOT call sumLoopBigInt(1_000_000_000_000n) — it'll loop 1e12 times (impractical).
// Example safe demonstration values:
(function demo() {
  const smallN = 100000;       // you can loop this
  const bigN = 1_000_000_000_000n; // 1e12 as BigInt (formula only)

  console.log('--- smallN examples (safe to loop) ---');
  const sumLoop = timeIt('loop-sum-number', () => sumLoopNumber(smallN));
  const sumFormula = timeIt('formula-sum-number', () => sumFormulaNumber(smallN));
  console.log('sumLoop === sumFormula?', sumLoop === sumFormula);

  console.log('\n--- bigN formula (BigInt) ---');
  const sumBig = timeIt('formula-sum-bigint', () => sumFormulaBigInt(bigN));
  console.log('sum for n=1e12 (bigN) as string:', sumBig.toString());

  console.log('\n--- estimate loop time for n=1e12 ---');
  // Suppose your CPU can do X loop-iterations/sec (replace X by measured value)
  console.log('If your CPU does 100,000,000 iters/sec, time ≈',
    estimateLoopTimeSeconds(bigN, 100_000_000), 'seconds (≈',
    (estimateLoopTimeSeconds(bigN, 100_000_000)/3600).toFixed(2), 'hours)');
})();
