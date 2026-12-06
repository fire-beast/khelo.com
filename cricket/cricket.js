// Game State
let score = 0;
let isBallMoving = false;
let isHitAttempted = false; // Tracks if the player pressed "Hit"
let isGameOver = false; // Flag for game over state

// DOM Elements
const ball = document.getElementById("ball");
const batsman = document.getElementById("batsman");
const hitButton = document.getElementById("hitButton");
const scoreDisplay = document.getElementById("score");
const statusDisplay = document.getElementById("status");

// Fielder Elements
const fielders = document.querySelectorAll(".fielder");

// Bowl Ball Function
function bowlBall() {
  if (isBallMoving || isGameOver) return; // Prevent multiple balls or game over state
  isBallMoving = true;
  isHitAttempted = false; // Reset hit attempt

  statusDisplay.textContent = "Bowling...";
  ball.style.display = "block";

  ball.style.top = "0%"; // Start from the top
  ball.style.left = "50%"; // Center horizontally

  let ballPosition = 0;

  const interval = setInterval(() => {
    ballPosition += 2; // Adjust speed for smoother animation
    ball.style.top = `${ballPosition}%`;

    // Check if the ball reaches the batsman
    if (ballPosition >= 100) { // Ball reaches the bottom
      clearInterval(interval);
      isBallMoving = false;

      // If the ball reaches the batsman and no hit was made, it's a miss
      if (!isHitAttempted) {
        statusDisplay.textContent = "Miss! You're Out!";
        gameOver();
      } else {
        // If hit was attempted, move the ball as usual
        score++;
        statusDisplay.textContent = "Hit! 🏏";
        scoreDisplay.textContent = `Score: ${score}`;
        animateHit();
        ballTrajectory();
      }
    }
  }, 30);
}

// Hit Button Logic
hitButton.addEventListener("click", () => {
  if (!isBallMoving || isGameOver) return; // Prevent clicking when no ball is moving or game over
  isHitAttempted = true;
  statusDisplay.textContent = "HIT ATTEMPT!";
});

// Batting Animation
function animateHit() {
  batsman.classList.add("swing");
  setTimeout(() => batsman.classList.remove("swing"), 300); // Reset swing after animation
}

// Ball Trajectory After Hit
function ballTrajectory() {
  const directions = [-50, 0, 50]; // Ball can go Left, Center, or Right
  const randomDirection = directions[Math.floor(Math.random() * directions.length)];

  ball.style.transition = "top 1s ease-out, left 1s ease-out";
  ball.style.top = "40%"; // Ball moves upward
  ball.style.left = `calc(50% + ${randomDirection}px)`; // Ball moves randomly left, center, or right

  setTimeout(() => {
    checkCollision(); // Check if the ball hits any fielder
    ball.style.display = "none"; // Hide the ball after the animation
    setTimeout(bowlBall, 1000); // Bowl again after a short delay
  }, 1000);
}

// Check if the Ball Hits Any Fielder
function checkCollision() {
  const ballRect = ball.getBoundingClientRect();

  fielders.forEach((fielder) => {
    const fielderRect = fielder.getBoundingClientRect();
    
    // Log the position of the ball and fielder for debugging
    console.log(`Ball Position:`, ballRect);
    console.log(`Fielder Position:`, fielderRect);

    if (isCollision(ballRect, fielderRect)) {
      gameOver(); // End the game if the ball hits a fielder
    }
  });
}

// Collision Detection
function isCollision(ballRect, fielderRect) {
  return (
    ballRect.left < fielderRect.right &&
    ballRect.right > fielderRect.left &&
    ballRect.top < fielderRect.bottom &&
    ballRect.bottom > fielderRect.top
  );
}

// Game Over Logic
function gameOver() {
  isGameOver = true;
  statusDisplay.textContent = "Game Over! You're Out.";
  ball.style.display = "none";
  setTimeout(() => {
    if (confirm("Game Over! Play again?")) {
      resetGame(); // Reset game on user's choice
    }
  }, 1000);
}

// Reset the Game
function resetGame() {
  score = 0;
  isGameOver = false;
  scoreDisplay.textContent = `Score: ${score}`;
  statusDisplay.textContent = "Ready!";
  bowlBall();
}

// Start the game
bowlBall();
