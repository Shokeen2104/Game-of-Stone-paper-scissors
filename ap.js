let userScore = 0;
let compScore = 0;

function play(userChoice) {

  const choices = ["stone", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  let result = "";

  if (userChoice === computerChoice) {
    result = "It's a Draw 🤝";
  }
  else if (
    (userChoice === "stone" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "stone") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    result = "You Win 🎉";
    userScore++;
  }
  else {
    result = "Computer Wins 😢";
    compScore++;
  }

  document.getElementById("result").innerText =
    `You chose ${userChoice}, Computer chose ${computerChoice}. ${result}`;
  document.getElementById("userScore").innerText = userScore;
  document.getElementById("compScore").innerText = compScore;  
    
}
function playAgain() {
  document.getElementById("result").innerText = "Choose your move!";
}

function resetGame() {
  userScore = 0;
  compScore = 0;

  document.getElementById("userScore").innerText = 0;
  document.getElementById("compScore").innerText = 0;

  document.getElementById("result").innerText = "Game Reset! Start again.";
}