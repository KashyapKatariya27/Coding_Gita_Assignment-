const scoreEl = document.getElementById("scoreValue");
const btn = document.getElementById("addScoreBtn");

let score = Number(localStorage.getItem("gameScore") || 0);
scoreEl.textContent = score;

btn.addEventListener("click", () => {
  score += 10;
  localStorage.setItem("gameScore", String(score));
  scoreEl.textContent = score;
});
