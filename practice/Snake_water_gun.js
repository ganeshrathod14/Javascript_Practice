let playAgain = true;

while (playAgain) {

  // User input
  let user = prompt("Enter S for Snake, W for Water, G for Gun").toUpperCase();

  // Computer random choice
  let choices = ["S", "W", "G"];
  let computer = choices[Math.floor(Math.random() * 3)];

  // Show choices
  alert("You chose: " + user + "\nComputer chose: " + computer);

  // Game Logic
  if (user === computer) {
    alert("It's a Draw!");
  }
  else if (
    (user === "S" && computer === "W") ||
    (user === "W" && computer === "G") ||
    (user === "G" && computer === "S")
  ) {
    alert("🎉 You Win!");
  }
  else {
    alert("😢 You Lose!");
  }

  // Play again confirmation
  playAgain = confirm("Do you want to play again?");
}
