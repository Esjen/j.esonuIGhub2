const prompt = require('prompt-sync')();

let num = Number(prompt('Enter a 32-bit integer of your choice (negative or positive): '));

function toHexadecimal() {
    // Wrap in parentheses so toString applies to the shifted value
    let hex = (num >>> 0).toString(16).padStart(8, '0');
    console.log(hex.toUpperCase()); // uppercase for readability
}

toHexadecimal();
