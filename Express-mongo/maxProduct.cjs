const prompt = require('prompt-sync')();

let words = prompt("Enter a list of words separated by a comma e.g (abcd,efgh,kwer): ");
words = words.split(',');

function maxProduct(words) {
    let max = 0;
    for (let i = 0; i < words.length; i++) {
        for (let j = i + 1; j < words.length; j++) {
            if (!shareCommonLetters(words[i], words[j])) {
                const product = words[i].length * words[j].length;
                if (product > max) {
                    max = product;
                }
            }
        }
    }
    return max;
}

function shareCommonLetters(a, b) {
    for (let char of a) {
        if (b.includes(char)) {
            return true;
        }
    }
    return false;
}

console.log("Maximum product:", maxProduct(words));
