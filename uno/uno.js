const playerCardsDiv = document.getElementById("player-cards");
const computerCardsDiv = document.getElementById("computer-cards");
const topCardDiv = document.getElementById("top-card");
const drawButton = document.getElementById("draw-card");
const messageDisplay = document.getElementById("message");

let deck = [];
let playerHand = [];
let computerHand = [];
let topCard = null;
let playerTurn = true;

// Create UNO deck
function createDeck() {
    const colors = ["Red", "Blue", "Green", "Yellow"];
    const values = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, "+2", "Skip"];

    deck = [];

    for (let color of colors) {
        for (let value of values) {
            deck.push({ color, value });
        }
    }
}

// Shuffle deck
function shuffleDeck() {
    deck.sort(() => Math.random() - 0.5);
}

// Deal cards
function dealCards() {
    playerHand = deck.splice(0, 7);
    computerHand = deck.splice(0, 7);
    topCard = deck.pop();
    updateUI();
}

// Update UI
function updateUI() {
    playerCardsDiv.innerHTML = "";
    computerCardsDiv.innerHTML = "Cards: " + computerHand.length;
    topCardDiv.innerText = `${topCard.color} ${topCard.value}`;
    topCardDiv.style.backgroundColor = topCard.color.toLowerCase();

    playerHand.forEach((card, index) => {
        let cardElement = document.createElement("div");
        cardElement.classList.add("card");
        cardElement.innerText = `${card.color} ${card.value}`;
        cardElement.style.backgroundColor = card.color.toLowerCase();
        cardElement.addEventListener("click", () => playCard(index));
        playerCardsDiv.appendChild(cardElement);
    });

    messageDisplay.innerText = playerTurn ? "Your Turn!" : "Computer's Turn...";
}

// Play card
function playCard(index) {
    if (!playerTurn) return;

    let selectedCard = playerHand[index];

    if (selectedCard.color === topCard.color || selectedCard.value === topCard.value || selectedCard.value === "+2" || selectedCard.value === "Skip") {
        topCard = selectedCard;
        playerHand.splice(index, 1);
        playerTurn = false;

        if (selectedCard.value === "+2") {
            computerHand.push(deck.pop(), deck.pop());
            messageDisplay.innerText = "Computer draws 2 cards!";
        } else if (selectedCard.value === "Skip") {
            messageDisplay.innerText = "Computer's turn skipped!";
            playerTurn = true;
        }

        checkWin();
        updateUI();

        if (!playerTurn) {
            setTimeout(computerTurn, 1000);
        }
    } else {
        messageDisplay.innerText = "Invalid card!";
    }
}

// Draw a card when clicked
drawButton.addEventListener("click", () => {
    if (!playerTurn) return;

    let newCard = deck.pop();
    playerHand.push(newCard);
    messageDisplay.innerText = `You drew a ${newCard.color} ${newCard.value}!`;

    // Check if the drawn card is playable
    if (newCard.color === topCard.color || newCard.value === topCard.value || ["+2", "Skip"].includes(newCard.value)) {
        messageDisplay.innerText = "You can now play your new card!";
    } else {
        playerTurn = false;
        messageDisplay.innerText = "No valid move, turn passed!";
        setTimeout(computerTurn, 1000);
    }

    updateUI();
});

// Computer's turn
function computerTurn() {
    let played = false;

    for (let i = 0; i < computerHand.length; i++) {
        if (computerHand[i].color === topCard.color || computerHand[i].value === topCard.value || computerHand[i].value === "+2" || computerHand[i].value === "Skip") {
            topCard = computerHand[i];
            computerHand.splice(i, 1);
            played = true;

            if (topCard.value === "+2") {
                playerHand.push(deck.pop(), deck.pop());
                messageDisplay.innerText = "You draw 2 cards!";
            } else if (topCard.value === "Skip") {
                messageDisplay.innerText = "Your turn is skipped!";
                playerTurn = false;
            }

            break;
        }
    }

    if (!played) {
        computerHand.push(deck.pop());
    }

    playerTurn = true;
    checkWin();
    updateUI();
}

// Check win condition
function checkWin() {
    if (playerHand.length === 0) {
        messageDisplay.innerText = "You Win!";
        drawButton.disabled = true;
    } else if (computerHand.length === 0) {
        messageDisplay.innerText = "Computer Wins!";
        drawButton.disabled = true;
    }
}

// Start game
createDeck();
shuffleDeck();
dealCards();
