// Sudoku Game - Puzzle generation and UI logic

const COLOR_SCHEMES = [
  { name: 'Tokyo Night', bg: '#1a1b26', bg2: '#24283b', cell: '#414868', cellHover: '#565f89', fixed: '#2d3047', text: '#c0caf5', muted: '#9aa5ce', accent: '#7aa2f7', accentHover: '#89b4fa', success: '#9ece6a', error: '#f7768e', border: '#3b4261', borderStrong: '#7aa2f7', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Nord', bg: '#2e3440', bg2: '#3b4252', cell: '#4c566a', cellHover: '#5e81ac', fixed: '#434c5e', text: '#eceff4', muted: '#d8dee9', accent: '#88c0d0', accentHover: '#8fbcbb', success: '#a3be8c', error: '#bf616a', border: '#4c566a', borderStrong: '#88c0d0', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Dracula', bg: '#282a36', bg2: '#44475a', cell: '#6272a4', cellHover: '#bd93f9', fixed: '#44475a', text: '#f8f8f2', muted: '#6272a4', accent: '#bd93f9', accentHover: '#ff79c6', success: '#50fa7b', error: '#ff5555', border: '#6272a4', borderStrong: '#bd93f9', shadow: 'rgba(0,0,0,0.5)' },
  { name: 'Gruvbox Dark', bg: '#282828', bg2: '#3c3836', cell: '#504945', cellHover: '#665c54', fixed: '#3c3836', text: '#ebdbb2', muted: '#a89984', accent: '#fabd2f', accentHover: '#fe8019', success: '#b8bb26', error: '#fb4934', border: '#504945', borderStrong: '#fabd2f', shadow: 'rgba(0,0,0,0.5)' },
  { name: 'Solarized Dark', bg: '#002b36', bg2: '#073642', cell: '#586e75', cellHover: '#657b83', fixed: '#073642', text: '#839496', muted: '#93a1a1', accent: '#268bd2', accentHover: '#2aa198', success: '#859900', error: '#dc322f', border: '#586e75', borderStrong: '#268bd2', shadow: 'rgba(0,0,0,0.5)' },
  { name: 'Monokai', bg: '#272822', bg2: '#3e3d32', cell: '#49483e', cellHover: '#75715e', fixed: '#3e3d32', text: '#f8f8f2', muted: '#75715e', accent: '#66d9ef', accentHover: '#a6e22e', success: '#a6e22e', error: '#f92672', border: '#49483e', borderStrong: '#66d9ef', shadow: 'rgba(0,0,0,0.5)' },
  { name: 'One Dark', bg: '#282c34', bg2: '#21252b', cell: '#3e4451', cellHover: '#565c64', fixed: '#21252b', text: '#abb2bf', muted: '#5c6370', accent: '#61afef', accentHover: '#56b6c2', success: '#98c379', error: '#e06c75', border: '#3e4451', borderStrong: '#61afef', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Catppuccin Mocha', bg: '#1e1e2e', bg2: '#313244', cell: '#45475a', cellHover: '#585b70', fixed: '#313244', text: '#cdd6f4', muted: '#a6adc8', accent: '#89b4fa', accentHover: '#b4befe', success: '#a6e3a1', error: '#f38ba8', border: '#45475a', borderStrong: '#89b4fa', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Rose Pine', bg: '#191724', bg2: '#1f1d2e', cell: '#26233a', cellHover: '#6e6a86', fixed: '#1f1d2e', text: '#e0def4', muted: '#908caa', accent: '#eb6f92', accentHover: '#f6c177', success: '#9ccfd8', error: '#eb6f92', border: '#26233a', borderStrong: '#eb6f92', shadow: 'rgba(0,0,0,0.5)' },
  { name: 'Everforest', bg: '#2f383e', bg2: '#374247', cell: '#4a555b', cellHover: '#5c6a72', fixed: '#374247', text: '#d3c6aa', muted: '#9da9a0', accent: '#7fbbb3', accentHover: '#83c092', success: '#a7c080', error: '#e67e80', border: '#4a555b', borderStrong: '#7fbbb3', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Kanagawa', bg: '#1f1f28', bg2: '#2a2a37', cell: '#363646', cellHover: '#54546d', fixed: '#2a2a37', text: '#dcd7ba', muted: '#9cabca', accent: '#7fb4ca', accentHover: '#a3d4d5', success: '#98bb6c', error: '#e46876', border: '#363646', borderStrong: '#7fb4ca', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Material Ocean', bg: '#0f111a', bg2: '#1a1f35', cell: '#292d3e', cellHover: '#434758', fixed: '#1a1f35', text: '#a6accd', muted: '#676e95', accent: '#82aaff', accentHover: '#89ddff', success: '#c3e88d', error: '#f07178', border: '#292d3e', borderStrong: '#82aaff', shadow: 'rgba(0,0,0,0.5)' },
  { name: 'Outrun', bg: '#0d0221', bg2: '#1a0a2e', cell: '#2d1b4e', cellHover: '#4a2c6b', fixed: '#1a0a2e', text: '#f0e6ef', muted: '#b8a9c9', accent: '#ff2a6d', accentHover: '#05d9e8', success: '#05d9e8', error: '#ff2a6d', border: '#2d1b4e', borderStrong: '#ff2a6d', shadow: 'rgba(255,42,109,0.2)' },
  { name: 'Synthwave', bg: '#2b213a', bg2: '#241734', cell: '#3d2c5a', cellHover: '#5c3d7a', fixed: '#241734', text: '#f92aad', muted: '#b893ce', accent: '#ff7edb', accentHover: '#36f9f6', success: '#72e1d1', error: '#ff7edb', border: '#3d2c5a', borderStrong: '#ff7edb', shadow: 'rgba(255,126,219,0.3)' },
  { name: 'Forest', bg: '#1a2421', bg2: '#243329', cell: '#2d4035', cellHover: '#3d5245', fixed: '#243329', text: '#c8d5c8', muted: '#8fa38f', accent: '#7cb87c', accentHover: '#9dd49d', success: '#7cb87c', error: '#e07a7a', border: '#2d4035', borderStrong: '#7cb87c', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Midnight Blue', bg: '#0d1b2a', bg2: '#1b263b', cell: '#415a77', cellHover: '#778da9', fixed: '#1b263b', text: '#e0e1dd', muted: '#778da9', accent: '#4cc9f0', accentHover: '#72efdd', success: '#06d6a0', error: '#ef476f', border: '#415a77', borderStrong: '#4cc9f0', shadow: 'rgba(0,0,0,0.5)' },
  { name: 'Sunset', bg: '#2d1b2e', bg2: '#3d2a3d', cell: '#5c3d5c', cellHover: '#7d5c7d', fixed: '#3d2a3d', text: '#f5e6e8', muted: '#c9a0b8', accent: '#e07a5f', accentHover: '#f4a261', success: '#81b29a', error: '#e07a5f', border: '#5c3d5c', borderStrong: '#e07a5f', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Ocean', bg: '#0a1929', bg2: '#0d2137', cell: '#1e4976', cellHover: '#2d5a87', fixed: '#0d2137', text: '#b2d4e6', muted: '#7eb8da', accent: '#3399ff', accentHover: '#66b3ff', success: '#4caf50', error: '#f44336', border: '#1e4976', borderStrong: '#3399ff', shadow: 'rgba(0,0,0,0.5)' },
  { name: 'Amber', bg: '#1c1917', bg2: '#292524', cell: '#44403c', cellHover: '#57534e', fixed: '#292524', text: '#fafaf9', muted: '#a8a29e', accent: '#f59e0b', accentHover: '#fbbf24', success: '#22c55e', error: '#ef4444', border: '#44403c', borderStrong: '#f59e0b', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Slate', bg: '#0f172a', bg2: '#1e293b', cell: '#334155', cellHover: '#475569', fixed: '#1e293b', text: '#f1f5f9', muted: '#94a3b8', accent: '#38bdf8', accentHover: '#7dd3fc', success: '#4ade80', error: '#f87171', border: '#334155', borderStrong: '#38bdf8', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Light Minimal', bg: '#f8fafc', bg2: '#f1f5f9', cell: '#e2e8f0', cellHover: '#cbd5e1', fixed: '#f1f5f9', text: '#1e293b', muted: '#64748b', accent: '#0ea5e9', accentHover: '#38bdf8', success: '#22c55e', error: '#ef4444', border: '#cbd5e1', borderStrong: '#0ea5e9', shadow: 'rgba(0,0,0,0.1)' },
  { name: 'Light Warm', bg: '#fef3c7', bg2: '#fde68a', cell: '#fcd34d', cellHover: '#fbbf24', fixed: '#fde68a', text: '#78350f', muted: '#92400e', accent: '#d97706', accentHover: '#b45309', success: '#059669', error: '#dc2626', border: '#f59e0b', borderStrong: '#d97706', shadow: 'rgba(0,0,0,0.15)' },
  { name: 'Light Blue', bg: '#eff6ff', bg2: '#dbeafe', cell: '#bfdbfe', cellHover: '#93c5fd', fixed: '#dbeafe', text: '#1e3a8a', muted: '#3b82f6', accent: '#2563eb', accentHover: '#1d4ed8', success: '#059669', error: '#dc2626', border: '#93c5fd', borderStrong: '#2563eb', shadow: 'rgba(0,0,0,0.1)' },
  { name: 'Sepia', bg: '#2c1810', bg2: '#3d2318', cell: '#5c4033', cellHover: '#7d5c4d', fixed: '#3d2318', text: '#f5e6d3', muted: '#c4a882', accent: '#d4a574', accentHover: '#e8c9a8', success: '#8fbc8f', error: '#c75c5c', border: '#5c4033', borderStrong: '#d4a574', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'High Contrast', bg: '#000000', bg2: '#1a1a1a', cell: '#333333', cellHover: '#4d4d4d', fixed: '#1a1a1a', text: '#ffffff', muted: '#b3b3b3', accent: '#00ff00', accentHover: '#33ff33', success: '#00ff00', error: '#ff0000', border: '#666666', borderStrong: '#00ff00', shadow: 'rgba(0,255,0,0.2)' },
  { name: 'Purple Haze', bg: '#1a0a2e', bg2: '#2d1b4e', cell: '#4a2c6b', cellHover: '#6b3d8b', fixed: '#2d1b4e', text: '#e8d5f2', muted: '#b8a9c9', accent: '#9b59b6', accentHover: '#c39bd3', success: '#58d68d', error: '#e74c3c', border: '#4a2c6b', borderStrong: '#9b59b6', shadow: 'rgba(155,89,182,0.3)' },
  { name: 'Mint', bg: '#0d1f1a', bg2: '#1a2f28', cell: '#2d4a3e', cellHover: '#3d5a4e', fixed: '#1a2f28', text: '#d4ede4', muted: '#8fbfa8', accent: '#2ecc71', accentHover: '#58d68d', success: '#2ecc71', error: '#e74c3c', border: '#2d4a3e', borderStrong: '#2ecc71', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Coral', bg: '#2d1a1a', bg2: '#3d2a2a', cell: '#5c3d3d', cellHover: '#7d5c5c', fixed: '#3d2a2a', text: '#f5e6e6', muted: '#c9a0a0', accent: '#e07a5f', accentHover: '#f4a261', success: '#81b29a', error: '#e07a5f', border: '#5c3d3d', borderStrong: '#e07a5f', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Steel', bg: '#1a1d21', bg2: '#252a31', cell: '#3d4349', cellHover: '#5c636b', fixed: '#252a31', text: '#e4e7eb', muted: '#9ca3af', accent: '#60a5fa', accentHover: '#93c5fd', success: '#34d399', error: '#f87171', border: '#3d4349', borderStrong: '#60a5fa', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Cherry', bg: '#2d1519', bg2: '#3d1f24', cell: '#5c2d33', cellHover: '#7d3d43', fixed: '#3d1f24', text: '#f5e6e8', muted: '#c9a0a4', accent: '#e63946', accentHover: '#f4a261', success: '#2a9d8f', error: '#e63946', border: '#5c2d33', borderStrong: '#e63946', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Lavender', bg: '#1e1a2e', bg2: '#2d283d', cell: '#4a455c', cellHover: '#6b657d', fixed: '#2d283d', text: '#e8e5f2', muted: '#b8b0c9', accent: '#9b7ed9', accentHover: '#c4b0f0', success: '#7cb87c', error: '#e07a7a', border: '#4a455c', borderStrong: '#9b7ed9', shadow: 'rgba(0,0,0,0.4)' },
  { name: 'Peacock', bg: '#0a1929', bg2: '#132f4c', cell: '#1e4976', cellHover: '#2d6a9e', fixed: '#132f4c', text: '#b8d4e8', muted: '#7eb8da', accent: '#0077b6', accentHover: '#00b4d8', success: '#2a9d8f', error: '#e63946', border: '#1e4976', borderStrong: '#0077b6', shadow: 'rgba(0,0,0,0.5)' },
  { name: 'Terracotta', bg: '#2d1f1a', bg2: '#3d2a24', cell: '#5c4033', cellHover: '#7d5c4d', fixed: '#3d2a24', text: '#f5e6e0', muted: '#c9a08a', accent: '#d4846a', accentHover: '#e8a88a', success: '#6b8e6b', error: '#c75c5c', border: '#5c4033', borderStrong: '#d4846a', shadow: 'rgba(0,0,0,0.4)' },
];

const DIFFICULTY_CELLS = {
  easy: 35,
  medium: 45,
  hard: 52,
  master: 58,
  extreme: 62
};

let puzzle = [];
let solution = [];
let userBoard = [];
let notes = []; // 9x9 array of Sets for pencil marks
let notesMode = false;
let selectedCell = null;
let timerInterval = null;
let seconds = 0;
let checkResults = null; // { incorrectCells, noteConflictCells } when Check was clicked
let hintedRow = null;
let hintedCell = null; // { r, c }
let mistakesCount = 0;
let gameOver = false;
const MAX_UNDO = 20;
let undoStack = [];

// Generate a valid complete Sudoku grid using backtracking
function generateCompleteGrid() {
  const grid = Array(9).fill(null).map(() => Array(9).fill(0));

  function isValid(row, col, num) {
    for (let i = 0; i < 9; i++) {
      if (grid[row][i] === num || grid[i][col] === num) return false;
    }
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        if (grid[boxRow + i][boxCol + j] === num) return false;
      }
    }
    return true;
  }

  function solve() {
    for (let row = 0; row < 9; row++) {
      for (let col = 0; col < 9; col++) {
        if (grid[row][col] === 0) {
          const nums = [1, 2, 3, 4, 5, 6, 7, 8, 9];
          shuffle(nums);
          for (const num of nums) {
            if (isValid(row, col, num)) {
              grid[row][col] = num;
              if (solve()) return true;
              grid[row][col] = 0;
            }
          }
          return false;
        }
      }
    }
    return true;
  }

  solve();
  return grid;
}

function shuffle(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
}

// Create puzzle by removing numbers from complete grid
function createPuzzle(difficulty = 'medium') {
  const complete = generateCompleteGrid();
  const cellsToRemove = DIFFICULTY_CELLS[difficulty] || 45;

  const puzzle = complete.map(row => [...row]);
  const positions = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      positions.push([r, c]);
    }
  }
  shuffle(positions);

  for (let i = 0; i < cellsToRemove; i++) {
    const [r, c] = positions[i];
    puzzle[r][c] = 0;
  }

  return { puzzle, solution: complete };
}

// DOM and UI
function initGame() {
  const difficulty = document.getElementById('difficulty').value;
  const { puzzle: p, solution: s } = createPuzzle(difficulty);

  puzzle = p;
  solution = s;
  userBoard = p.map(row => [...row]);
  notes = Array(9).fill(null).map(() => Array(9).fill(null).map(() => new Set()));
  selectedCell = null;
  checkResults = null;
  hintedRow = null;
  hintedCell = null;
  mistakesCount = 0;
  gameOver = false;
  undoStack = [];
  seconds = 0;

  stopTimer();
  startTimer();
  renderGrid();
  updateNotesButton();
  updateMistakesDisplay();
  updateGameOverState();
  updateUndoButton();
  clearMessage();
}

function renderGrid() {
  const gridEl = document.getElementById('sudoku-grid');
  gridEl.innerHTML = '';

  for (let row = 0; row < 9; row++) {
    for (let col = 0; col < 9; col++) {
      const cell = document.createElement('div');
      cell.className = 'cell';
      cell.dataset.row = row;
      cell.dataset.col = col;

      const value = userBoard[row][col];
      const isFixed = puzzle[row][col] !== 0;
      const cellNotes = notes[row][col];

      if (value !== 0) {
        cell.textContent = value;
        if (isFixed) cell.classList.add('fixed');
      } else if (cellNotes && cellNotes.size > 0) {
        const conflicting = getConflictingNotes(row, col);
        const notesEl = document.createElement('div');
        notesEl.className = 'cell-notes';
        for (let n = 1; n <= 9; n++) {
          const span = document.createElement('span');
          span.textContent = cellNotes.has(n) ? n : '';
          span.className = 'note-digit' + (conflicting.has(n) ? ' note-digit-error' : '');
          notesEl.appendChild(span);
        }
        cell.appendChild(notesEl);
      }

      cell.addEventListener('click', () => selectCell(row, col, isFixed));
      gridEl.appendChild(cell);
    }
  }
}

function selectCell(row, col, isFixed) {
  if (gameOver || isFixed) return;

  selectedCell = { row, col };
  updateCellStyles();
}

function getCellValue(r, c) {
  return userBoard[r][c] !== 0 ? userBoard[r][c] : puzzle[r][c];
}

function getConflictingNotes(r, c) {
  const conflicting = new Set();
  const cellNotes = notes[r][c];
  if (!cellNotes || cellNotes.size === 0) return conflicting;

  for (const n of cellNotes) {
    for (let i = 0; i < 9; i++) {
      if (i !== c && getCellValue(r, i) === n) { conflicting.add(n); break; }
      if (i !== r && getCellValue(i, c) === n) { conflicting.add(n); break; }
    }
    const boxR = Math.floor(r / 3) * 3;
    const boxC = Math.floor(c / 3) * 3;
    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 3; j++) {
        const nr = boxR + i;
        const nc = boxC + j;
        if ((nr !== r || nc !== c) && getCellValue(nr, nc) === n) {
          conflicting.add(n);
          break;
        }
      }
    }
  }
  return conflicting;
}

function updateCellStyles() {
  const cells = document.querySelectorAll('.cell');
  const selectedVal = selectedCell ? userBoard[selectedCell.row][selectedCell.col] : null;

  cells.forEach((cell, i) => {
    const r = Math.floor(i / 9);
    const c = i % 9;

    cell.classList.remove('selected', 'highlighted', 'same-number', 'error');

    if (selectedCell) {
      const sameRow = r === selectedCell.row;
      const sameCol = c === selectedCell.col;
      const sameBox =
        Math.floor(r / 3) === Math.floor(selectedCell.row / 3) &&
        Math.floor(c / 3) === Math.floor(selectedCell.col / 3);

      if (r === selectedCell.row && c === selectedCell.col) {
        cell.classList.add('selected');
      } else if (sameRow || sameCol || sameBox) {
        cell.classList.add('highlighted');
      }

      const val = userBoard[r][c];
      if (val !== 0 && val === selectedVal && (sameRow || sameCol || sameBox)) {
        cell.classList.add('same-number');
      }

      const isWrongValue = val !== 0 && puzzle[r][c] === 0 && val !== solution[r][c];
      const isNoteOnlyConflict = val === 0 && checkResults?.noteConflictDigits?.has(`${r},${c}`);
      if (isWrongValue || (checkResults && checkResults.incorrectCells.has(`${r},${c}`))) {
        cell.classList.add('error');
      }
      if (isNoteOnlyConflict) refreshCell(r, c, checkResults.noteConflictDigits.get(`${r},${c}`));
    } else {
      const val = userBoard[r][c];
      const isWrongValue = val !== 0 && puzzle[r][c] === 0 && val !== solution[r][c];
      const isNoteOnlyConflict = val === 0 && checkResults?.noteConflictDigits?.has(`${r},${c}`);
      if (isWrongValue || (checkResults && checkResults.incorrectCells.has(`${r},${c}`))) {
        cell.classList.add('error');
      }
      if (isNoteOnlyConflict) refreshCell(r, c, checkResults.noteConflictDigits.get(`${r},${c}`));
    }
  });
}

function pushUndoState(row, col, wasMistake = false) {
  if (undoStack.length >= MAX_UNDO) undoStack.shift();
  undoStack.push({
    row,
    col,
    userValue: userBoard[row][col],
    notes: [...notes[row][col]],
    wasMistake
  });
}

function undo() {
  if (gameOver || undoStack.length === 0) return;
  const state = undoStack.pop();
  const { row, col, userValue, notes: savedNotes, wasMistake } = state;
  if (wasMistake) {
    mistakesCount = Math.max(0, mistakesCount - 1);
    if (mistakesCount < 3) {
      gameOver = false;
      startTimer();
      updateGameOverState();
    }
  }
  userBoard[row][col] = userValue;
  notes[row][col].clear();
  savedNotes.forEach(n => notes[row][col].add(n));
  checkResults = null;
  clearHintRow();
  refreshCell(row, col);
  getCellsAffectedByValueAt(row, col).forEach(([r, c]) => {
    if (notes[r][c]?.size > 0) refreshCell(r, c);
  });
  updateCellStyles();
  updateMistakesDisplay();
  updateUndoButton();
}

function setCellValue(num) {
  if (gameOver || !selectedCell || puzzle[selectedCell.row][selectedCell.col] !== 0) return;

  const { row, col } = selectedCell;
  const cellEl = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);

  const willBeMistake = !notesMode && num !== 0 && num !== solution[row][col];
  pushUndoState(row, col, willBeMistake);

  if (num === 0) {
    userBoard[row][col] = 0;
    notes[row][col].clear();
  } else if (notesMode) {
    // Toggle pencil mark
    if (notes[row][col].has(num)) {
      notes[row][col].delete(num);
    } else {
      notes[row][col].add(num);
    }
  } else {
    // Fill mode
    userBoard[row][col] = num;
    if (num !== 0) notes[row][col].clear();
    if (num !== 0 && num !== solution[row][col]) {
      mistakesCount++;
      updateMistakesDisplay();
      if (mistakesCount >= 3) {
        gameOver = true;
        stopTimer();
        updateGameOverState();
        showMessage('Game over!', 'error', 999999);
      }
    }
  }

  const noteCellsToRefresh = checkResults?.noteConflictDigits
    ? [...checkResults.noteConflictDigits.keys()] : [];
  checkResults = null;
  clearHintRow();
  refreshCell(row, col);
  noteCellsToRefresh.forEach(key => {
    const [r, c] = key.split(',').map(Number);
    if (r !== row || c !== col) refreshCell(r, c);
  });
  if (!notesMode || num === 0) {
    getCellsAffectedByValueAt(row, col).forEach(([r, c]) => {
      if (notes[r][c]?.size > 0) refreshCell(r, c);
    });
  }
  updateCellStyles();
  updateUndoButton();
}

