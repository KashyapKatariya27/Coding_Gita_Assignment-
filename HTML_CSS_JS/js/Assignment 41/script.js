let value = 0;
const number = document.getElementById("number");
function updateCounter() {
  number.innerHTML = value;
  number.style.color = value > 0 ? "green" : value < 0 ? "red" : "black";
}
document.getElementById("increase").addEventListener("click", function () { value++; updateCounter(); });
document.getElementById("decrease").addEventListener("click", function () { value--; updateCounter(); });
document.getElementById("reset").addEventListener("click", function () { value = 0; updateCounter(); });
