const prompt = require('prompt-sync')();
const num1 = Number(prompt('Enter the first number to add:'));
const num2 = Number(prompt('Enter the second number to add: '));

setTimeout(function() {
    console.log('This message will appear after 4 seconds');
}, 4000);

function findSum() {

    let sum = num1 + num2;
    sum = Number(sum);

    console.log(`The Sum of the two digits is ${sum}`);
}

setTimeout(findSum, 5000, num1, num2);