function refreshCell(row, col, conflictingNotes = null) {
  const cellEl = document.querySelector(`[data-row="${row}"][data-col="${col}"]`);
  const value = userBoard[row][col];
  const cellNotes = notes[row][col];

  cellEl.innerHTML = '';
  if (value !== 0) {
    cellEl.textContent = value;
  } else if (cellNotes && cellNotes.size > 0) {
    const conflicts = conflictingNotes ?? getConflictingNotes(row, col);
    const notesEl = document.createElement('div');
    notesEl.className = 'cell-notes';
    for (let n = 1; n <= 9; n++) {
      const span = document.createElement('span');
      span.textContent = cellNotes.has(n) ? n : '';
      span.className = 'note-digit' + (conflicts.has(n) ? ' note-digit-error' : '');
      notesEl.appendChild(span);
    }
    cellEl.appendChild(notesEl);
  }
}

function getCellsAffectedByValueAt(row, col) {
  const affected = [];
  for (let i = 0; i < 9; i++) {
    if (i !== col) affected.push([row, i]);
    if (i !== row) affected.push([i, col]);
  }
  const boxR = Math.floor(row / 3) * 3;
  const boxC = Math.floor(col / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const r = boxR + i;
      const c = boxC + j;
      if (r !== row || c !== col) affected.push([r, c]);
    }
  }
  return affected;
}

