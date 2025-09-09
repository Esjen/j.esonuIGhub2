const prompt = require('prompt-sync')();

function concatenateString(num1,num2,sum) {
    num1 = prompt("Enter a number of your choice: ");

    num2 = prompt("Enter a second number of your choice: ");

    sum = Number(num1) + Number(num2);

    return sum;
    
}

console.log(concatenateString());