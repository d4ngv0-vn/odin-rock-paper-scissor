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

const winnerRoundAnnounce = (winner = 'human', firstChoice, secondChoice) => {
    return `${winner} win! ${firstChoice} beats ${secondChoice}`;
}

const playRound = (humanChoice = 'rock', computerChoice) => {
    humanChoice = humanChoice.toLowerCase();
    if ( (humanChoice == 'rock' && computerChoice == 'scissor') || (humanChoice == 'scissor' && computerChoice == 'paper') || (humanChoice == 'paper' && computerChoice == 'rock') ) {
        humanScore++;
        return winnerRoundAnnounce('human', humanChoice, computerChoice);
    } else if ( (humanChoice == 'rock' && computerChoice == 'paper') || (humanChoice == 'scissor' && computerChoice == 'rock') || (humanChoice == 'paper' && computerChoice == 'scissor') ) {
        computerScore++;
        return winnerRoundAnnounce('computer', computerChoice, humanChoice);
    } else {
        return 'It\'s a draw!';
    }
}

const scoreAnnounce = () => {
    return `human: ${humanScore}, computer: ${computerScore}`;
}

const resultAnnounce = () => {
    console.log(`human: ${humanScore}, computer: ${computerScore}`);
}

const finalResultAnnounce = () => {
    console.log(`Winner is ${humanScore > computerScore? 'human' : humanScore < computerScore ? 'computer' : 'none' }! ${humanScore > computerScore? 'Congratulation!!!' : humanScore < computerScore? 'Good luck next time.' : 'It\'s a draw!' }`);
}

const finalResultAnnounceTxt = () => {
    return `Final winner is ${humanScore > computerScore? 'human' : humanScore < computerScore ? 'computer' : 'none' }! ${humanScore > computerScore? 'Congratulation!!!' : humanScore < computerScore? 'Good luck next time.' : 'It\'s a draw!' }`;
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
let finalScore = 5;

const rockBtn = document.getElementById('rock');
const paperBtn = document.getElementById('paper');
const scissorBtn = document.getElementById('scissor');
const btns = document.querySelectorAll('.btn');


const roundResult = document.getElementById('roundResult');
const scoreTxt = document.getElementById('score');
const resultTxt = document.getElementById('result');

const winnerCheck = () => {
    return humanScore >= 5 || computerScore >= 5;
}

const updateUI = () => {
    scoreTxt.textContent = scoreAnnounce();
}

rockBtn.addEventListener('click', () => {
    const result = playRound('rock', getComputerChoice());
    roundResult.textContent = result;
    if (humanScore >= finalScore || computerScore >= finalScore) {
        resultTxt.textContent = finalResultAnnounceTxt();
        btns.forEach((btn) => {
            btn.disabled = true;
        })
    }
    updateUI();
});

paperBtn.addEventListener('click', () => {
    const result = playRound('paper', getComputerChoice());
    roundResult.textContent = result;
    if (humanScore >= finalScore || computerScore >= finalScore) {
        resultTxt.textContent = finalResultAnnounceTxt();
        btns.forEach((btn) => {
            btn.disabled = true;
        })
    }
    updateUI();
});

scissorBtn.addEventListener('click', () => {
    const result = playRound('scissor', getComputerChoice());
    roundResult.textContent = result;
    if (humanScore >= finalScore || computerScore >= finalScore) {
        resultTxt.textContent = finalResultAnnounceTxt();
        btns.forEach((btn) => {
            btn.disabled = true;
        })
    }
    updateUI();

});
