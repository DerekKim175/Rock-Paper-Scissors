function getComputerChoice() {
    const choice = Math.random();
    if (choice >= 0 && choice <= 1/3) {
        return "rock";
    } else if (choice > 1/3 && choice <= 2/3) {
        return "scissors";
    } else {
        return "paper";
    }
}

// Initializing computer&playerScore
let computerScore = 0;
let playerScore = 0;
let roundWinner = "";

// For updating player&computer score on the UI
const playerScorePara = document.getElementById('playerScore');
const computerScorePara = document.getElementById('computerScore');
const displayWinner = document.getElementById('roundWinner');

// Buttons for Rock, Paper Scissors selection
const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorsBtn = document.getElementById('scissors');

rockBtn.addEventListener("click", () => clickButton('rock'));
paperBtn.addEventListener("click", () => clickButton('paper'));
scissorsBtn.addEventListener("click", () => clickButton('scissors'));

// Increments score by 1 and updates score after every round.
function playRound(playerChoice, computerChoice) {

    if (playerChoice === computerChoice) {
        roundWinner = "Tie";
    }
    
    if ((playerChoice == "scissors" && computerChoice == "rock") ||
    (playerChoice == "paper" && computerChoice == "scissors") ||
    (playerChoice == "rock" && computerChoice == "paper")) {
        computerScore += 1
        roundWinner = "Computer";
    }

    if ((computerChoice == "scissors" && playerChoice == "rock") ||
    (computerChoice == "paper" && playerChoice == "scissors") || 
    (computerChoice == "rock" && playerChoice == "paper")) {
        playerScore += 1
        roundWinner = "Player";
    }

    updateScore();
}

function clickButton(playerChoice) {

    if (isGameOver()) {
        if (playerScore === 5) {
            displayWinner.textContent = "YOU WIN";
        } else {
            displayWinner.textContent = "YOU LOSE";
        }
    }

    const computerChoice = getComputerChoice();

    playRound(playerChoice, computerChoice);

}

function updateScore() {
    playerScorePara.textContent = `Player Score: ${playerScore}`;
    computerScorePara.textContent = `Computer Score: ${computerScore}`;
}

function isGameOver() {
    return playerScore === 5 || computerScore === 5;
}