function updateNotesButton() {
  const btn = document.getElementById('notes-toggle');
  btn.classList.toggle('active', notesMode);
}

function updateMistakesDisplay() {
  const container = document.querySelector('.mistakes');
  const el = document.getElementById('mistakes-display');
  if (el) el.textContent = mistakesCount;
  if (container) container.classList.toggle('mistakes-warn', mistakesCount > 0);
}

function updateGameOverState() {
  document.body.classList.toggle('game-over', gameOver);
}

function updateUndoButton() {
  const btn = document.getElementById('undo-btn');
  if (btn) btn.disabled = gameOver || undoStack.length === 0;
}

function startTimer() {
  const display = document.getElementById('timer-display');
  display.textContent = '0:00';

  timerInterval = setInterval(() => {
    seconds++;
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    display.textContent = `${m}:${s.toString().padStart(2, '0')}`;
  }, 1000);
}

function stopTimer() {
  if (timerInterval) {
    clearInterval(timerInterval);
    timerInterval = null;
  }
}

function showMessage(text, type = 'success', duration = 3000, onHide = null) {
  const msg = document.getElementById('message');
  msg.textContent = text;
  msg.className = `message ${type}`;
  msg.classList.remove('hidden');

  setTimeout(() => {
    msg.classList.add('hidden');
    onHide?.();
  }, duration);
}

