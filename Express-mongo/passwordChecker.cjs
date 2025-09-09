const prompt = require('prompt-sync')();

let password = prompt('Enter a password of your choice (We recommend using a strong password): ');
const char = prompt('Enter the character that you want to check if it is repeated consecutively: ');

function countCharacters(password, char) {
    let regex = new RegExp(`(${char})\\1+`, "g");
    let matches = password.match(regex) || [];
    let streakCount = matches.length;

    if (streakCount >= 3) {
        console.log(" Characters cannot be repeated more than two times consecutively.");
        return null;
    } else {
        return checkPassword(password);
    }
}

function checkPassword(password) {
    if (password.length < 6 || password.length > 20) {
        console.log(" Password must be between 6 and 20 characters.");
        return null;
    }

    if (!/[A-Z]/.test(password)) {
        console.log(" Password must contain at least one uppercase letter.");
        return null;
    }

    if (!/[a-z]/.test(password)) {
        console.log(" Password must contain at least one lowercase letter.");
        return null;
    }

    console.log("✅ Password is valid.");
    return password;
}

console.log(countCharacters(password, char));
