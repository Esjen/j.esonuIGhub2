const prompt = require('prompt-sync')();

const words = ['Bag','Water','Beans','Perry','Threshhold'];

function scrambleWords() {
    for (let i = 0 ; i < words.length ; i++) {
        for (let j = 0 ; j < i.length ; j++) {
            j = Math.floor(Math.random() * j);
            const randomizedWord = words[i][j];
            console.log(randomWord);
        }
    }
}

function guessWord(words) {
    let score = 0;
    for (let i = 0; i < words.length; i++) {
        const guessedWord = prompt(`Guess the word #${i + 1}: `);
        if (guessedWord.trim().toLowerCase() === words[i].toLowerCase()) {
            console.log('Correct! You spelled the word correctly.');
            score++;
        } else {
            console.log('Incorrect spelling.');
        }
        console.log(`Current score: ${score} / ${words.length}`);
    }
}

function revealCorrectLetter(words) {
    let attempts = 5;
    for (let i = 0; i < words.length && attempts > 0; i++) {
        const word = words[i];
        for (let j = 0; j < word.length && attempts > 0; j++) {
            const getCorrectLetter = prompt('Reveal a correct letter? (Y/N): ');
            if (getCorrectLetter.trim().toUpperCase() === 'Y') {
                console.log(`The correct letter is: ${word[j]}`);
                attempts--;
                console.log(`You have ${attempts} attempts left.`);
            } else {
                console.log('No letter revealed.');
            }
        }
    }
    if (attempts === 0) {
        console.log('No attempts left to reveal letters.');
    } else {
        console.log('All letters revealed or no more words left.');
    }
}

function mainApp() {
    const question = prompt('Do you want to Start or Exit the application? Press S to Start or Press E to Exit: ');
    if (question.trim().toUpperCase() === 'S') {
        guessWord(words);
        revealCorrectLetter(words);
    } else {
        console.log('Exiting application.');
    }
}