function setHintRowBlink(row, add) {
  document.querySelectorAll('.cell').forEach((cell, i) => {
    const r = Math.floor(i / 9);
    if (r === row) cell.classList.toggle('hint-blink', add);
  });
}

function setHintCellHighlight(r, c, add) {
  const cell = document.querySelector(`[data-row="${r}"][data-col="${c}"]`);
  if (cell) cell.classList.toggle('hint-cell', add);
}

function clearHintRow() {
  const wasHintedCell = hintedCell && selectedCell &&
    selectedCell.row === hintedCell.r && selectedCell.col === hintedCell.c;
  if (hintedRow !== null) {
    setHintRowBlink(hintedRow, false);
    hintedRow = null;
  }
  if (hintedCell !== null) {
    setHintCellHighlight(hintedCell.r, hintedCell.c, false);
    hintedCell = null;
  }
  if (wasHintedCell) {
    selectedCell = null;
    updateCellStyles();
  }
}

function clearMessage() {
  document.getElementById('message').classList.add('hidden');
}

function getPossibleValues(r, c) {
  const used = new Set();
  for (let i = 0; i < 9; i++) {
    const rowVal = getCellValue(r, i);
    const colVal = getCellValue(i, c);
    if (rowVal) used.add(rowVal);
    if (colVal) used.add(colVal);
  }
  const boxR = Math.floor(r / 3) * 3;
  const boxC = Math.floor(c / 3) * 3;
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 3; j++) {
      const v = getCellValue(boxR + i, boxC + j);
      if (v) used.add(v);
    }
  }
  const possible = [];
  for (let n = 1; n <= 9; n++) {
    if (!used.has(n)) possible.push(n);
  }
  return possible;
}

