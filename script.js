// ===================== GAME CONFIGURATION =====================
const CHOICE_KEYS = ["rock", "paper", "scissors"];

const CHOICES = {
  rock: {
    label: "Rock",
    svg: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M18 33V24C18 21.8 19.8 20 22 20H24C25.5 20 26.8 20.8 27.5 22C28.2 20.2 29.9 19 32 19H33C35 19 36.7 20.2 37.4 22C38.1 20.5 39.6 19.5 41.5 19.5H42.5C45 19.5 47 21.5 47 24V27.5C49.3 28 51 30 51 32.5V37C51 46.4 43.4 53 34 53H29C20.7 53 15 47.2 15 39V36C15 34.3 16.3 33 18 33Z" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M27.5 22V31M37.4 22V31M46.8 27.5V32" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M18 33H33C35.2 33 37 34.8 37 37C37 39.2 35.2 41 33 41H25" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
  },
  paper: {
    label: "Paper",
    svg: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M20 33V17C20 14.8 21.8 13 24 13C26.2 13 28 14.8 28 17V30" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M28 29V12C28 9.8 29.8 8 32 8C34.2 8 36 9.8 36 12V29" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M36 30V14C36 11.8 37.8 10 40 10C42.2 10 44 11.8 44 14V32" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M44 32V21C44 19 45.6 17.5 47.5 17.5C49.4 17.5 51 19 51 21V38C51 47.4 43.4 55 34 55H30C21.2 55 14 47.8 14 39V32C14 29.8 15.8 28 18 28C19.2 28 20 28.6 20 30" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `,
  },
  scissors: {
    label: "Scissors",
    svg: `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M24 34L17 14C16.2 11.9 17.4 9.6 19.5 8.9C21.6 8.2 23.9 9.3 24.6 11.4L31 30" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M33 30L39.4 11.4C40.1 9.3 42.4 8.2 44.5 8.9C46.6 9.6 47.8 11.9 47 14L40 34" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M40 34H46.5C49 34 51 36 51 38.5C51 47.6 43.6 55 34.5 55H29.5C20.4 55 13 47.6 13 38.5V36C13 33.8 14.8 32 17 32H24" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M22 39C26 37.5 31 38 35 41" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
      </svg>
    `,
  },
};

const BEATS = {
  rock: "scissors",
  paper: "rock",
  scissors: "paper",
};

const WIN_REASONS = {
  "rock-scissors": "Rock crushes Scissors",
  "paper-rock": "Paper covers Rock",
  "scissors-paper": "Scissors cuts Paper",
};

const KEYBOARD_SHORTCUTS = {
  r: "rock",
  p: "paper",
  s: "scissors",
};

// ===================== GAME STATE =====================
const state = {
  playerScore: 0,
  computerScore: 0,
  drawScore: 0,
  roundCount: 0,
  winStreak: 0,
};

// ===================== DOM REFERENCES =====================
const playerScoreEl = document.getElementById("playerScore");
const computerScoreEl = document.getElementById("computerScore");
const drawScoreEl = document.getElementById("drawScore");
const roundCountEl = document.getElementById("roundCount");
const streakCountEl = document.getElementById("streakCount");

const playerScoreCard = document.getElementById("playerScoreCard");
const computerScoreCard = document.getElementById("computerScoreCard");

const playerChoiceDisplay = document.getElementById("playerChoiceDisplay");
const computerChoiceDisplay = document.getElementById("computerChoiceDisplay");
const playerChoiceName = document.getElementById("playerChoiceName");
const computerChoiceName = document.getElementById("computerChoiceName");

const resultBanner = document.getElementById("resultBanner");
const resultTitle = document.getElementById("resultTitle");
const resultDetail = document.getElementById("resultDetail");

const choiceButtons = document.querySelectorAll(".choice-btn");
const resetBtn = document.getElementById("resetBtn");

// ===================== CORE GAME LOGIC =====================
function getComputerChoice() {
  const randomIndex = Math.floor(Math.random() * CHOICE_KEYS.length);
  return CHOICE_KEYS[randomIndex];
}

function determineOutcome(playerChoice, computerChoice) {
  if (playerChoice === computerChoice) {
    return "draw";
  }
  return BEATS[playerChoice] === computerChoice ? "win" : "lose";
}

function getRoundDescription(outcome, playerChoice, computerChoice) {
  if (outcome === "draw") {
    return `Both chose ${CHOICES[playerChoice].label}.`;
  }
  if (outcome === "win") {
    return `${WIN_REASONS[`${playerChoice}-${computerChoice}`]}.`;
  }
  return `${WIN_REASONS[`${computerChoice}-${playerChoice}`]}.`;
}

// ===================== UI UPDATES =====================
function triggerAnimation(element, className) {
  element.classList.remove(className);
  void element.offsetWidth; // Force reflow so repeated rounds replay the animation
  element.classList.add(className);
}

function renderChoiceCard(displayEl, nameEl, choice, highlightState) {
  if (!choice) {
    displayEl.className = "choice-display empty";
    displayEl.innerHTML = '<span class="placeholder-mark" aria-hidden="true">?</span>';
    nameEl.textContent = "Waiting";
    return;
  }

  displayEl.className = `choice-display ${choice}`;
  if (highlightState === "winner") {
    displayEl.classList.add("winner-glow");
  } else if (highlightState === "loser") {
    displayEl.classList.add("loser-dim");
  }

  displayEl.innerHTML = CHOICES[choice].svg;
  nameEl.textContent = CHOICES[choice].label;
  triggerAnimation(displayEl, "pop-in");
}

function updateScoreboard(outcome) {
  playerScoreEl.textContent = state.playerScore;
  computerScoreEl.textContent = state.computerScore;
  drawScoreEl.textContent = state.drawScore;
  roundCountEl.textContent = state.roundCount;
  streakCountEl.textContent = state.winStreak;

  if (outcome === "win") {
    triggerAnimation(playerScoreEl, "bump");
  } else if (outcome === "lose") {
    triggerAnimation(computerScoreEl, "bump");
  }

  playerScoreCard.classList.toggle("leading", state.playerScore > state.computerScore);
  computerScoreCard.classList.toggle("leading", state.computerScore > state.playerScore);
}

function updateResultBanner(outcome, playerChoice, computerChoice) {
  const titles = {
    win: "You Win!",
    lose: "You Lose!",
    draw: "It's a Draw!",
  };

  resultBanner.className = `result-banner ${outcome}`;
  resultTitle.textContent = titles[outcome];
  resultDetail.textContent = getRoundDescription(outcome, playerChoice, computerChoice);
  triggerAnimation(resultBanner, "flash");
}

function highlightSelectedButton(playerChoice) {
  choiceButtons.forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.choice === playerChoice);
  });
}

// ===================== ROUND & RESET HANDLERS =====================
function playRound(playerChoice) {
  if (!CHOICES[playerChoice]) return;

  const computerChoice = getComputerChoice();
  const outcome = determineOutcome(playerChoice, computerChoice);

  state.roundCount += 1;
  if (outcome === "win") {
    state.playerScore += 1;
    state.winStreak += 1;
  } else if (outcome === "lose") {
    state.computerScore += 1;
    state.winStreak = 0;
  } else {
    state.drawScore += 1;
  }

  const playerHighlight = outcome === "win" ? "winner" : outcome === "lose" ? "loser" : null;
  const computerHighlight = outcome === "lose" ? "winner" : outcome === "win" ? "loser" : null;

  highlightSelectedButton(playerChoice);
  renderChoiceCard(playerChoiceDisplay, playerChoiceName, playerChoice, playerHighlight);
  renderChoiceCard(computerChoiceDisplay, computerChoiceName, computerChoice, computerHighlight);
  updateScoreboard(outcome);
  updateResultBanner(outcome, playerChoice, computerChoice);
}

function resetGame() {
  state.playerScore = 0;
  state.computerScore = 0;
  state.drawScore = 0;
  state.roundCount = 0;
  state.winStreak = 0;

  highlightSelectedButton(null);
  renderChoiceCard(playerChoiceDisplay, playerChoiceName, null, null);
  renderChoiceCard(computerChoiceDisplay, computerChoiceName, null, null);
  updateScoreboard(null);

  resultBanner.className = "result-banner neutral";
  resultTitle.textContent = "Choose Your Weapon";
  resultDetail.textContent = "Select Rock, Paper, or Scissors below to begin.";
}

// ===================== EVENT LISTENERS =====================
choiceButtons.forEach((button) => {
  button.addEventListener("click", () => {
    playRound(button.dataset.choice);
  });
});

resetBtn.addEventListener("click", resetGame);

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.metaKey || event.altKey) return;
  const tag = event.target?.tagName;
  if (tag === "INPUT" || tag === "TEXTAREA") return;

  const choice = KEYBOARD_SHORTCUTS[event.key.toLowerCase()];
  if (choice) {
    playRound(choice);
  }
});
