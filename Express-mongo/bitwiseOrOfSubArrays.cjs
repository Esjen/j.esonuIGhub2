const prompt = require('prompt-sync')();

const numRows = Number(prompt('Enter the number of rows for Pascal\'s Triangle: '));

function generatePascalsTriangle(n) {
  const triangle = [];

  for (let i = 0; i < n; i++) {
    triangle[i] = [];

    for (let j = 0; j <= i; j++) {
      if (j === 0 || j === i) {
        triangle[i][j] = 1;
      } else {
        triangle[i][j] = triangle[i - 1][j - 1] + triangle[i - 1][j];
      }
    }
  }

  return triangle;
}

const result = generatePascalsTriangle(numRows);

// Print the triangle
for (const row of result) {
  console.log(row.join(' '));
}
