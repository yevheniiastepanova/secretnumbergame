const startBtn = document.querySelector("#startBtn");

startBtn.addEventListener("click", () => {
  const secretNumber = 7; 
  let guessedCorrectly = false; 

  for (let i = 0; i < 5; i++) {
    const guess = Number(prompt("Guess the secret number (1-10):"));

    if (guess === secretNumber) {
      alert("You got it!");
      guessedCorrectly = true;
      break; 
    }
  }

  if (!guessedCorrectly) {
    alert("Sorry, game over!");
  }
});
