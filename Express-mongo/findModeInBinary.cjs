const prompt = require('prompt-sync')();

let root = prompt("Enter a list of numbers separated by a comma(repitition is allowed): ");

root = root.split(',').map(Number);

function findModeInBinarySearch(arr) {
    let frequency = {};
    let maxCount = 0;
    let modes = [];

    for (let num of arr) {
        frequency[num] = (frequency[num] || 0) + 1;
        if (frequency[num] > maxCount) {
            maxCount = frequency[num];
        }
    }

    for (let num in frequency) {
        if(frequency[num] === maxCount) {
            modes.push(Number(num));
        }
    }

    return modes.length === arr.length ? [] : modes.join();

}

console.log(findModeInBinarySearch(root));