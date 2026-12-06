const rows = 6;
const cols = 7;
let board = [];
let currentPlayer = "yellow"; // Player 1 starts (Yellow)
let gameOver = false; // Track game state
const turnIndicator = document.getElementById("turn-indicator");
const boardElement = document.getElementById("board");
const resetButton = document.getElementById("reset");

// Initialize board as a 2D array
function createBoard() {
    board = Array(rows).fill(null).map(() => Array(cols).fill(null));
    gameOver = false; // Reset game state
    renderBoard();
}

// Render board UI
function renderBoard() {
    boardElement.innerHTML = "";
    for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
            let cell = document.createElement("div");
            cell.classList.add("cell");
            if (board[r][c]) {
                cell.classList.add(board[r][c]); // Add yellow/red class if occupied
            }
            cell.dataset.row = r;
            cell.dataset.col = c;
            cell.addEventListener("click", handleMove);
            boardElement.appendChild(cell);
        }
    }
}

// Handle player move
function handleMove(event) {
    if (gameOver) return; // Stop moves after game ends

    const col = event.target.dataset.col;
    if (!col) return;

    for (let r = rows - 1; r >= 0; r--) {
        if (!board[r][col]) { // Find the lowest available row
            board[r][col] = currentPlayer;
            renderBoard();
            
            let winningCells = checkWin(r, col);
            if (winningCells) {
                highlightWin(winningCells);
                turnIndicator.innerText = `${currentPlayer === "yellow" ? "Player 1" : "Player 2"} Wins! 🎉`;
                gameOver = true;
                disableBoard();
                return;
            }

            // Switch player
            currentPlayer = currentPlayer === "yellow" ? "red" : "yellow";
            turnIndicator.innerText = `${currentPlayer === "yellow" ? "Player 1's Turn (Yellow)" : "Player 2's Turn (Red)"}`;
            return;
        }
    }
}

// Check for a win and return winning cells if found
function checkWin(row, col) {
    let color = board[row][col];

    return (
        checkHorizontal(row, col, color) ||  // Horizontal →
        checkVertical(row, col, color) ||    // Vertical ↓ (Fixed!)
        checkDiagonalRight(row, col, color) || // Diagonal ↘
        checkDiagonalLeft(row, col, color)   // Diagonal ↙
    );
}

// ✅ Fix vertical win detection
function checkVertical(row, col, color) {
    let count = 1;
    let winningCells = [[row, col]];

    for (let i = 1; i < 4; i++) {
        let r = row + i;
        if (r >= rows || board[r][col] !== color) break;
        winningCells.push([r, col]);
        count++;
    }

    return count >= 4 ? winningCells : null;
}

function checkHorizontal(row, col, color) {
    let winningCells = [[row, col]];
    let count = 1;

    // Check left (←)
    for (let c = col - 1; c >= 0 && board[row][c] === color; c--) {
        winningCells.push([row, c]);
        count++;
    }

    // Check right (→)
    for (let c = col + 1; c < cols && board[row][c] === color; c++) {
        winningCells.push([row, c]);
        count++;
    }

    return count >= 4 ? winningCells : null;
}



// ✅ Fully fixed Diagonal ↘ (Bottom-Left to Top-Right)
function checkDiagonalRight(row, col, color) {
    let count = 1;
    let winningCells = [[row, col]];

    // Check bottom-left ↙
    for (let r = row + 1, c = col - 1; r < rows && c >= 0 && board[r][c] === color; r++, c--) {
        winningCells.push([r, c]);
        count++;
    }

    // Check top-right ↗
    for (let r = row - 1, c = col + 1; r >= 0 && c < cols && board[r][c] === color; r--, c++) {
        winningCells.push([r, c]);
        count++;
    }

    return count >= 4 ? winningCells : null;
}

// ✅ Fully fixed Diagonal ↙ (Bottom-Right to Top-Left)
function checkDiagonalLeft(row, col, color) {
    let winningCells = [[row, col]];
    let count = 1;

    // Check bottom-right (↘)
    for (let r = row + 1, c = col + 1; r < rows && c < cols && board[r][c] === color; r++, c++) {
        winningCells.push([r, c]);
        count++;
    }

    // Check top-left (↖)
    for (let r = row - 1, c = col - 1; r >= 0 && c >= 0 && board[r][c] === color; r--, c--) {
        winningCells.push([r, c]);
        count++;
    }

    return count >= 4 ? winningCells : null;
}




// Check four in a row in any direction
function checkDirection(row, col, rowDir, colDir, color) {
    let count = 1;
    let winningCells = [[row, col]];

    winningCells = winningCells.concat(findMatches(row, col, rowDir, colDir, color));
    winningCells = winningCells.concat(findMatches(row, col, -rowDir, -colDir, color));

    return winningCells.length >= 4 ? winningCells : null;
}

// Find matching pieces in one direction
function findMatches(row, col, rowDir, colDir, color) {
    let matches = [];
    for (let i = 1; i < 4; i++) {
        let r = row + rowDir * i;
        let c = col + colDir * i;
        if (r < 0 || r >= rows || c < 0 || c >= cols || board[r][c] !== color) break;
        matches.push([r, c]);
    }
    return matches;
}

// Highlight winning cells
function highlightWin(cells) {
    cells.forEach(([r, c]) => {
        let cellElement = document.querySelector(`[data-row='${r}'][data-col='${c}']`);
        if (cellElement) {
            cellElement.classList.add("win");
        }
    });
    gameOver = true; // Stop further moves
}

// Disable further moves after win
function disableBoard() {
    document.querySelectorAll(".cell").forEach(cell => cell.removeEventListener("click", handleMove));
}

// Restart game
resetButton.addEventListener("click", () => {
    currentPlayer = "yellow"; // Reset to Player 1
    turnIndicator.innerText = "Player 1's Turn (Yellow)";
    createBoard();
});

// Start the game
createBoard();
