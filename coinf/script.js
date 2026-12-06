let balance = 1000; // Starting balance

function flipCoin(userChoice) {
    const betAmount = parseInt(document.getElementById('betAmount').value);
    const coin = document.getElementById('coin');
    const resultText = document.getElementById('result');
    const balanceDisplay = document.getElementById('balance');

    // Validation for bet
    if (!betAmount || betAmount <= 0) {
        resultText.innerHTML = "⚠️ Enter a valid bet amount!";
        resultText.className = "result-area lose";
        return;
    }

    if (betAmount > balance) {
        resultText.innerHTML = "❌ Not enough balance!";
        resultText.className = "result-area lose";
        return;
    }

    // Random coin result
    const isHeads = Math.random() < 0.5;
    const coinResult = isHeads ? 'heads' : 'tails';

    // Flipping animation
    const flips = Math.floor(Math.random() * 4) + 3; // Random 3-6 spins
    const finalRotation = 360 * flips + (coinResult === 'heads' ? 0 : 180);

    coin.style.transform = `rotateY(${finalRotation}deg)`;

    setTimeout(() => {
        if (userChoice === coinResult) {
            balance += betAmount;
            resultText.innerHTML = `✅ You Won! +₹${betAmount}`;
            resultText.className = "result-area win";
        } else {
            balance -= betAmount;
            resultText.innerHTML = `❌ You Lost! -₹${betAmount}`;
            resultText.className = "result-area lose";
        }

        balanceDisplay.textContent = `₹${balance}`;
    }, 1500); // Matches the animation time
}
