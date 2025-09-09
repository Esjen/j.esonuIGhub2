const prompt = require('prompt-sync')();

let s = prompt('Enter a string or a sentence: ');

s = s.split(' ');

function numberOfSegments() {
    return s.length;

}
console.log(numberOfSegments());


