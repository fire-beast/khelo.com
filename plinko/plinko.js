const plinkoBoard = document.getElementById("plinkoBoard");
const rewardDisplay = document.getElementById("reward");
const walletBalanceDisplay = document.getElementById("walletBalance");
const betAmountInput = document.getElementById("betAmount");
const dropBallButton = document.getElementById("dropBall");

let walletBalance = 1000; // Initial wallet balance

// Update wallet balance
function updateWallet(amount) {
  walletBalance += amount;
  walletBalanceDisplay.textContent = walletBalance.toFixed(2);

  // Prevent negative balance
  if (walletBalance <= 0) {
    alert("You have no more money! Game over.");
    dropBallButton.disabled = true;
  }
}

// Create pins for the Plinko board
function createPins(rows) {
  for (let row = 0; row < rows; row++) {
    for (let col = 0; col <= row; col++) {
      const pin = document.createElement("div");
      pin.classList.add("pin");
      pin.style.top = `${(row * 50) + 20}px`;
      pin.style.left = `${(col * 50) + (200 - row * 25)}px`;
      plinkoBoard.appendChild(pin);
    }
  }
}

// Create slots at the bottom
function createSlots(count) {
    const slotsContainer = document.getElementById("slotsContainer");

    if (!slotsContainer) {
        console.error("Error: slotsContainer element not found!");
        return;
    }

    for (let i = 0; i < count; i++) {
        const slot = document.createElement("div");
        slot.classList.add("slot");
        slot.dataset.multiplier = i + 1;

        // Create multiplier text
        const multiplierText = document.createElement("div");
        multiplierText.classList.add("multiplier-text");
        multiplierText.textContent = `x${i + 1}`; // Add multiplier value

        // Append multiplier text to the slot
        slot.appendChild(multiplierText);

        // Log to check if multiplier is correctly added
        console.log(`Creating slot with multiplier: x${i + 1}`);

        // Append the slot to the container
        slotsContainer.appendChild(slot);
    }
}


// Drop the ball
function dropBall() {
    const betAmount = parseFloat(betAmountInput.value);

    if (!betAmount || betAmount <= 0) {
      alert("Please enter a valid bet amount.");
      return;
    }

    if (betAmount > walletBalance) {
      alert("You don't have enough money to bet that amount.");
      return;
    }

    // Deduct bet amount from wallet
    updateWallet(-betAmount);

    const ball = document.createElement("div");
    ball.classList.add("ball");
    ball.style.left = "190px"; // Start in the middle
    plinkoBoard.appendChild(ball);

    let leftOffset = 190;
    let topOffset = 0;

    const interval = setInterval(() => {
      if (topOffset < 400) {
        topOffset += 30;
        leftOffset += Math.random() > 0.5 ? 25 : -25;
        ball.style.top = `${topOffset}px`;
        ball.style.left = `${leftOffset}px`;
      } else {
        clearInterval(interval);
        const slotIndex = Math.floor(leftOffset / 50);
        highlightSlot(slotIndex);

        const slotsContainer = document.getElementById("slotsContainer");
        const slot = slotsContainer.children[slotIndex];
        const multiplier = parseFloat(slot?.dataset.multiplier || 0);
        const winnings = betAmount * multiplier;

        // Update reward display with animation
        rewardDisplay.classList.remove("animate", "lose"); // Reset classes
        if (multiplier > 0) {
          rewardDisplay.textContent = `Reward: $${winnings.toFixed(2)}`;
          rewardDisplay.classList.add("animate"); // Add winning animation
          updateWallet(winnings);
        } else {
          rewardDisplay.textContent = "Reward: $0";
          rewardDisplay.classList.add("lose"); // Add losing animation
        }

        // Remove the ball after dropping
        ball.remove();
      }
    }, 100);
}

// Highlight the slot where the ball lands
function highlightSlot(index) {
    const slotsContainer = document.getElementById("slotsContainer");

    if (!slotsContainer) {
        console.error("Error: slotsContainer element not found!");
        return;
    }

    const slot = slotsContainer.children[index];
    if (slot) {
        slot.style.backgroundColor = "#4caf50"; // Green highlight
        slot.style.color = "#000"; // Contrast text for visibility
        setTimeout(() => {
            slot.style.backgroundColor = ""; // Reset background color
            slot.style.color = ""; // Reset text color
        }, 2000); // Highlight for 2 seconds
    } else {
        console.warn(`Slot at index ${index} does not exist.`);
    }
}

// Initialize game
document.addEventListener("DOMContentLoaded", () => {
    function init() {
        createPins(7); // 7 rows of pins
        createSlots(6); // Create 8 slots
        dropBallButton.addEventListener("click", dropBall);
    }

    init();
});
