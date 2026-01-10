function getComputerChoice() {
    let choice = Math.random();
    if (choice >= 0 && choice <= 1/3) {
        return "rock";
    } else if (choice > 1/3 && choice <= 2/3) {
        return "scissors";
    } else {
        return "paper";
    }
}

function getHumanChoice() {
    let choice = prompt("What would you like to play?").toLowerCase();

    return choice;
}

let humanScore = 0, computerScore = 0;


function playRound(humanChoice, computerChoice) {

    if ((humanChoice == "scissors" && computerChoice == "rock") ||
    (humanChoice == "paper" && computerChoice == "scissors") ||
    (humanChoice == "rock" && computerChoice == "paper")) {
        console.log(`You lose! ${computerChoice} beats ${humanChoice}.`)
        computerScore += 1
    }

    if ((computerChoice == "scissors" && humanChoice == "rock") ||
    (computerChoice == "paper" && humanChoice == "scissors") || 
    (computerChoice == "rock" && humanChoice == "paper")) {
        console.log(`You win! ${humanChoice} beats ${computerChoice}.`)
        humanScore += 1
    }
}

function playGame() {
    for (let i = 0; i < 5; i++) {
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
    }
}