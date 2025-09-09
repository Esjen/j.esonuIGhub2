const prompt = require('prompt-sync')();

candidates = [];

const count = Number(prompt('Enter the number of integers that you want in your array: '));

for(let i = 0; i < count; i++ ) {
    console.log(`Enter an integer ${i+1} :`);
}

