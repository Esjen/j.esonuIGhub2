const prompt = require('prompt-sync')();

// Get input first
let nums = prompt("Enter a list of 0's and 1's separated by a comma: (e.g 0,1,0,1). Note: the number of 0's and 1's should be even: ");
nums = nums.split(',').map(Number);

let rows = nums.length / 2;   // half of nums length (your logic)
const cols = Number(prompt("Enter the number of columns that you want in your array: "));

// Build grid
let index = 0;
let grid = Array.from({ length: rows }, () => Array(cols).fill(0));
for (let i = 0; i < rows; i++) {
  for (let j = 0; j < cols; j++) {
    grid[i][j] = nums[index++];
  }
}

let rectangle = [];

// Validation
function checkCondition() {
  for (let i = 0; i < nums.length; i++) {
    if ((nums[i] === 0 || nums[i] === 1) && nums.length % 2 === 0) {
      continue; // input is valid
    } else {
      console.log("❌ The value of each number should either be 0 or 1, and total length should be even.");
      return;
    }
  }
  // if valid → find minimum area
  console.log("✅ Minimum Area:", minimumArea(grid));
}

// Find minimum rectangle area
function minimumArea(grid) {
  let height = grid.length;
  let width = grid[0].length;

  let minRow = height, maxRow = -1;
  let minCol = width, maxCol = -1;

  for (let i = 0; i < height; i++) {
    for (let j = 0; j < width; j++) {
      if (grid[i][j] === 1) {
        if (i < minRow) minRow = i;
        if (i > maxRow) maxRow = i;
        if (j < minCol) minCol = j;
        if (j > maxCol) maxCol = j;
      }
    }
  }

  if (maxRow === -1) {
    return 0; // no ones
  }

  let rectHeight = maxRow - minRow + 1;
  let rectWidth = maxCol - minCol + 1;
  return rectHeight * rectWidth;
}

checkCondition();
