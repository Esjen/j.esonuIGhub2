const prompt = require('prompt-sync')();

const n = Number(prompt('Enter a number to check if it is an ugly number or not: '));

function isUglyNumber(num) {
    if (num <= 0) return false;

    const factors = [2, 3, 5];
    for (let factor of factors) {
        while (num % factor === 0) {
            num /= factor;
        }
    }

    return num === 1;
}

console.log(isUglyNumber(n) ? `${n} is an ugly number.` : `${n} is NOT an ugly number.`);
