const cells = document.querySelectorAll('.cell');
const winnerMessage = document.getElementById('winner-message');
const restartButton = document.getElementById('restart-btn');
const resetScoresButton = document.getElementById('reset-scores-btn');
const currentPlayerDisplay = document.getElementById('current-player');
const gameSection = document.getElementById('game');
const humanVsHumanButton = document.getElementById('human-vs-human-btn');
const humanVsComputerButton = document.getElementById('human-vs-computer-btn');
const modeButtons = document.querySelector('.mode-buttons');
const computerModeSection = document.getElementById('computer-mode');
const humanModeSection = document.getElementById('human-mode');
const startBtnHuman = document.getElementById('start-btn-human');
const startBtnComputer = document.getElementById('start-btn-computer');
const difficultySelect = document.getElementById('difficulty');
const winsCount = document.getElementById('wins-count');
const lossesCount = document.getElementById('losses-count');
const drawsCount = document.getElementById('draws-count');

let currentPlayer = 'X';
let gameActive = false;
let gameState = ['', '', '', '', '', '', '', '', ''];
let player1Name = '';
let player2Name = '';
let gameMode = '';
let computerDifficulty = 'medium';
let scores = {
  wins: 0,
  losses: 0,
  draws: 0
};

const winningConditions = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

function handleCellClick(e) {
  const clickedCell = e.target;
  const clickedCellIndex = parseInt(clickedCell.getAttribute('data-cell-index'));

  if (gameState[clickedCellIndex] !== '' || !gameActive) return;

  gameState[clickedCellIndex] = currentPlayer;
  clickedCell.textContent = currentPlayer;
  clickedCell.classList.add(currentPlayer.toLowerCase());

  if (checkWin()) {
    endGame(false);
    markWinningCells();
  } else if (isBoardFull()) {
    endGame(true);
  } else {
    currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
    updateCurrentPlayerDisplay();
    if (gameMode === 'human_vs_computer' && currentPlayer === 'O') {
      gameActive = false;
      setTimeout(computerPlay, 500);
    }
  }
}

function checkWin() {
  return winningConditions.some(condition => {
    return condition.every(index => {
      return gameState[index] === currentPlayer;
    });
  });
}

function isBoardFull() {
  return gameState.every(cell => {
    return cell !== '';
  });
}

function endGame(draw) {
  gameActive = false;
  if (draw) {
    winnerMessage.textContent = "It's a draw!";
    scores.draws++;
    updateScoreDisplay();
  } else {
    winnerMessage.textContent = `${currentPlayer === 'X' ? player1Name : player2Name} wins!`;
    if (gameMode === 'human_vs_computer') {
      if (currentPlayer === 'X') {
        scores.wins++;
      } else {
        scores.losses++;
      }
    } else if (gameMode === 'human_vs_human') {
      if (currentPlayer === 'X') {
        scores.wins++; // Player 1 wins
      } else {
        scores.losses++; // Player 2 wins
      }
    }
    updateScoreDisplay();
  }
}

function updateScoreDisplay() {
  const scoreLabels = document.querySelectorAll('.score-label');

  if (gameMode === 'human_vs_human') {
    scoreLabels[0].textContent = player1Name || 'Player 1';
    scoreLabels[1].textContent = player2Name || 'Player 2';
  } else {
    scoreLabels[0].textContent = 'Wins';
    scoreLabels[1].textContent = 'Losses';
  }

  winsCount.textContent = scores.wins;
  lossesCount.textContent = scores.losses;
  drawsCount.textContent = scores.draws;
}

function resetScores() {
  scores.wins = 0;
  scores.losses = 0;
  scores.draws = 0;
  updateScoreDisplay();
}

function handleKeyPress(e) {
  if (!gameActive) return;

  const key = e.key;
  const currentCell = document.activeElement;

  if (key >= '1' && key <= '9') {
    const cellIndex = parseInt(key) - 1;
    const cell = cells[cellIndex];
    if (cell && gameState[cellIndex] === '') {
      cell.click();
    }
  } else if (key === 'Enter' || key === ' ') {
    if (currentCell && currentCell.classList.contains('cell')) {
      currentCell.click();
    }
  } else if (key === 'r' || key === 'R') {
    restartGame();
  }
}

function markWinningCells() {
  winningConditions.forEach(condition => {
    const [a, b, c] = condition;
    const cellA = cells[a];
    const cellB = cells[b];
    const cellC = cells[c];

    if (
      gameState[a] === currentPlayer &&
      gameState[b] === currentPlayer &&
      gameState[c] === currentPlayer
    ) {
      cellA.classList.add('winning-cell');
      cellB.classList.add('winning-cell');
      cellC.classList.add('winning-cell');
    }
  });
}

function restartGame() {
  currentPlayer = 'X';
  gameActive = true;
  gameState = ['', '', '', '', '', '', '', '', ''];
  winnerMessage.textContent = '';
  cells.forEach(cell => {
    cell.textContent = '';
    cell.classList.remove('x', 'o', 'winning-cell');
  });
  updateCurrentPlayerDisplay();
}

function startGameHuman() {
  gameMode = 'human_vs_human';
  player1Name = document.getElementById('player1-human').value || 'Player 1';
  player2Name = document.getElementById('player2-human').value || 'Player 2';
  humanModeSection.classList.add('hidden');
  gameSection.classList.remove('hidden');
  updateScoreDisplay();
  restartGame();
}

