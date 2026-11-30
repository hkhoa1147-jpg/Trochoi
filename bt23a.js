const board = document.getElementById("game-board");
const target = document.getElementById("target");
const scoreEl = document.getElementById("score");
const timeLeftEl = document.getElementById("time-left");
const timeSelect = document.getElementById("time-select");
const resultEl = document.getElementById("result");
const playerInfo = document.getElementById("player-info");

let score = 0;
let timeLeft = 30;
let isPlaying = false;
let countdownTimer = null;
let moveTimer = null;

function moveTarget() {
  if (!isPlaying) return;
  const maxX = board.clientWidth - target.offsetWidth;
  const maxY = board.clientHeight - target.offsetHeight;
  target.style.left = Math.floor(Math.random() * maxX) + "px";
  target.style.top = Math.floor(Math.random() * maxY) + "px";
}

function endGame() {
  isPlaying = false;
  clearInterval(countdownTimer);
  clearInterval(moveTimer);
  target.style.display = "none";
  target.style.pointerEvents = "none";
  resultEl.textContent = "Hết giờ! Tổng số điểm đạt được: " + score;
}

document.getElementById("btn-start").addEventListener("click", () => {
  clearInterval(countdownTimer);
  clearInterval(moveTimer);

  score = 0;
  timeLeft = parseInt(timeSelect.value);
  isPlaying = true;

  scoreEl.textContent = score;
  timeLeftEl.textContent = timeLeft;
  resultEl.textContent = "";
  target.style.display = "block";
  target.style.pointerEvents = "auto";

  moveTarget();
  moveTimer = setInterval(moveTarget, 1000);

  countdownTimer = setInterval(() => {
    timeLeft--;
    timeLeftEl.textContent = timeLeft;
    if (timeLeft <= 0) {
      endGame();
    }
  }, 1000);
});

target.addEventListener("click", () => {
  if (!isPlaying) return;
  score++;
  scoreEl.textContent = score;
  moveTarget();
});

document.getElementById("btn-bg").addEventListener("click", () => {
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
  board.style.backgroundColor = randomColor;
});

document.getElementById("btn-player").addEventListener("click", () => {
  playerInfo.textContent = "Mã sinh viên: 241A010627";
});