function getHint() {
  if (gameOver) return;
  clearHintRow();

  const emptyCells = [];
  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      if (userBoard[r][c] === 0 && puzzle[r][c] === 0) {
        const possible = getPossibleValues(r, c);
        emptyCells.push({ r, c, possible });
      }
    }
  }

  if (emptyCells.length === 0) {
    showMessage('Puzzle complete! No hints needed.', 'success');
    return;
  }

  const nakedSingle = emptyCells.find(c => c.possible.length === 1);
  if (nakedSingle) {
    const { r, c, possible } = nakedSingle;
    const num = possible[0];
    hintedRow = r;
    hintedCell = { r, c };
    setHintRowBlink(r, true);
    setHintCellHighlight(r, c, true);
    selectedCell = { row: r, col: c };
    updateCellStyles();

    const excluded = [1, 2, 3, 4, 5, 6, 7, 8, 9].filter(n => n !== num).join(', ');
    showMessage(
      `Place ${num}. Why? Each row, column, and 3×3 box must contain 1–9 exactly once. This cell's row, column, and box already have ${excluded}, so ${num} is the only number left that can go here.`,
      'hint',
      10000,
      clearHintRow
    );
    return;
  }

  const bestForNotes = emptyCells
    .filter(c => c.possible.length > 1 && c.possible.length < 9)
    .filter(c => !c.possible.every(n => notes[c.r][c.c].has(n)))
    .sort((a, b) => a.possible.length - b.possible.length)[0];
  if (!bestForNotes) {
    showMessage(
      'No obvious move or notes found. Fill in more cells first.',
      'hint',
      6000
    );
    return;
  }

  const { r, c, possible } = bestForNotes;
  pushUndoState(r, c);
  possible.forEach(n => notes[r][c].add(n));
  refreshCell(r, c);
  hintedRow = r;
  hintedCell = { r, c };
  setHintRowBlink(r, true);
  setHintCellHighlight(r, c, true);
  selectedCell = { row: r, col: c };
  updateCellStyles();

  const notesList = possible.join(', ');
  updateUndoButton();
  showMessage(
    `Added notes ${notesList} to this cell. These are the only numbers that can go here—all others already appear in its row, column, or 3×3 box.`,
    'hint',
    10000,
    clearHintRow
  );
}

