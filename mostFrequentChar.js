// const mostFrequentChar = (str) => {
//     let maxNum = 0
//     let maxChar = ""
//     const map = new Map()

//     for(const ch of str){
//         map.set(ch, (map.get(ch) || 0) + 1)

//         if(map.get(ch) > maxNum){
//             console.log(map.get(ch), ch)
//             maxNum = map.get(ch)
//             maxChar = ch
//         }
//     }
//     return maxChar
// }

// console.log(mostFrequentChar("helloo")) // "l"
// console.log(mostFrequentChar("abcccccccd")) // "c"
// console.log(mostFrequentChar("aabb")) // "a"

function mostFrequentChar(str) {
  const count = {};

  for (ch of str) {
    count[ch] = (count[ch] || 0) + 1;
  }

  const maxCount = Math.max(...Object.values(count));
  console.log(maxCount)

  // Find first character with maxCount
  return Object.keys(count).find((ch) => count[ch] === maxCount);
}

console.log(mostFrequentChar("programming"));