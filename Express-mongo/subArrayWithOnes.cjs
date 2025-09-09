const prompt = require('prompt-sync')();

const rows = Number(prompt("Enter the number of rows that you want in your table: "));
const cols = Number(prompt("Enter the number of columns that you want in your table: "));

const count = rows * cols; 

let numArray = [];

function createMatrix() {
    let mat = Array.from({ length: rows }, () => Array(cols).fill(0));

    for (let i = 0; i < count; i++) {
        let num = Number(prompt(`Enter a value (Either a 0 or a 1) at position ${i}: `));
        if (num !== 0 && num !== 1) {
            console.log("The value must be either 0 or 1.");
            i--; 
            continue;
        }
        numArray.push(num);
    }

    return mat;
}

function countSubmatricesOnes(mat) {
    let index = 0;

    mat = mat.map(subArr => subArr.map(() => numArray[index++]));

    let total = 0;

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (mat[i][j] === 1) {
                let minWidth = Infinity;

                for (let k = i; k >= 0; k--) { 
                    if (mat[k][j] === 0) break;

                    let width = 0;
                    let col = j;
                    while (col >= 0 && mat[k][col] === 1) {
                        width++;
                        col--;
                    }

                    minWidth = Math.min(minWidth, width);
                    total += minWidth;
                }
            }
        }
    }

    return total;
}

let mat = createMatrix();
let result = countSubmatricesOnes(mat);
console.log(" Total number of submatrices with all ones:", result);