function startGameComputer() {
  gameMode = 'human_vs_computer';
  player1Name = document.getElementById('player1-computer').value || 'Player 1';
  player2Name = 'Computer';
  computerDifficulty = difficultySelect.value;
  computerModeSection.classList.add('hidden');
  gameSection.classList.remove('hidden');
  updateScoreDisplay();
  restartGame();
}

function updateCurrentPlayerDisplay() {
  if (gameActive) {
    currentPlayerDisplay.textContent = `Current Turn: ${currentPlayer === 'X' ? player1Name : player2Name}`;
  }
}

// AI Functions
function getEmptyCells() {
  return gameState.reduce((empty, cell, index) => {
    if (cell === '') empty.push(index);
    return empty;
  }, []);
}

function evaluateLine(a, b, c, player) {
  const count = [gameState[a], gameState[b], gameState[c]].filter(cell => cell === player).length;
  const empty = [gameState[a], gameState[b], gameState[c]].filter(cell => cell === '').length;
  return { count, empty };
}

function countThreats(player) {
  let winningMove = null;
  let blockingMove = null;

  for (let condition of winningConditions) {
    const [a, b, c] = condition;
    const eval_result = evaluateLine(a, b, c, player);

    if (eval_result.count === 2 && eval_result.empty === 1) {
      const emptyIndex = [a, b, c].find(i => gameState[i] === '');
      if (player === 'O') {
        winningMove = emptyIndex;
      } else {
        blockingMove = emptyIndex;
      }
    }
  }

  return { winningMove, blockingMove };
}

function getStrategicMove() {
  // Check if computer can win
  const threats = countThreats('O');
  if (threats.winningMove !== null) {
    return threats.winningMove;
  }

  // Check if player can win and block
  const playerThreats = countThreats('X');
  if (playerThreats.winningMove !== null) {
    return playerThreats.winningMove;
  }

  // Take center if available
  if (gameState[4] === '') {
    return 4;
  }

  // Take a corner if available
  const corners = [0, 2, 6, 8].filter(i => gameState[i] === '');
  if (corners.length > 0) {
    return corners[Math.floor(Math.random() * corners.length)];
  }

  // Take any available cell
  const empty = getEmptyCells();
  return empty[Math.floor(Math.random() * empty.length)];
}

function computerPlay() {
  const emptyCells = getEmptyCells();
  if (emptyCells.length === 0) return;

  let moveIndex;

  if (computerDifficulty === 'easy') {
    moveIndex = emptyCells[Math.floor(Math.random() * emptyCells.length)];
  } else if (computerDifficulty === 'medium') {
    moveIndex = getStrategicMove();
  } else if (computerDifficulty === 'hard') {
    moveIndex = minimax(gameState, 'O').index;
  }

  gameState[moveIndex] = 'O';
  cells[moveIndex].textContent = 'O';
  cells[moveIndex].classList.add('o');

  if (checkWin()) {
    currentPlayer = 'O';
    endGame(false);
    markWinningCells();
  } else if (isBoardFull()) {
    endGame(true);
  } else {
    currentPlayer = 'X';
    gameActive = true;
    updateCurrentPlayerDisplay();
  }
}

function minimax(board, player) {
  const emptyCells = board.reduce((empty, cell, index) => {
    if (cell === '') empty.push(index);
    return empty;
  }, []);

  // Check for terminal states
  const getWinner = (state) => {
    for (let condition of winningConditions) {
      const [a, b, c] = condition;
      if (state[a] !== '' && state[a] === state[b] && state[b] === state[c]) {
        return state[a];
      }
    }
    return null;
  };

  const winner = getWinner(board);
  if (winner === 'O') return { score: 10 };
  if (winner === 'X') return { score: -10 };
  if (emptyCells.length === 0) return { score: 0 };

  let best = player === 'O' ? { score: -Infinity } : { score: Infinity };

  for (let index of emptyCells) {
    board[index] = player;
    const result = minimax(board, player === 'O' ? 'X' : 'O');
    board[index] = '';
    result.index = index;

    if (player === 'O') {
      if (result.score > best.score) best = result;
    } else {
      if (result.score < best.score) best = result;
    }
  }

  return best;
}

// Event listeners
cells.forEach(cell => {
  cell.addEventListener('click', handleCellClick);
});

document.addEventListener('keydown', handleKeyPress);

restartButton.addEventListener('click', () => {
  modeButtons.style.display = 'flex';
  computerModeSection.classList.add('hidden');
  humanModeSection.classList.add('hidden');
  gameSection.classList.add('hidden');
});

resetScoresButton.addEventListener('click', resetScores);

startBtnHuman.addEventListener('click', startGameHuman);
startBtnComputer.addEventListener('click', startGameComputer);

humanVsHumanButton.addEventListener('click', () => {
  gameMode = 'human_vs_human';
  modeButtons.style.display = 'none';
  humanModeSection.classList.remove('hidden');
});

humanVsComputerButton.addEventListener('click', () => {
  gameMode = 'human_vs_computer';
  modeButtons.style.display = 'none';
  computerModeSection.classList.remove('hidden');
});
