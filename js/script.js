// =======================================================
// HELPER: SHOW NOTIFICATION MESSAGE AT BOTTOM-RIGHT
// =======================================================
const messageBox = document.getElementById("message-box");
const messageText = document.getElementById("message-text");
let hideTimeout;

function showMessage(text) {
  messageText.textContent = text;
  messageBox.classList.remove("hidden");

  clearTimeout(hideTimeout);
  hideTimeout = setTimeout(function () {
    messageBox.classList.add("hidden");
  }, 3000);
}

// =======================================================
// INTERACTIVE ELEMENT 1: MOBILE NAVIGATION MENU
// =======================================================
const menuBtn = document.getElementById("menu-btn");
const mobileNav = document.getElementById("mobile-nav");

menuBtn.addEventListener("click", function () {
  mobileNav.classList.toggle("show");
});

// Close mobile menu when a link is clicked
const mobileLinks = document.querySelectorAll(".mobile-link");
mobileLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    mobileNav.classList.remove("show");
  });
});

// =======================================================
// INTERACTIVE ELEMENT 2: SIGN UP / LOG IN MODAL & BUTTONS
// =======================================================
const authModal = document.getElementById("auth-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalHeading = document.getElementById("modal-heading");
const emailField = document.getElementById("email-field");
const emailInput = document.getElementById("email-input");
const submitAuthBtn = document.getElementById("submit-auth-btn");
const authForm = document.getElementById("auth-form");

let isLoginMode = false;

function openAuthModal(mode) {
  authModal.classList.remove("hidden");
  mobileNav.classList.remove("show");

  if (mode === "login") {
    isLoginMode = true;
    modalHeading.textContent = "Log In to KnightZone";
    emailField.classList.add("hidden");
    emailInput.required = false;
    submitAuthBtn.textContent = "Log In";
  } else {
    isLoginMode = false;
    modalHeading.textContent = "Create Free Account";
    emailField.classList.remove("hidden");
    emailInput.required = true;
    submitAuthBtn.textContent = "Sign Up";
  }
}

// Connect all Sign Up and Log In buttons
document.getElementById("login-btn").addEventListener("click", function () {
  openAuthModal("login");
});
document.getElementById("mobile-login-btn").addEventListener("click", function () {
  openAuthModal("login");
});
document.getElementById("signup-btn").addEventListener("click", function () {
  openAuthModal("signup");
});
document.getElementById("mobile-signup-btn").addEventListener("click", function () {
  openAuthModal("signup");
});
document.getElementById("cta-signup-btn").addEventListener("click", function () {
  openAuthModal("signup");
});

// Close modal on X button or outside click
closeModalBtn.addEventListener("click", function () {
  authModal.classList.add("hidden");
});

authModal.addEventListener("click", function (event) {
  if (event.target === authModal) {
    authModal.classList.add("hidden");
  }
});

// Handle Sign Up / Log In form submission
authForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const username = document.getElementById("username-input").value.trim();

  if (isLoginMode) {
    alert("Welcome back, " + username + "! You are now logged in.");
    showMessage("Logged in as " + username);
  } else {
    alert("Account created successfully! Welcome to KnightZone, " + username + ".");
    showMessage("Welcome to KnightZone, " + username + "!");
  }

  authForm.reset();
  authModal.classList.add("hidden");
});

// Play Now, Bot Practice, and Guest Buttons
document.getElementById("play-now-btn").addEventListener("click", function () {
  showMessage("Match ready! Try making your first move on the board below.");
  document.getElementById("board-preview").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("play-bot-btn").addEventListener("click", function () {
  alert("Bot Practice Mode selected! Use the chessboard below to test your opening moves.");
  document.getElementById("board-preview").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("cta-play-btn").addEventListener("click", function () {
  showMessage("Playing as Guest! Scroll to the board to move pieces.");
  document.getElementById("board-preview").scrollIntoView({ behavior: "smooth" });
});

// Feature Cards & Social Links Click Messages
const featureButtons = document.querySelectorAll(".feature-btn");
featureButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const featureName = button.getAttribute("data-name");
    if (featureName === "Puzzles") {
      loadPuzzle();
      document.getElementById("board-preview").scrollIntoView({ behavior: "smooth" });
    } else {
      showMessage(featureName + " selected! Sign up free to unlock full features.");
    }
  });
});

const socialLinks = document.querySelectorAll(".social-link");
socialLinks.forEach(function (link) {
  link.addEventListener("click", function (event) {
    event.preventDefault();
    const platform = link.getAttribute("data-platform");
    showMessage("Redirecting to KnightZone on " + platform + "...");
  });
});

// =======================================================
// INTERACTIVE ELEMENT 3: INTERACTIVE 8x8 CHESSBOARD
// =======================================================
const chessboard = document.getElementById("chessboard");
const turnText = document.getElementById("turn-text");

