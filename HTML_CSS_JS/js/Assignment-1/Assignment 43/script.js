let score = 0;
const display = document.getElementById("score");
document.getElementById("addBtn").addEventListener("click", function () {
  score++;
  display.innerHTML = score;
  display.style.color = score >= 20 ? "goldenrod" : "black";
});
