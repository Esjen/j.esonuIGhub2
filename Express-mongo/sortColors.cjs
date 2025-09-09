function sortColors(nums) {
    for (let i = 0; i < nums.length; i++) {
        for (let j = i + 1; j < nums.length; j++) {
            if (nums[i] > nums[j]) {  // compare correctly
                // swap nums[i] and nums[j]
                let temp = nums[i];
                nums[i] = nums[j];
                nums[j] = temp;
            }
        }
    }
    return nums;
}

console.log(sortColors([2, 2, 1, 0, 1, 2, 0, 0]));
