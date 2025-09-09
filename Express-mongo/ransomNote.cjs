const prompt = require('prompt-sync')();

const ransomNote = prompt("Enter any string of your choice:");
let magazine = prompt("Enter any string of your choice: ");

magazine = magazine.split(',');

function canConstruct(ransomNote, magazine) {
  let magazineMap = {};

  // Count words in magazine
  for (let word of magazine) {
    magazineMap[word] = (magazineMap[word] || 0) + 1;
  }

  // Check ransom note words
  for (let word of ransomNote.split(' ')) {
    if (!magazineMap[word]) {
      return false;
    }
    magazineMap[word]--;
  }
  return true;
}

console.log(canConstruct(ransomNote, magazine));
