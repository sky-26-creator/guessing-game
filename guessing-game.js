// ============================================
// Number Guessing Game
// Run karne ke liye: node guessing-game.js
// ============================================

const readline = require("readline");

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const MIN = 1;
const MAX = 100;
const MAX_ATTEMPTS = 7;

// 1 se 100 ke beech ek random number generate karna
const secretNumber = Math.floor(Math.random() * (MAX - MIN + 1)) + MIN;

let attempts = 0;

console.log("=================================");
console.log(`Number Guessing Game!`);
console.log(`Maine ${MIN} se ${MAX} ke beech ek number socha hai.`);
console.log(`Tumhare paas ${MAX_ATTEMPTS} chances hain.`);
console.log("=================================");

function askGuess() {
  rl.question("Apna guess likho: ", (input) => {
    const guess = Number(input);

    // Invalid input check (number nahi hai ya range se bahar hai)
    if (isNaN(guess) || guess < MIN || guess > MAX) {
      console.log(`Sahi number likho (${MIN} se ${MAX} ke beech).`);
      askGuess();
      return;
    }

    attempts++;

    if (guess === secretNumber) {
      console.log(`Sahi jawab! Number tha ${secretNumber}.`);
      console.log(`Tumne ${attempts} attempts me guess kiya.`);
      rl.close();
      return;
    }

    if (attempts >= MAX_ATTEMPTS) {
      console.log(`Game over! Tumhare chances khatam ho gaye.`);
      console.log(`Sahi number tha: ${secretNumber}`);
      rl.close();
      return;
    }

    // Hint dena ki guess bada hai ya chota
    if (guess > secretNumber) {
      console.log("Chota number socho (tumhara guess bada hai).");
    } else {
      console.log("Bada number socho (tumhara guess chota hai).");
    }

    console.log(`Attempts bache hain: ${MAX_ATTEMPTS - attempts}`);
    askGuess(); // Agla guess lene ke liye recursively call karna
  });
}

askGuess();
