let playerScore = 0;
let computerScore = 0;
let round = 1;

const choices = ['protective', 'aggressive', 'flexible'];

function playerChoose(playerChoice) {
  // Prevent further input if game is already over
  if (playerScore >= 2 || computerScore >= 2) return;

  const computerChoice = choices[Math.floor(Math.random() * choices.length)];
  const result = determineWinner(playerChoice, computerChoice);

  // Display current round and update game status
  document.getElementById('round-num').textContent = round;

  if (result === 'player') {
    playerScore++;
    document.getElementById('game-status').textContent = `✅ You win this round! ${playerChoice} beats ${computerChoice}`;
  } else if (result === 'computer') {
    computerScore++;
    document.getElementById('game-status').textContent = `❌ You lose this round. ${computerChoice} beats ${playerChoice}`;
  } else {
    document.getElementById('game-status').textContent = `🤝 It's a tie! Both chose ${playerChoice}`;
  }

  // Update displayed scores
  document.getElementById('player-score').textContent = playerScore;
  document.getElementById('computer-score').textContent = computerScore;

  // Determine if the game is over or continue to the next round
  if (isGameOver()) {
    endGame();
  } else {
    round++;
  }
}

// Determines the winner of a round based on the rules
function determineWinner(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) return 'tie';

  if (
    (playerChoice === 'protective' && computerChoice === 'aggressive') ||
    (playerChoice === 'aggressive' && computerChoice === 'flexible') ||
    (playerChoice === 'flexible' && computerChoice === 'protective')
  ) {
    return 'player';
  } else {
    return 'computer';
  }
}

// Checks if the game should end (when someone wins 2 rounds OR if more than 3 rounds and there's no tie)
function isGameOver() {
  return playerScore >= 2 || computerScore >= 2 || (round >= 3 && playerScore !== computerScore);
}

// Ends the game and displays the result
function endGame() {
  const finalMessage = playerScore > computerScore
    ? '🎉 Congratulations! You WIN the game!'
    : '💀 Game Over. The computer WINS!';

  document.getElementById('final-result').textContent = finalMessage;
  document.getElementById('game-over').style.display = 'block';
  document.querySelector('.choices').style.display = 'none';
}
