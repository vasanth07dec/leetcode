// 344. Reverse String
function reverseString(s) {
    let left = 0;
    let right = s.length - 1;

    while (left < right) {
        // swap s[left] and s[right]
        let temp = s[left];// h, e
        s[left] = s[right]; // h => p // l => e
        s[right] = temp; // p => h // e => l

        left++; // 1 // 2      // 1 // 2 
        right--; // 2 // 1     // 3 // 2 
    }
}

const arr1 = ["h","e","l","l","o"]
console.log(arr1.reverse(),"reversed by built-in method")
const arr2 = ["h","e","l","p"]

// Example:
reverseString(arr1) // Output: ["o","l","l","e","h"]
console.log(arr1)
reverseString(arr2) // Output: ["p","l","e","h"]
console.log(arr2)

/**
 * intuition notes
 * Two-pointer reversal: move inward, swap until they meet. If odd length, center stays; if even, pointers cross.
 * 
 * I swap characters until both sides are done. When the left and right pointers meet or cross, I’ve swapped everything once — so I stop.
 */