// Run Length encoding

const prompt = require('prompt-sync')();

let letter = prompt("Enter the letter of your choice separated by a comma e.g: (a,bc,df,gt):  ");

letter = letter.split(",");

let num = prompt("Enter the number of times that you want the letters written above to appear separated by a comma e.g(3,4,5).");

num = num.split(',').map(Number);

let output = [];

function verifyCompatibility() {
    if (num.length !== letter.length) {
        console.log(`The number of letters that you typed must be equal to the number of numbers that you typed.`);
        return;
    } else {
        return decodeString();
    }
}

function decodeString() {
    for (let i = 0; i < letter.length; i++) {
        let newLetters = letter[i].repeat(num[i]);
        output.push(newLetters);
    }
    output = output.join('');
    return output;
}

console.log(verifyCompatibility());