function checkSolution() {
  const incorrectCells = new Set();
  const noteConflictDigits = new Map();
  let emptyCount = 0;

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const userVal = userBoard[r][c];
      const correctVal = solution[r][c];
      if (userVal === 0) {
        emptyCount++;
        const conflicting = getConflictingNotes(r, c);
        if (conflicting.size > 0) {
          noteConflictDigits.set(`${r},${c}`, conflicting);
        }
      } else if (userVal !== correctVal) {
        incorrectCells.add(`${r},${c}`);
      }
    }
  }

  checkResults = { incorrectCells, noteConflictDigits };
  selectedCell = null;

  for (const [key, conflicting] of noteConflictDigits) {
    const [r, c] = key.split(',').map(Number);
    refreshCell(r, c, conflicting);
  }
  updateCellStyles();

  const totalErrors = incorrectCells.size + noteConflictDigits.size;
  if (incorrectCells.size === 0 && noteConflictDigits.size === 0 && emptyCount === 0) {
    stopTimer();
    checkResults = null;
    showMessage('Congratulations! You solved it!', 'success');
  } else if (totalErrors > 0) {
    const parts = [];
    if (incorrectCells.size > 0) parts.push(`${incorrectCells.size} wrong`);
    if (noteConflictDigits.size > 0) parts.push(`${noteConflictDigits.size} note conflict${noteConflictDigits.size === 1 ? '' : 's'}`);
    showMessage(`${parts.join(', ')}. Keep trying!`, 'error');
  } else {
    checkResults = null;
    showMessage(`${emptyCount} cell${emptyCount === 1 ? '' : 's'} remaining.`, 'success');
  }
}

