var isPalindrome = function (x) {
    let copyNum = x, reverseNum = 0;

    while (copyNum > 0) {
        // 121
        // 12
        // 1

        // 1
        // 2
        // 1 (in long division you will get zero as reminder but in moduler it only consider whole number division not decimal division so in the end 1%10 => 10 can't divide 1 so 1 is reminder itself
        const lastDigit = copyNum % 10; // return last digit of number

        // 0*10 = 0 + 1 = 1
        // 1*10 = 10 + 2 = 12
        // 12*10 = 120 + 1 = 121
        reverseNum = reverseNum * 10 + lastDigit

        // 12
        // 1
        // 0 (same as 1%10 => 10 can't divide 1 so 0 will be quotient)
        copyNum = Math.floor(copyNum / 10) // remove last digit from number -> Math.floor(4.9)	4	Rounds down to the nearest integer.
        console.log(copyNum)
    }

    return x === reverseNum
};

console.log(isPalindrome(121));