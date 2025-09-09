const prompt = require('prompt-sync')();

const s = prompt('Enter a word of your choice: ');

function reverseVowels(str) {
    let vowels = [];
    let arr = str.split('');

    // Collect vowels
    for (let char of arr) {
        if ("AEIOUaeiou".includes(char)) {
            vowels.push(char);
        }
    }

    // Replace vowels in reverse order
    for (let i = 0; i < arr.length; i++) {
        if ("AEIOUaeiou".includes(arr[i])) {
            arr[i] = vowels.pop();
        }
    }

    return arr.join('');
}

console.log(reverseVowels(s));