// Event listeners
document.getElementById('new-game').addEventListener('click', initGame);
document.getElementById('check').addEventListener('click', checkSolution);
document.getElementById('hint').addEventListener('click', getHint);
document.getElementById('undo-btn').addEventListener('click', undo);
document.getElementById('notes-toggle').addEventListener('click', () => {
  notesMode = !notesMode;
  updateNotesButton();
});

document.querySelectorAll('.num-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const num = parseInt(btn.dataset.num, 10);
    setCellValue(num);
  });
});

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey && e.key === 'z') {
    e.preventDefault();
    undo();
    return;
  }
  if (e.key === 'n' || e.key === 'N') {
    notesMode = !notesMode;
    updateNotesButton();
    return;
  }
  if (e.key >= '1' && e.key <= '9') {
    setCellValue(parseInt(e.key, 10));
  } else if (e.key === 'Backspace' || e.key === 'Delete' || e.key === '0') {
    setCellValue(0);
  } else if (e.key === 'ArrowUp' && selectedCell && selectedCell.row > 0) {
    selectCell(selectedCell.row - 1, selectedCell.col, puzzle[selectedCell.row - 1][selectedCell.col] !== 0);
  } else if (e.key === 'ArrowDown' && selectedCell && selectedCell.row < 8) {
    selectCell(selectedCell.row + 1, selectedCell.col, puzzle[selectedCell.row + 1][selectedCell.col] !== 0);
  } else if (e.key === 'ArrowLeft' && selectedCell && selectedCell.col > 0) {
    selectCell(selectedCell.row, selectedCell.col - 1, puzzle[selectedCell.row][selectedCell.col - 1] !== 0);
  } else if (e.key === 'ArrowRight' && selectedCell && selectedCell.col < 8) {
    selectCell(selectedCell.row, selectedCell.col + 1, puzzle[selectedCell.row][selectedCell.col + 1] !== 0);
  }
});

