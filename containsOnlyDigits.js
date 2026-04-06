function containsOnlyDigits(str) {
  if (str.length === 0) return false;

  for (let ch of str) {
    if (ch < '0' || ch > '9') {
      return false;
    }
  }
  return true;
}

console.log(containsOnlyDigits("12345")); // true
console.log(containsOnlyDigits("12a45")); // false
console.log(containsOnlyDigits("12 45")); // false
console.log(containsOnlyDigits(""));      // false

// Number() -> Converts entire string strictly to a number, Returns NaN if it cannot convert., Whitespace → 0, empty string → 0 (can be misleading)
// Number("123");     // 123 ✅
// Number("12.3");    // 12.3 ✅
// Number("123abc");  // NaN ❌
// Number(" ")        // 0 ❌ tricky
// Number("")         // 0 ❌ tricky
// Number("\t\n")     // 0 ❌ whitespace converts to 0


// parseInt() Parses string from left to right until it finds non-digit.
// parseInt("123");      // 123 ✅
// parseInt("123abc");   // 123 ✅ (danger!)  
// parseInt("12 3");     // 12 ✅ (stops at space)
// parseInt("abc123");   // NaN ❌

// isNaN() (global function) -> Checks if value is NaN after coercion to Number means internally it uses Number() function
// isNaN("123");      // false ✅
// isNaN("12.3");    // false ✅
// isNaN("123abc");  // true ❌ (because Number("123abc") is NaN)
// isNaN(" ")        // false ❌ (because Number(" ") is 0)
// isNaN("")         // false ❌ (because Number("") is 0)

// Number.isNaN() => Checks strictly if value is the real NaN, no coercion(only for pure NaN checking)
// Number.isNaN(NaN);      // true ✅
// Number.isNaN("123");    // false ✅
// Number.isNaN("abc");    // false ✅
// Number.isNaN(Number("abc")); // true ✅

// ------------------------------------------------------------------------------

// Number(str)

//  - "123" → fine
//  - "" or " " → converts to 0 → gives false positives

// parseInt(str)

//  - "123abc" → parses as 123 → ignores trailing non-digits → wrong
//  - "12 3" → parses as 12 → wrong

// isNaN(str)

//  - Coerces to number first → whitespace or empty string is 0 → misleading

// Number.isNaN(val)

//  - Checks strict NaN only, needs conversion first → still not safe for string validation
