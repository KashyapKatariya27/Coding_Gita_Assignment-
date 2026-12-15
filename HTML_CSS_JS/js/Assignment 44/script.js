let scoreA = 0, scoreB = 0;
const a = document.getElementById("scoreA"), b = document.getElementById("scoreB");
function update() {
  a.innerHTML = scoreA; b.innerHTML = scoreB;
  a.style.color = scoreA > scoreB ? "blue" : "black";
  b.style.color = scoreB > scoreA ? "blue" : "black";
}
document.getElementById("addA").addEventListener("click", function () { scoreA++; update(); });
document.getElementById("addB").addEventListener("click", function () { scoreB++; update(); });
