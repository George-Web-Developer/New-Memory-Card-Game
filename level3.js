const cards = document.querySelectorAll('.memory-card');

let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matchedCards = 0;

const infoBar = document.getElementById('infoBar');
let score = parseInt(localStorage.getItem('playerScore')) || 0;
let timeLeft = 60;

function updateInfo() {
  infoBar.textContent = `⏱️ Time: ${formatTime(timeLeft)} | 💯 Score: ${score}`;
}

function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = seconds % 60;
  return `${min}:${sec < 10 ? '0' : ''}${sec}`;
}

const timer = setInterval(() => {
  timeLeft--;
  updateInfo();

  if (timeLeft <= 0) {
    clearInterval(timer);
    alert("⏳ Time's up! Restarting the level...");
    location.reload();
  }
}, 1000);

updateInfo();

function flipCard() {
  if (lockBoard) return;
  if (this === firstCard) return;

  this.classList.add('flip');

  if (!hasFlippedCard) {
    hasFlippedCard = true;
    firstCard = this;
    return;
  }

  secondCard = this;
  checkForMatch();
}

function checkForMatch() {
  let isMatch = firstCard.dataset.framework === secondCard.dataset.framework;
  isMatch ? disableCards() : unflipCards();
}

function disableCards() {
  firstCard.removeEventListener('click', flipCard);
  secondCard.removeEventListener('click', flipCard);
  matchedCards += 2;

  if (matchedCards === cards.length) {
    clearInterval(timer);
    score += 100;
    localStorage.setItem('playerScore', score);
    updateInfo();
    setTimeout(() => {
      alert("🎉 Great job! You completed the level!");
      window.location.href = "level4.html";
    }, 300);
  }

  resetBoard();
}

function unflipCards() {
  lockBoard = true;
  setTimeout(() => {
    firstCard.classList.remove('flip');
    secondCard.classList.remove('flip');
    resetBoard();
  }, 1000);
}

function resetBoard() {
  [hasFlippedCard, lockBoard] = [false, false];
  [firstCard, secondCard] = [null, null];
}

(function shuffle() {
  cards.forEach(card => {
    let randomPos = Math.floor(Math.random() * 12);
    card.style.order = randomPos;
  });
})();

cards.forEach(card => card.addEventListener('click', flipCard));