// Starting chess position (8x8 2D array)
const startPosition = [
  ["♜", "♞", "♝", "♛", "♚", "♝", "♞", "♜"],
  ["♟", "♟", "♟", "♟", "♟", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["♙", "♙", "♙", "♙", "♙", "♙", "♙", "♙"],
  ["♖", "♘", "♗", "♕", "♔", "♗", "♘", "♖"]
];

// Simple Mate-in-1 Puzzle (Move White Rook from bottom d-file to top d-file)
const puzzlePosition = [
  ["", "", "", "", "", "", "♚", ""],
  ["", "", "", "", "", "♟", "♟", "♟"],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "", "", ""],
  ["", "", "", "", "", "♙", "♙", "♙"],
  ["", "", "", "♖", "", "", "♔", ""]
];

let board = [];
let selectedCell = null;
let isFlipped = false;
let isPuzzleMode = false;
let whiteTurn = true;

// Copy a 2D board array cleanly
function copyBoard(source) {
  return source.map(function (row) {
    return row.slice();
  });
}

// Check if a piece belongs to White
function isWhitePiece(piece) {
  return ["♔", "♕", "♖", "♗", "♘", "♙"].includes(piece);
}

// Draw the 8x8 chessboard in HTML
function renderBoard() {
  chessboard.innerHTML = "";

  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      // Reverse rows and columns if board is flipped
      const row = isFlipped ? 7 - r : r;
      const col = isFlipped ? 7 - c : c;

      const square = document.createElement("div");
      square.classList.add("square");

      // Alternate light and dark squares
      if ((row + col) % 2 === 0) {
        square.classList.add("light");
      } else {
        square.classList.add("dark");
      }

      // Highlight selected square
      if (selectedCell && selectedCell.row === row && selectedCell.col === col) {
        square.classList.add("selected");
      }

      const piece = board[row][col];
      if (piece !== "") {
        square.textContent = piece;
        if (isWhitePiece(piece)) {
          square.classList.add("white-piece");
        } else {
          square.classList.add("black-piece");
        }
      }

      square.addEventListener("click", function () {
        handleSquareClick(row, col);
      });

      chessboard.appendChild(square);
    }
  }
}

// Handle clicking squares to select and move pieces
function handleSquareClick(row, col) {
  const clickedPiece = board[row][col];

  // Step 1: If no square is selected yet, select a piece
  if (selectedCell === null) {
    if (clickedPiece === "") return;
    selectedCell = { row: row, col: col };
    renderBoard();
    return;
  }

  // Step 2: If clicking the same square again, deselect it
  if (selectedCell.row === row && selectedCell.col === col) {
    selectedCell = null;
    renderBoard();
    return;
  }

  // Step 3: Move the selected piece to the new square
  const movingPiece = board[selectedCell.row][selectedCell.col];
  board[row][col] = movingPiece;
  board[selectedCell.row][selectedCell.col] = "";

  // Check if the user solved the Mate-in-1 puzzle (Rook moved to row 0, col 3)
  if (isPuzzleMode && movingPiece === "♖" && row === 0 && col === 3) {
    turnText.textContent = "Checkmate! Great job solving the back-rank puzzle!";
    showMessage("Checkmate! You solved the Mate-in-1 Puzzle!");
    isPuzzleMode = false;
  } else {
    whiteTurn = !whiteTurn;
    turnText.textContent = whiteTurn
      ? "Status: White's turn — Click a piece to move."
      : "Status: Black's turn — Click a piece to move.";
  }

  selectedCell = null;
  renderBoard();
}

// Load Mate-in-1 Puzzle
function loadPuzzle() {
  board = copyBoard(puzzlePosition);
  selectedCell = null;
  isPuzzleMode = true;
  isFlipped = false;
  turnText.textContent = "Puzzle: White to move — Deliver checkmate in 1 move with your Rook!";
  showMessage("Puzzle loaded! Move the White Rook to the top row.");
  renderBoard();
}

// Reset board to starting position
function resetBoard() {
  board = copyBoard(startPosition);
  selectedCell = null;
  isPuzzleMode = false;
  whiteTurn = true;
  turnText.textContent = "Status: White's turn — Click a piece to move.";
  renderBoard();
}

// Board control buttons
document.getElementById("puzzle-btn").addEventListener("click", loadPuzzle);

document.getElementById("flip-btn").addEventListener("click", function () {
  isFlipped = !isFlipped;
  renderBoard();
  showMessage("Board flipped!");
});

document.getElementById("reset-btn").addEventListener("click", function () {
  resetBoard();
  showMessage("Board reset to starting position.");
});

// Start with standard chess board on page load
resetBoard();