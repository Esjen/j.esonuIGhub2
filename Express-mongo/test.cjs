const prompt = require('prompt-sync')();

const s = prompt('Enter a sentence:');

s = s.split('').reverse().join();

console.log(`${s}`);