const randomInRange = (min, max) => {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1) + min);   
}

const computerChoiceDict = {
    0: 'rock',
    1: 'paper',
    2: 'scissor'
}

const getComputerChoice = () => {
    return computerChoiceDict[randomInRange(0, 2)]; 
}


const getHumanChoice = () => {
    return prompt("Input [rock, paper, scissor]:");
};

const winnerAnnounce = (winner = 'human', firstChoice, secondChoice) => {
    console.log(`${winner} win! ${firstChoice} beats ${secondChoice}`);
}

const playRound = (humanChoice = 'rock', computerChoice) => {
    humanChoice = humanChoice.toLowerCase();
    if ( (humanChoice == 'rock' && computerChoice == 'scissor') || (humanChoice == 'scissor' && computerChoice == 'paper') || (humanChoice == 'paper' && computerChoice == 'rock') ) {
        winnerAnnounce('human', humanChoice, computerChoice);
        humanScore++;
    } else if ( (humanChoice == 'rock' && computerChoice == 'paper') || (humanChoice == 'scissor' && computerChoice == 'rock') || (humanChoice == 'paper' && computerChoice == 'scissor') ) {
        winnerAnnounce('computer', computerChoice, humanChoice);
        computerScore++;
    } else {
        console.log('It\'s a draw');
    }
}

const resultAnnounce = () => {
    console.log(`human: ${humanScore}, computer: ${computerScore}`);
}

const finalResultAnnounce = () => {
    console.log(`Winner is ${humanScore > computerScore? 'human' : humanScore < computerScore ? 'computer' : 'none' }! ${humanScore > computerScore? 'Congratulation!!!' : humanScore < computerScore? 'Good luck next time.' : 'It\'s a draw!' }`);
}

const playGame = (maxRound = 5) => {
    let round = 1;
    while (round <= maxRound) {
        console.log(`Round ${round} begin:`);
        const humanSelection = getHumanChoice();
        const computerSelection = getComputerChoice();

        playRound(humanSelection, computerSelection);
        resultAnnounce();
        round++;
    }
    finalResultAnnounce();
}

let humanScore = 0;
let computerScore = 0;

playGame(5);

