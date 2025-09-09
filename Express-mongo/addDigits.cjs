const prompt = require('prompt-sync')();

const num = Number(prompt("Enter a number of your choice: "));

num = num.split(',').map(Number);

function checkCondition() {
    if (num.length > 1) {
        addDigits();
    } else {
        return num;
    }
}

function addDigits() {
    let sum = 0;
    for (let i = 0; i < num.length; i++) {
        sum += num[i];
        sum = String(sum);
    }
    return sum;
}
  
function outputResult() {
    if (sum.length > 1) {
            sum.split(',').map(Number);
            addDigits();
    } else {
        return sum;
    }
            
}

console.log(outputResult());


