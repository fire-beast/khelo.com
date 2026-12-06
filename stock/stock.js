const balanceDisplay = document.getElementById("balance");
const currentPriceDisplay = document.getElementById("current-price");
const betAmountInput = document.getElementById("bet-amount");
const betUpButton = document.getElementById("bet-up");
const betDownButton = document.getElementById("bet-down");
const messageDisplay = document.getElementById("message");

let balance = 1000;
let currentPrice = 100;

// Function to update the displayed balance and price
function updateUI() {
    balanceDisplay.innerText = balance;
    currentPriceDisplay.innerText = currentPrice;
}

// Function to generate a random price movement
function getRandomPriceChange() {
    return (Math.random() > 0.5 ? 1 : -1) * (Math.floor(Math.random() * 10) + 1);
}

// Function to handle betting logic
function placeBet(prediction) {
    let betAmount = parseInt(betAmountInput.value);

    if (isNaN(betAmount) || betAmount < 10 || betAmount > balance) {
        messageDisplay.innerText = "Invalid bet amount!";
        return;
    }

    // Deduct bet amount
    balance -= betAmount;
    updateUI();

    // Simulate price change
    let priceChange = getRandomPriceChange();
    let newPrice = currentPrice + priceChange;

    // Animation for price change
    gsap.to(currentPriceDisplay, { scale: 1.2, duration: 0.3, onComplete: () => {
        currentPriceDisplay.innerText = newPrice;
        gsap.to(currentPriceDisplay, { scale: 1, duration: 0.3 });
    }});

    // Determine win or loss
    let won = (prediction === "up" && newPrice > currentPrice) || (prediction === "down" && newPrice < currentPrice);

    if (won) {
        balance += betAmount * 2;
        messageDisplay.innerText = "You won! 🎉";
    } else {
        messageDisplay.innerText = "You lost! 😞";
    }

    // Update UI after delay to simulate price change
    setTimeout(() => {
        currentPrice = newPrice;
        updateUI();
    }, 500);
}

// Event Listeners
betUpButton.addEventListener("click", () => placeBet("up"));
betDownButton.addEventListener("click", () => placeBet("down"));

// Initialize UI
updateUI();