function applyTheme(index) {
  const scheme = COLOR_SCHEMES[index] || COLOR_SCHEMES[0];
  const root = document.documentElement;
  root.style.setProperty('--bg-primary', scheme.bg);
  root.style.setProperty('--bg-secondary', scheme.bg2);
  root.style.setProperty('--bg-cell', scheme.cell);
  root.style.setProperty('--bg-cell-hover', scheme.cellHover);
  root.style.setProperty('--bg-fixed', scheme.fixed);
  root.style.setProperty('--text-primary', scheme.text);
  root.style.setProperty('--text-muted', scheme.muted);
  root.style.setProperty('--accent', scheme.accent);
  root.style.setProperty('--accent-hover', scheme.accentHover);
  root.style.setProperty('--success', scheme.success);
  root.style.setProperty('--error', scheme.error);
  root.style.setProperty('--border', scheme.border);
  root.style.setProperty('--border-strong', scheme.borderStrong);
  const r = parseInt(scheme.cell.slice(1, 3), 16) || 0;
  const g = parseInt(scheme.cell.slice(3, 5), 16) || 0;
  const b = parseInt(scheme.cell.slice(5, 7), 16) || 0;
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  const cellBorder = scheme.cellBorder || (luminance > 0.6 ? 'rgba(0,0,0,0.2)' : 'rgba(255,255,255,0.15)');
  root.style.setProperty('--cell-border', cellBorder);
  root.style.setProperty('--shadow', scheme.shadow);
}

function initThemes() {
  const select = document.getElementById('theme');
  if (!select) return;
  select.innerHTML = COLOR_SCHEMES.map((s, i) =>
    `<option value="${i}">${s.name}</option>`
  ).join('');
  const saved = localStorage.getItem('sudoku-theme');
  const idx = saved ? parseInt(saved, 10) : 0;
  select.value = Math.min(idx, COLOR_SCHEMES.length - 1);
  applyTheme(parseInt(select.value, 10));
  select.addEventListener('change', () => {
    const i = parseInt(select.value, 10);
    applyTheme(i);
    localStorage.setItem('sudoku-theme', i);
  });
}

// Start the game
initThemes();
initGame();
