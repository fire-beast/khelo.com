// Game State
let walletAmount = 5000;
let currentBet = 0;
let chosenOption = ""; // Tracks the player's selected option
let isGameOver = false;

// DOM Elements
const walletAmountDisplay = document.getElementById("walletAmount");
const betAmountInput = document.getElementById("betAmount");
const resultMessage = document.getElementById("resultMessage");
const rollButton = document.getElementById("rollButton");
const upButton = document.getElementById("upButton");
const downButton = document.getElementById("downButton");
const sevenButton = document.getElementById("sevenButton");
const dice1Display = document.getElementById("dice1");
const dice2Display = document.getElementById("dice2");
const sumMessage = document.getElementById("sumMessage");

// Disable buttons when game is over
function disableButtons() {
    upButton.disabled = true;
    downButton.disabled = true;
    sevenButton.disabled = true;
    rollButton.disabled = true;
}

// Reset buttons for next round
function resetButtons() {
    upButton.disabled = false;
    downButton.disabled = false;
    sevenButton.disabled = false;
    rollButton.disabled = false;
}

// Handle Bet Selection
function selectBet(option) {
    if (isGameOver) return; // Prevent selection if the game is over

    // Get the bet amount from the input
    currentBet = parseInt(betAmountInput.value);
    
    if (isNaN(currentBet) || currentBet <= 0 || currentBet > walletAmount) {
        resultMessage.textContent = "Invalid bet amount! Please enter a valid bet.";
        return;
    }

    // Store the selected option
    chosenOption = option;
    resultMessage.textContent = `You have chosen: ${option}. Now roll the dice!`;
}

// Handle Roll Button Logic
function handleRoll() {
    if (!chosenOption) {
        resultMessage.textContent = "Please choose a bet option before rolling!";
        return;
    }

    if (isGameOver) return; // Prevent rolling if the game is over

    // Roll two dice (random numbers between 1 and 6)
    const dice1 = Math.floor(Math.random() * 6) + 1;
    const dice2 = Math.floor(Math.random() * 6) + 1;
    const sum = dice1 + dice2;

    // Display the rolled dice and sum
    dice1Display.textContent = dice1;
    dice2Display.textContent = dice2;
    sumMessage.textContent = `Sum: ${sum}`;

    // Check if the player's choice matches the result
    if ((chosenOption === "up" && sum > 7) || 
        (chosenOption === "down" && sum < 7) || 
        (chosenOption === "seven" && sum === 7)) {
        
        walletAmount += currentBet * 2;  // Player wins 2x the bet
        resultMessage.textContent = `You win! The sum was ${sum}. Your wallet is now $${walletAmount}.`;
    } else {
        walletAmount -= currentBet;  // Player loses the bet
        resultMessage.textContent = `You lose! The sum was ${sum}. Your wallet is now $${walletAmount}.`;
    }

    // Update wallet display
    walletAmountDisplay.textContent = walletAmount;

    // Check if the game is over (wallet reaches 0)
    if (walletAmount <= 0) {
        isGameOver = true;
        resultMessage.textContent = "Game Over! You've run out of money.";
        disableButtons();
    } else {
        resetButtons();
    }
}

// Button logic for "7 Up", "7 Down", and "7"
upButton.addEventListener("click", () => selectBet("up"));
downButton.addEventListener("click", () => selectBet("down"));
sevenButton.addEventListener("click", () => selectBet("seven"));

// Roll button logic
rollButton.addEventListener("click", handleRoll);
