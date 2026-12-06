const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const playerSetup = document.getElementById('playerSetup');
const scoreboard = document.getElementById('scoreboard');
const startButton = document.getElementById('startGame');
const playerCountInput = document.getElementById('playerCount');
const playerInstructions = document.getElementById('playerInstructions');

// Game settings
canvas.width = 800;
canvas.height = 400;

const maxPlayers = 8;
const playerKeys = ['w', 'ArrowUp', 'a', 'd', 's', 'ArrowDown', 'q', 'e'];

let players = [];
let obstacles = [];
const obstacleWidth = 20;
let obstacleSpeed = 4;
let gameActive = false;
let difficultyLevel = 1; // Starting difficulty level
let obstacleSpawnInterval = 2000; // Start with 2 seconds between spawns

// Update player instructions dynamically
function updatePlayerInstructions(count) {
    playerInstructions.innerHTML = '<h3>Player Controls:</h3>';
    for (let i = 0; i < count; i++) {
        playerInstructions.innerHTML += `<p>Player ${i + 1}: Press <b>${playerKeys[i].toUpperCase()}</b> to flip gravity.</p>`;
    }
}

// Listen for changes in player count input
playerCountInput.addEventListener('input', (event) => {
    const playerCount = parseInt(event.target.value);
    if (playerCount >= 1 && playerCount <= maxPlayers) {
        updatePlayerInstructions(playerCount);
    } else {
        playerInstructions.innerHTML = "<p>Please enter a valid number of players (1-8).</p>";
    }
});

// Create players dynamically
function createPlayers(count) {
    players = [];
    for (let i = 0; i < count; i++) {
        players.push({
            x: 50,
            y: 100 + i * 40,
            width: 20,
            height: 20,
            color: getRandomColor(),
            gravity: 2,
            speed: 4,
            key: playerKeys[i],
            direction: 1,
            alive: true,
            score: 0,
        });
    }
}

// Generate random colors
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    return `#${Array.from({ length: 6 }, () => letters[Math.floor(Math.random() * 16)]).join('')}`;
}

// Start the game
startButton.addEventListener('click', () => {
    const playerCount = parseInt(playerCountInput.value);
    if (playerCount < 1 || playerCount > maxPlayers) {
        alert('Please enter a valid number of players (1-8).');
        return;
    }

    playerSetup.style.display = 'none';
    canvas.style.display = 'block';
    scoreboard.style.display = 'block';

    createPlayers(playerCount);
    gameActive = true;
    gameLoop();
});

// Spawn obstacles with increasing difficulty
setInterval(() => {
    if (gameActive) {
        // Spawn multiple obstacles at higher difficulty levels
        for (let i = 0; i < difficultyLevel; i++) {
            const randomHeight = Math.random() * 100 + 30; // Random height between 30-130
            const randomY = Math.random() * (canvas.height - randomHeight);
            obstacles.push({ x: canvas.width, y: randomY, width: 20, height: randomHeight });
        }
    }
}, obstacleSpawnInterval);

// Increase difficulty over time
setInterval(() => {
    if (gameActive) {
        difficultyLevel++;
        obstacleSpawnInterval = Math.max(500, obstacleSpawnInterval - 100); // Reduce spawn interval, minimum 500ms
        console.log(`Increased difficulty! Level: ${difficultyLevel}, Spawn Interval: ${obstacleSpawnInterval}ms`);
    }
}, 10000); // Increase difficulty every 10 seconds

// Main game loop
function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw and update players
    players.forEach((player) => {
        if (player.alive) {
            player.y += player.gravity * player.direction;

            // Keep player within bounds
            if (player.y > canvas.height - player.height) {
                player.y = canvas.height - player.height;
                player.direction = -1;
            } else if (player.y < 0) {
                player.y = 0;
                player.direction = 1;
            }

            ctx.fillStyle = player.color;
            ctx.fillRect(player.x, player.y, player.width, player.height);

            // Check collisions with obstacles
            obstacles.forEach((obstacle) => {
                if (
                    player.x < obstacle.x + obstacle.width &&
                    player.x + player.width > obstacle.x &&
                    player.y < obstacle.y + obstacle.height &&
                    player.y + player.height > obstacle.y
                ) {
                    player.alive = false; // Eliminate player
                }
            });

            player.score++;
        }
    });

    // Draw and update obstacles
    for (let i = obstacles.length - 1; i >= 0; i--) {
        const obstacle = obstacles[i];
        obstacle.x -= obstacleSpeed + difficultyLevel; // Increase speed with difficulty level

        if (obstacle.x + obstacle.width < 0) {
            obstacles.splice(i, 1); // Remove off-screen obstacles
        } else {
            ctx.fillStyle = 'red';
            ctx.fillRect(obstacle.x, obstacle.y, obstacle.width, obstacle.height);
        }
    }

    const alivePlayers = players.filter((player) => player.alive);

    if (alivePlayers.length === 1) {
        gameActive = false;
        const winner = players.indexOf(alivePlayers[0]) + 1;
        scoreboard.innerHTML = `<h2>Player ${winner} Wins!</h2>`;
    } else if (alivePlayers.length === 0) {
        gameActive = false;
        scoreboard.innerHTML += '<br>Game Over!';
    } else if (gameActive) {
        scoreboard.innerHTML = players
            .map((player, index) => `Player ${index + 1} (${player.color}): ${player.alive ? player.score : 'OUT'}`)
            .join(' | ');
        requestAnimationFrame(gameLoop);
    }
}

// Handle player controls
document.addEventListener('keydown', (event) => {
    players.forEach((player) => {
        if (event.key === player.key && player.alive) {
            player.direction *= -1;
        }
    });
});
