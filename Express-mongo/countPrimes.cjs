const prompt = require('prompt-sync')();

const n = Number(prompt("Enter a number of your choice: "));

function isPrime(num) {
    if (num < 2) return false;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) return false;
    }
    return true;
}

function generatePrimeNumbersBelow(n) {
    const output = [];
    for (let num = 2; num < n; num++) {
        if (isPrime(num)) {
            output.push(num);
        }
    }
    return output;
}

const primes = generatePrimeNumbersBelow(n);
console.log("Prime numbers below", n, "are:");
console.log(primes);
