const removeDuplicates = (str) => {
    const seen = {};
    let result = '';
    for(ch of str){
        if(!seen[ch]){
            seen[ch]= true
            result += ch
        }
    }
    return result

}

console.log(removeDuplicates("programming"))
console.log([...new Set("programming")].join(""))