const prompt = require('prompt-sync')();
const age = prompt('What is your age: ');

function hiName(ageNumber) {
    const name = prompt('What is your name: ');
    console.log(`Hello ${name}!`);
    hiAge();
}

function hiAge() {
    console.log(`You are ${age} years old!`);
}


hiName();


