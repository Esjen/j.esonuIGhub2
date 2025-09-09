const prompt = require('prompt-sync')();

const num = Number(prompt("Enter a number to check if it is a power of four: "));

function isPowerOfFour(n) {
    if (n < 1) return false;
    while (n % 4 === 0) {
        n /= 4;
    }
    return n === 1;
}

console.log(isPowerOfFour(num));
