const prompt = require('prompt-sync')();

let nums = prompt("Enter a list of numbers separated by a comma (1,2,3,4,-2): ");
nums = nums.split(',').map(Number);

const target = Number(prompt("Enter a target number: "));

function checkCondition() {
    if (nums.length >= 3) {
        return threeSumClosest();
    } else {
        return "Need at least 3 numbers!";
    }
}

function threeSumClosest() {
    let closestSum = Infinity; 
    let store = [];
    let elements = [];

    // Check all triplets (preserving your loop idea)
    for (let i = 0; i < nums.length - 2; i++) {
        for (let j = i + 1; j < nums.length - 1; j++) {
            for (let k = j + 1; k < nums.length; k++) {
                let sum = nums[i] + nums[j] + nums[k];
                let diff = Math.abs(target - sum);

                store.push(diff);
                elements.push([nums[i], nums[j], nums[k]]);

                if (Math.abs(target - closestSum) > diff) {
                    closestSum = sum;
                }
            }
        }
    }

    let minDiff = Math.min(...store);
    let index = store.indexOf(minDiff);

    return {
        closestSum,
        chosenTriplet: elements[index],
        difference: minDiff
    };
}

console.log(checkCondition());
