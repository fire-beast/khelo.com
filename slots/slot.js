const balanceDisplay = document.getElementById("balance");
const spinButton = document.getElementById("spin");
const messageDisplay = document.getElementById("message");
const reels = [document.getElementById("reel1"), document.getElementById("reel2"), document.getElementById("reel3")];

const symbols = ["🍒", "🍋", "🍊", "🍇", "⭐", "💎"];
let balance = 1000;
let betAmount = 50;

// Betting system
document.querySelectorAll(".bet-btn").forEach(button => {
    button.addEventListener("click", (e) => {
        betAmount = parseInt(e.target.getAttribute("data-value"));
        messageDisplay.innerText = `Bet set to $${betAmount}`;
    });
});

// Spin function
function spinReels() {
    if (balance < betAmount) {
        messageDisplay.innerText = "Not enough balance!";
        return;
    }

    balance -= betAmount;
    balanceDisplay.innerText = balance;

    let results = [];
    reels.forEach((reel, index) => {
        let randomSymbol = symbols[Math.floor(Math.random() * symbols.length)];
        results.push(randomSymbol);

        // Spinning animation
        setTimeout(() => {
            reel.style.transform = "rotateX(180deg)";
            setTimeout(() => {
                reel.innerText = randomSymbol;
                reel.style.transform = "rotateX(0deg)";
            }, 300);
        }, index * 300);
    });

    setTimeout(() => checkWin(results), 1000);
}

// Check winning combinations
function checkWin(results) {
    if (results[0] === results[1] && results[1] === results[2]) {
        let winAmount = betAmount * 5;
        balance += winAmount;
        messageDisplay.innerText = `🎉 JACKPOT! You won $${winAmount}!`;
    } else if (results[0] === results[1] || results[1] === results[2]) {
        let winAmount = betAmount * 2;
        balance += winAmount;
        messageDisplay.innerText = `🥳 You won $${winAmount}!`;
    } else {
        messageDisplay.innerText = "😞 You lost!";
    }

    balanceDisplay.innerText = balance;
}

spinButton.addEventListener("click", spinReels);
