// =========================
// GAME STATE
// =========================

let humanScore = 0;
let computerScore = 0;
let gameOver = false;

// =========================
// DOM ELEMENTS
// =========================

const buttons = document.querySelectorAll(".choice-btn");

const playerScoreEl = document.querySelector("#player-score");
const computerScoreEl = document.querySelector("#computer-score");

const roundInfoEl = document.querySelector("#round-info");
const resultTextEl = document.querySelector("#result-text");

const resetBtn = document.querySelector("#reset-btn");

// =========================
// COMPUTER CHOICE
// =========================

function getComputerChoice() {
  const randomNumber = Math.floor(Math.random() * 3);

  if (randomNumber === 0) {
    return "rock";
  }

  if (randomNumber === 1) {
    return "paper";
  }

  return "scissors";
}

// =========================
// PLAY ROUND
// =========================

function playRound(event) {
  if (gameOver) return;

  const humanChoice = event.currentTarget.dataset.choice;
  const computerChoice = getComputerChoice();

  roundInfoEl.textContent = `You chose ${humanChoice.toUpperCase()} | Computer chose ${computerChoice.toUpperCase()}`;

  // Tie
  if (humanChoice === computerChoice) {
    resultTextEl.textContent = "🤝 It's a tie!";
  }

  // Human wins
  else if (
    (humanChoice === "rock" && computerChoice === "scissors") ||
    (humanChoice === "paper" && computerChoice === "rock") ||
    (humanChoice === "scissors" && computerChoice === "paper")
  ) {
    humanScore++;

    resultTextEl.textContent = "🎉 You win this round!";
  }

  // Computer wins
  else {
    computerScore++;

    resultTextEl.textContent = "🤖 Computer wins this round!";
  }

  updateScore();
  checkWinner();
}

// =========================
// UPDATE SCOREBOARD
// =========================

function updateScore() {
  playerScoreEl.textContent = humanScore;
  computerScoreEl.textContent = computerScore;
}

// =========================
// CHECK GAME WINNER
// =========================

function checkWinner() {
  if (humanScore >= 5) {
    gameOver = true;

    resultTextEl.textContent = "🏆 Congratulations! You won the game!";

    endGame();
  }

  if (computerScore >= 5) {
    gameOver = true;

    resultTextEl.textContent = "💀 Computer wins the game!";

    endGame();
  }
}

// =========================
// END GAME
// =========================

function endGame() {
  buttons.forEach((button) => {
    button.disabled = true;
  });

  resetBtn.hidden = false;
}

// =========================
// RESET GAME
// =========================

function resetGame() {
  humanScore = 0;
  computerScore = 0;
  gameOver = false;

  updateScore();

  roundInfoEl.textContent = "Choose your weapon!";

  resultTextEl.textContent = "Waiting for first round...";

  buttons.forEach((button) => {
    button.disabled = false;
  });

  resetBtn.hidden = true;
}

// =========================
// EVENT LISTENERS
// =========================

buttons.forEach((button) => {
  button.addEventListener("click", playRound);
});

resetBtn.addEventListener("click", resetGame);

// =========================
// INITIALIZE UI
// =========================

updateScore();
