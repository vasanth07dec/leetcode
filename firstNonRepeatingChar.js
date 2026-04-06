// Find the First Non-Repeating Character 
const firstNonRepeatingChar = (str) => {
    const charCount = new Map();

    for(let ch of str){
        charCount.set(ch, (charCount.get(ch) || 0) + 1)
    }
    console.log(charCount)
    for(let [ch, v] of charCount){
        if(v === 1){
            return ch
        }
    }

    return null
}

console.log(firstNonRepeatingChar("hhelloo"))