const canvas = document.getElementById("crashCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 350;
canvas.height = 250;

let balance = 1000;
let currentMultiplier = 1.0;
let isPlaying = false;
let crashPoint = 0;
let cashOutAmount = 0;
let animationFrame;

function startGame() {
    const betAmount = parseInt(document.getElementById('betAmount').value);

    if (!betAmount || betAmount <= 0) {
        showResult("⚠️ Enter a valid bet amount!", "lose");
        return;
    }

    if (betAmount > balance) {
        showResult("❌ Not enough balance!", "lose");
        return;
    }

    // Reset game state
    balance -= betAmount;
    currentMultiplier = 1.0;
    crashPoint = Math.random() * 3 + 1.5;  // Random crash point (1.5x - 4.5x)
    isPlaying = true;
    cashOutAmount = 0;

    document.getElementById('cashOutBtn').disabled = false;

    animateGraph();
}

function animateGraph() {
    if (!isPlaying) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw graph line
    ctx.beginPath();
    ctx.moveTo(20, canvas.height);
    ctx.lineTo(20 + currentMultiplier * 80, canvas.height - currentMultiplier * 50);
    ctx.strokeStyle = "#ffeb3b";
    ctx.lineWidth = 4;
    ctx.stroke();

    ctx.font = "20px Arial";
    ctx.fillStyle = "#ffeb3b";
    ctx.fillText(`x${currentMultiplier.toFixed(2)}`, 20 + currentMultiplier * 80, canvas.height - currentMultiplier * 50);

    // Continue the animation
    currentMultiplier += 0.03;

    if (currentMultiplier >= crashPoint) {
        // CRASH happens here
        showResult(`💥 CRASHED at x${currentMultiplier.toFixed(2)}!`, "lose");
        document.getElementById("loseEffect").style.display = "block";
        setTimeout(() => document.getElementById("loseEffect").style.display = "none", 1500);

        isPlaying = false;
        document.getElementById('cashOutBtn').disabled = true;
    } else {
        animationFrame = requestAnimationFrame(animateGraph);
    }
}

function cashOut() {
    if (!isPlaying) return;

    cashOutAmount = Math.floor(parseInt(document.getElementById('betAmount').value) * currentMultiplier);

    balance += cashOutAmount;

    showResult(`✅ Cashed out at x${currentMultiplier.toFixed(2)}! +₹${cashOutAmount}`, "win");

    document.getElementById("winEffect").style.display = "block";
    setTimeout(() => document.getElementById("winEffect").style.display = "none", 1500);

    isPlaying = false;
    cancelAnimationFrame(animationFrame);
    document.getElementById('cashOutBtn').disabled = true;
}

function showResult(message, status) {
    const resultText = document.getElementById('result');
    resultText.innerHTML = message;
    resultText.className = `result-area ${status}`;

    document.getElementById('balance').textContent = `₹${balance}`;
}
