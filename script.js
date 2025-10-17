const gridSize = 8;
const mineCount = 10;
const gameContainer = document.getElementById('game');
let board = [];

// Initialize the board data structure
function initBoard() {
  board = [];
  for (let i = 0; i < gridSize; i++) {
    const row = [];
    for (let j = 0; j < gridSize; j++) {
      row.push({
        mine: false,
        revealed: false,
        neighborMines: 0
      });
    }
    board.push(row);
  }
}

// Place mines randomly
function placeMines() {
  let minesPlaced = 0;
  while (minesPlaced < mineCount) {
    const row = Math.floor(Math.random() * gridSize);
    const col = Math.floor(Math.random() * gridSize);
    if (!board[row][col].mine) {
      board[row][col].mine = true;
      minesPlaced++;
    }
  }
}

// Calculate neighbor mines for each cell
function calculateNeighbors() {
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0], [1, 1]
  ];
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      let count = 0;
      for (const [dx, dy] of directions) {
        const x = i + dx;
        const y = j + dy;
        if (x >= 0 && x < gridSize && y >= 0 && y < gridSize) {
          if (board[x][y].mine) {
            count++;
          }
        }
      }
      board[i][j].neighborMines = count;
    }
  }
}

// Create DOM cells
function createCells() {
  gameContainer.innerHTML = '';
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      const cellDiv = document.createElement('div');
      cellDiv.classList.add('cell');
      cellDiv.dataset.row = i;
      cellDiv.dataset.col = j;
      cellDiv.addEventListener('click', handleCellClick);
      gameContainer.appendChild(cellDiv);
    }
  }
}

// Reveal cell and handle game logic
function revealCell(row, col) {
  const cellData = board[row][col];
  const cellDivs = document.querySelectorAll('.cell');
  const index = row * gridSize + col;
  const cellDiv = cellDivs[index];

  if (cellData.revealed) return;
  cellData.revealed = true;
  cellDiv.classList.add('revealed');

  if (cellData.mine) {
    cellDiv.classList.add('mine');
    alert('Game Over!');
    revealAllMines();
  } else {
    if (cellData.neighborMines > 0) {
      cellDiv.textContent = cellData.neighborMines;
    } else {
      // Auto-reveal neighboring cells if zero neighbors
      revealNeighbors(row, col);
    }
  }
}

// Reveal all mines when game over
function revealAllMines() {
  for (let i = 0; i < gridSize; i++) {
    for (let j = 0; j < gridSize; j++) {
      if (board[i][j].mine) {
        const index = i * gridSize + j;
        const cellDiv = document.querySelectorAll('.cell')[index];
        cellDiv.classList.add('mine');
      }
    }
  }
}

// Reveal neighbors recursively for zero neighbor mines
function revealNeighbors(row, col) {
  const directions = [
    [-1, -1], [-1, 0], [-1, 1],
    [0, -1],           [0, 1],
    [1, -1],  [1, 0], [1, 1]
  ];
  for (const [dx, dy] of directions) {
    const x = row + dx;
    const y = col + dy;
    if (x >= 0 && x < gridSize && y >= 0 && y < gridSize) {
      if (!board[x][y].revealed && !board[x][y].mine) {
        revealCell(x, y);
        if (board[x][y].neighborMines === 0) {
          revealNeighbors(x, y);
        }
      }
    }
  }
}

// Handle cell click event
function handleCellClick(e) {
  const row = parseInt(e.target.dataset.row);
  const col = parseInt(e.target.dataset.col);
  const cellData = board[row][col];
  if (cellData.revealed) return;
  revealCell(row, col);
}

// Initialize game
function initGame() {
  initBoard();
  placeMines();
  calculateNeighbors();
  createCells();
}

initGame();