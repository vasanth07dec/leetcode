// 28. Find the Index of the First Occurrence in a String
function strStr(haystack, needle) {
    if (needle === "") return 0;
    const len = haystack.length - needle.length;
    for (let i = 0; i <= len; i++) {
        let j = 0;
        for (; j < needle.length; j++) {
            if (haystack[i + j] !== needle[j]) {
                break;
            }
        }

        // if inner loop ran completely → found match
        if (j === needle.length) return i;
    }

    return -1;
}
console.log(strStr("sadlybutsad", "but"));