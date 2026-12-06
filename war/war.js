const playerCard = document.getElementById("player-card");
const dealerCard = document.getElementById("dealer-card");
const playerScoreDisplay = document.getElementById("player-score");
const dealerScoreDisplay = document.getElementById("dealer-score");
const messageDisplay = document.getElementById("message");
const drawButton = document.getElementById("draw-button");
const balanceDisplay = document.getElementById("balance");
const betDisplay = document.getElementById("current-bet");

let deck = [];
let playerScore = 26;
let dealerScore = 26;
let balance = 1000;
let currentBet = 0;

// Create deck
function createDeck() {
    const suits = ["♠", "♥", "♦", "♣"];
    const values = [2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K", "A"];
    deck = [];

    for (let suit of suits) {
        for (let value of values) {
            let cardValue = typeof value === "string" ? (value === "A" ? 14 : 10) : value;
            deck.push({ suit, value, cardValue });
        }
    }
}

// Shuffle deck
function shuffleDeck() {
    deck.sort(() => Math.random() - 0.5);
}

// Betting functionality
document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", (e) => {
        let betAmount = parseInt(e.target.getAttribute("data-value"));
        if (balance >= betAmount) {
            currentBet = betAmount;
            balance -= betAmount;
            betDisplay.innerText = currentBet;
            balanceDisplay.innerText = balance;
            drawButton.disabled = false;
        } else {
            messageDisplay.innerText = "Not enough balance!";
        }
    });
});

// Draw Cards
function drawCards() {
    if (deck.length < 2) {
        messageDisplay.innerText = "Game Over!";
        drawButton.disabled = true;
        return;
    }

    let playerDraw = deck.pop();
    let dealerDraw = deck.pop();

    // Display cards correctly
    playerCard.innerHTML = `<span>${playerDraw.value} ${playerDraw.suit}</span>`;
    dealerCard.innerHTML = `<span>${dealerDraw.value} ${dealerDraw.suit}</span>`;
    playerCard.classList.add("revealed");
    dealerCard.classList.add("revealed");

    gsap.from(playerCard, { y: -200, opacity: 0, duration: 0.5 });
    gsap.from(dealerCard, { y: -200, opacity: 0, duration: 0.5 });

    if (playerDraw.cardValue > dealerDraw.cardValue) {
        playerScore++;
        dealerScore--;
        balance += currentBet * 2;  // Player wins 2x bet
        messageDisplay.innerText = "Player Wins!";
    } else if (playerDraw.cardValue < dealerDraw.cardValue) {
        playerScore--;
        dealerScore++;
        messageDisplay.innerText = "Dealer Wins!";
    } else {
        messageDisplay.innerText = "It's a Tie!";
        balance += currentBet;  // Refund bet on tie
    }

    playerScoreDisplay.innerText = playerScore;
    dealerScoreDisplay.innerText = dealerScore;
    balanceDisplay.innerText = balance;
    currentBet = 0;
    betDisplay.innerText = currentBet;

    // Check if balance is 0 and disable betting
    if (balance <= 0) {
        messageDisplay.innerText = "You're out of money! Win a round to continue.";
        drawButton.disabled = true;
    }
}

// Start game
createDeck();
shuffleDeck();

drawButton.addEventListener("click", drawCards);
