// 242. Valid Anagram
function isAnagram(s, t) {
  if (s.length !== t.length) return false;

  const count = {};

  for (ch of s) {
    count[ch] = (count[ch] || 0) + 1;
  }

  // s = "anagram"
  // count = { a:3, n:1, g:1, r:1, m:1 }

  for (let ch of t) {
    if (!count[ch]) return false;
    count[ch]--;
  }

  return true;
}
console.log(isAnagram("raat", "cara"));
console.log(isAnagram("raat", "rtaa"));
/**
 * take count of characters from original string, check passed string character there in stored count object
 * if the character is there decreament character count in count object
 */

/**
  function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  return s.split("").sort().join("") === t.split("").sort().join("");
  }
 */
