const prompt = require('prompt-sync')();

const candidates = [];

const target = Number(prompt('Enter the target number: '));
const count = Number(prompt('Enter the number of integers that you want in your array: '));

// Step 1: Populate the array with user input
for (let i = 0; i < count; i++) {
    const num = Number(prompt(`Enter integer ${i + 1}: `));
    candidates.push(num);
}

let found = false;

// Step 2: Recursive backtracking function
function backtrack(index, currentSum) {
    if (currentSum === target) {
        found = true;
        return;
    }

    if (index >= candidates.length || currentSum > target) {
        return;
    }

    // Include candidates[index]
    backtrack(index + 1, currentSum + candidates[index]);

    // Exclude candidates[index]
    backtrack(index + 1, currentSum);
}

// Step 3: Call it
backtrack(0, 0);

if (found) {
    console.log("Yes, a subset adds up to the target.");
} else {
    console.log("No subset adds up to the target.");
}
