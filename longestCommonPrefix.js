// 14. Longest Common Prefix

function longestCommonPrefix(strs) {
  if (strs.length === 0) return "";

  let prefix = strs[0];

  for (let i = 1; i < strs.length; i++) {
    while (strs[i].indexOf(prefix) !== 0) { 
      prefix = prefix.slice(0, -1);         
      if (prefix === "") return "";         
    }
  }

  return prefix;
}


console.log(longestCommonPrefix(["flower","flow","flight"]))

/**
  Round 1:

  prefix = "flower"
  Compare with "flow"
  "flow".indexOf("flower") → -1
  shrink → "flowe" → still -1
  shrink → "flow" → indexOf("flow") → 0 ✅
  Stop shrinking → prefix = "flow"

  Round 2:

  Compare with "flight"
  "flight".indexOf("flow") → -1
  shrink → "flo" → -1
  shrink → "fl" → 0 ✅
  Stop shrinking → prefix = "fl"
 */