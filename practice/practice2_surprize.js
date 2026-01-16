// Step 1: Generate random number between 1 and 100
let originalNumber = Math.floor(Math.random() * 100) + 1;

let guessCount = 0;
let userGuess;

// Step 2: Loop until user guesses correct number
while (true) {
    userGuess = parseInt(prompt("Guess a number between 1 and 100: "));
    guessCount++;

    if (userGuess === originalNumber) {
        alert("🎉 Correct! The number was " + originalNumber);
        break;
    } else if (userGuess > originalNumber) {
        alert("Your guess is GREATER than the original number.");
    } else if (userGuess < originalNumber) {
        alert("Your guess is LESSER than the original number.");
    }
}

// Step 3: Score calculation
let score = 100 - guessCount;
alert("Your score is: " + score);
