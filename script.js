const gameBoard = document.getElementById("gameBoard");
const restartBtn = document.getElementById("restart");

const symbols = ["🍎", "🍌", "🍇", "🍒", "🍉", "🥝", "🍍", "🍑"];
let cards = [];
let flippedCards = [];
let lockBoard = false;

/* Initialize Game */
function initGame() {
  gameBoard.innerHTML = "";
  flippedCards = [];
  lockBoard = false;

  cards = [...symbols, ...symbols];
  shuffle(cards);

  cards.forEach(symbol => {
    const card = createCard(symbol);
    gameBoard.appendChild(card);
  });
}

/* Create Card */
function createCard(symbol) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <div class="card-face front">${symbol}</div>
    <div class="card-face back">?</div>
  `;

  card.dataset.symbol = symbol;
  card.addEventListener("click", flipCard);

  return card;
}

/* Shuffle Cards */
function shuffle(array) {
  for (let i = array.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

/* Flip Card */
function flipCard() {
  if (lockBoard || this.classList.contains("flip")) return;

  this.classList.add("flip");
  flippedCards.push(this);

  if (flippedCards.length === 2) {
    checkMatch();
  }
}

/* Check Match */
function checkMatch() {
  const [card1, card2] = flippedCards;
  const isMatch = card1.dataset.symbol === card2.dataset.symbol;

  isMatch ? disableCards(card1, card2) : unflipCards(card1, card2);
}

/* Match Found */
function disableCards(card1, card2) {
  card1.classList.add("matched");
  card2.classList.add("matched");
  flippedCards = [];
}

/* Not a Match */
function unflipCards(card1, card2) {
  lockBoard = true;

  setTimeout(() => {
    card1.classList.remove("flip");
    card2.classList.remove("flip");
    flippedCards = [];
    lockBoard = false;
  }, 800);
}

/* Restart */
restartBtn.addEventListener("click", initGame);

/* Start Game */
initGame();
