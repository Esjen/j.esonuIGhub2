const prompt = require('prompt-sync')();

let s = prompt('Enter a string of your choice:');
const add = prompt('Enter an additional letter or character that you want to add to the shuffled string (note: it must be a character): ');

s = s.split('');

function checkCondition() {
    if (add.length === 1) {
        return findDifference(); // ✅ return result
    } else {
        console.log("The length of add must be exactly 1"); // ✅ clearer message
        return null;
    } 
}

function findDifference() {
    for (let i = s.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [s[i], s[j]] = [s[j], s[i]];
    }

    let t = s.join('');
    return {shuffledString:t.concat(add),addedLetter:add};
}

console.log(checkCondition());
