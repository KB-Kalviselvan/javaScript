'use strict';

// Elements Select pannuvom
const player0El = document.querySelector('.player--0');
const player1El = document.querySelector('.player--1');
const score0El = document.querySelector('#score--0');
const score1El = document.getElementById('score--1');
const current0El = document.getElementById('current--0');
const current1El = document.getElementById('current--1');

const diceEl = document.querySelector('.dice');
const btnNew = document.querySelector('.btn--new');
const btnRoll = document.querySelector('.btn--roll');
const btnHold = document.querySelector('.btn--hold');

let scores, currentScore, activePlayer, playing;

// Game Start/Reset Function
const init = function () {
  scores = [0, 0];
  currentScore = 0;
  activePlayer = 0; // Player 1 thaan eppovum start pannuvaar
  playing = true;

  score0El.textContent = 0;
  score1El.textContent = 0;
  current0El.textContent = 0;
  current1El.textContent = 0;

  diceEl.classList.add('hidden'); // Start-la dice theriyadhu
  player0El.classList.remove('player--winner');
  player1El.classList.remove('player--winner');
  player0El.classList.add('player--active');
  player1El.classList.remove('player--active');
};
init();

const switchPlayer = function () {
  document.getElementById(`current--${activePlayer}`).textContent = 0;
  currentScore = 0;
  activePlayer = activePlayer === 0 ? 1 : 0;
  player0El.classList.toggle('player--active');
  player1El.classList.toggle('player--active');
};

// Rolling dice functionality
btnRoll.addEventListener('click', function () {
  if (playing) {
    // 1. Random dice roll generate pannu
    const dice = Math.trunc(Math.random() * 6) + 1;

    // 2. Dice image-a display pannu
    diceEl.classList.remove('hidden');
    diceEl.src = `dice-${dice}.jpeg`;

    // 3. Roll panna number 1-nu check pannu
    if (dice !== 1) {
      // Current score-la add pannu
      currentScore += dice;
      document.getElementById(`current--${activePlayer}`).textContent = currentScore;
    } else {
      // 1 vandhuchu! So adutha player-ku switch pannu
      switchPlayer();
    }
  }
});

// Hold button functionality
btnHold.addEventListener('click', function () {
  if (playing) {
    // 1. Current score-a active player-oda total score-la add pannu
    scores[activePlayer] += currentScore;
    document.getElementById(`score--${activePlayer}`).textContent = scores[activePlayer];

    // 2. Score >= 100-nu check pannu
    if (scores[activePlayer] >= 100) {
      playing = false;
      document.querySelector(`.player--${activePlayer}`).classList.add('player--winner');
      document.querySelector(`.player--${activePlayer}`).classList.remove('player--active');
    } else {
      // Score 100 illana switch player
      switchPlayer();
    }
  }
});

// New Game button functionality
btnNew.addEventListener('click', init);