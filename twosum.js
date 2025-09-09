const prompt = require('prompt-sync')();

const name = prompt('Enter your name:');

setTimeout(function() {
  console.log('This message will appear after 3 seconds. ');
}, 3000);

function greet() {
  console.log(`Goodmorning ${name}!`);
}

setTimeout(greet, 1000, name);
//delay: the time it takes for the output of the function greet to be displayed in the terminal, in this case 1000 milliseconds




