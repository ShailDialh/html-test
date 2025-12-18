
const canvas = document.getElementById('tic-tac-toe-board');
const ctx = canvas.getContext('2d');
const cellSize = 100;
let currentPlayer = 'X';
const board = [
    ['', '', ''],
    ['', '', ''],
    ['', '', '']
];

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw grid lines
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;
    for (let i = 1; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(i * cellSize, 0);
        ctx.lineTo(i * cellSize, canvas.height);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(0, i * cellSize);
        ctx.lineTo(canvas.width, i * cellSize);
        ctx.stroke();
    }

    // Draw X's and O's
    ctx.strokeStyle = '#000';
    ctx.lineWidth = 3;
    for (let y = 0; y < 3; y++) {
        for (let x = 0; x < 3; x++) {
            if (board[y][x] === 'X') {
                drawX(x, y);
            } else if (board[y][x] === 'O') {
                drawO(x, y);
            }
        }
    }
}

function drawX(x, y) {
    ctx.beginPath();
    ctx.moveTo(x * cellSize + 20, y * cellSize + 20);
    ctx.lineTo((x + 1) * cellSize - 20, (y + 1) * cellSize - 20);
    ctx.moveTo((x + 1) * cellSize - 20, y * cellSize + 20);
    ctx.lineTo(x * cellSize + 20, (y + 1) * cellSize - 20);
    ctx.stroke();
}

function drawO(x, y) {
    ctx.beginPath();
    ctx.arc(x * cellSize + cellSize / 2, y * cellSize + cellSize / 2, cellSize / 2 - 20, 0, 2 * Math.PI);
    ctx.stroke();
}

function checkGameState() {
    // Check for a winner
    for (let i = 0; i < 3; i++) {
        if (board[i][0] === board[i][1] && board[i][1] === board[i][2] && board[i][0] !== '') return board[i][0];
        if (board[0][i] === board[1][i] && board[1][i] === board[2][i] && board[0][i] !== '') return board[0][i];
    }
    if (board[0][0] === board[1][1] && board[1][1] === board[2][2] && board[0][0] !== '') return board[0][0];
    if (board[0][2] === board[1][1] && board[1][1] === board[2][0] && board[0][2] !== '') return board[0][2];

    // Check for a draw
    let isDraw = true;
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            if (board[i][j] === '') {
                isDraw = false;
                break;
            }
        }
        if (!isDraw) break;
    }
    if (isDraw) return 'draw';

    return null;
}

const gameOverMessage = document.getElementById('game-over-message');
const winnerMessage = document.getElementById('winner-message');
const playAgainButton = document.getElementById('play-again');
let isGameOver = false;

function handleGameOver(gameState) {
    isGameOver = true;
    if (gameState === 'draw') {
        winnerMessage.textContent = 'It\'s a draw!';
    } else {
        winnerMessage.textContent = gameState + ' wins!';
    }
    gameOverMessage.style.display = 'block';
}

function resetGame() {
    isGameOver = false;
    currentPlayer = 'X';
    for (let i = 0; i < 3; i++) {
        for (let j = 0; j < 3; j++) {
            board[i][j] = '';
        }
    }
    gameOverMessage.style.display = 'none';
    render();
}

playAgainButton.addEventListener('click', resetGame);

canvas.addEventListener('click', (event) => {
    if (isGameOver) return;
    const x = Math.floor(event.offsetX / cellSize);
    const y = Math.floor(event.offsetY / cellSize);
    if (board[y][x] === '') {
        board[y][x] = currentPlayer;
        currentPlayer = (currentPlayer === 'X') ? 'O' : 'X';
        render();
        const gameState = checkGameState();
        if (gameState) {
            handleGameOver(gameState);
        }
    }
});

render();
