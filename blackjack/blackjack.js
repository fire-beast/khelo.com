const playerCards = document.getElementById("player-cards");
const dealerCards = document.getElementById("dealer-cards");
const balanceDisplay = document.getElementById("balance");
const messageDisplay = document.getElementById("message");

let balance = 1000;
let bet = 0;
let deck = [];
let playerHand = [];
let dealerHand = [];
let dealerHiddenCard = null;
let hiddenCardDiv = null;
let gameOver = false;

// Create and shuffle deck
function createDeck() {
    const suits = ["♠", "♥", "♦", "♣"];
    const values = [2, 3, 4, 5, 6, 7, 8, 9, 10, "J", "Q", "K", "A"];
    deck = [];

    for (let suit of suits) {
        for (let value of values) {
            deck.push({ suit, value });
        }
    }
    deck.sort(() => Math.random() - 0.5);
}

// Get hand value
function getHandValue(hand) {
    let value = 0;
    let aces = 0;

    for (let card of hand) {
        if (["J", "Q", "K"].includes(card.value)) {
            value += 10;
        } else if (card.value === "A") {
            aces += 1;
            value += 11;
        } else {
            value += card.value;
        }
    }

    // Adjust Aces if over 21
    while (value > 21 && aces > 0) {
        value -= 10;
        aces -= 1;
    }

    return value;
}

// Deal card with animation
function dealCard(target, hand, isDealerHidden = false) {
    if (deck.length === 0) return;

    let card = deck.pop();
    
    if (isDealerHidden) {
        dealerHiddenCard = card;
        hiddenCardDiv = document.createElement("div");
        hiddenCardDiv.classList.add("card", "hidden-card");
        hiddenCardDiv.innerText = "🂠"; // Unicode for face-down card
        target.appendChild(hiddenCardDiv);
    } else {
        hand.push(card);
        const cardDiv = document.createElement("div");
        cardDiv.classList.add("card");
        cardDiv.innerText = `${card.value} ${card.suit}`;
        target.appendChild(cardDiv);

        gsap.from(cardDiv, { y: -200, opacity: 0, duration: 0.5 });
    }
}

// Betting logic
document.querySelectorAll(".chip").forEach(chip => {
    chip.addEventListener("click", () => {
        let selectedBet = parseInt(chip.getAttribute("data-value"));

        if (selectedBet > balance) {
            messageDisplay.innerText = "Not enough balance!";
            return;
        }

        bet = selectedBet;
        balance -= bet;
        balanceDisplay.innerText = balance;
        document.getElementById("deal-button").disabled = false;
        messageDisplay.innerText = `Bet placed: $${bet}`;
    });
});

// Start game
document.getElementById("deal-button").addEventListener("click", () => {
    if (bet === 0) return;

    gameOver = false;
    createDeck();

    playerHand = [];
    dealerHand = [];
    dealerHiddenCard = null;
    playerCards.innerHTML = "";
    dealerCards.innerHTML = "";
    messageDisplay.innerText = "";

    // Deal cards
    dealCard(playerCards, playerHand);
    dealCard(dealerCards, dealerHand);
    dealCard(playerCards, playerHand);
    dealCard(dealerCards, dealerHand, true); // Dealer's second card hidden

    document.getElementById("hit-button").disabled = false;
    document.getElementById("stand-button").disabled = false;
    document.getElementById("deal-button").disabled = true;

    checkForBlackjack();
});

// Check for Blackjack
function checkForBlackjack() {
    let playerValue = getHandValue(playerHand);
    let dealerValue = getHandValue([dealerHand[0], dealerHiddenCard]);

    if (playerValue === 21) {
        messageDisplay.innerText = "Blackjack! You win 1.5x!";
        balance += bet * 2.5;
        balanceDisplay.innerText = balance;
        revealDealerCard();
        endGame();
    } else if (dealerValue === 21) {
        messageDisplay.innerText = "Dealer has Blackjack! You lose.";
        revealDealerCard();
        endGame();
    }
}

// Hit action
document.getElementById("hit-button").addEventListener("click", () => {
    if (gameOver) return;

    dealCard(playerCards, playerHand);
    let playerValue = getHandValue(playerHand);

    if (playerValue > 21) {
        messageDisplay.innerText = "Busted! You lose.";
        revealDealerCard();
        endGame();
    }
});

// Stand action
document.getElementById("stand-button").addEventListener("click", () => {
    if (gameOver) return;

    messageDisplay.innerText = "Dealer's turn...";
    document.getElementById("hit-button").disabled = true;
    document.getElementById("stand-button").disabled = true;

    revealDealerCard();
    dealerTurn();
});

// Reveal dealer's hidden card
function revealDealerCard() {
    if (hiddenCardDiv && dealerHiddenCard) {
        hiddenCardDiv.innerText = `${dealerHiddenCard.value} ${dealerHiddenCard.suit}`;
        hiddenCardDiv.classList.remove("hidden");
        hiddenCardDiv.classList.add("flip"); // Trigger flip animation
        dealerHand.push(dealerHiddenCard);
        dealerHiddenCard = null;
    }
}

// Dealer's turn logic
function dealerTurn() {
    while (getHandValue(dealerHand) < 17) {
        dealCard(dealerCards, dealerHand);
    }

    determineWinner();
}

// Determine winner
function determineWinner() {
    let playerValue = getHandValue(playerHand);
    let dealerValue = getHandValue(dealerHand);

    if (dealerValue > 21) {
        messageDisplay.innerText = "Dealer busted! You win!";
        balance += bet * 2;
    } else if (playerValue > dealerValue) {
        messageDisplay.innerText = "You win!";
        balance += bet * 2;
    } else if (playerValue === dealerValue) {
        messageDisplay.innerText = "Push! Bet returned.";
        balance += bet;
    } else {
        messageDisplay.innerText = "Dealer wins. You lose.";
    }

    balanceDisplay.innerText = balance;
    endGame();
}

// End game
function endGame() {
    gameOver = true;
    document.getElementById("deal-button").disabled = false;
    document.getElementById("hit-button").disabled = true;
    document.getElementById("stand-button").disabled = true;
}
