const prompt = require('prompt-sync')();

const num = Number(prompt("Enter any number of your choice: "));

function toBaseSeven() {

    return num.toString(7);

}

console.log(toBaseSeven());