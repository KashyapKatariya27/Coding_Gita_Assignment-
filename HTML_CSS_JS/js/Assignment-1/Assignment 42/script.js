let value = 0;
const number = document.getElementById("number");
function update() {
  number.innerHTML = value;
  number.style.color = value > 50 ? "green" : value < 0 ? "red" : "black";
}
document.getElementById("plus").addEventListener("click", function () { value += 10; update(); });
document.getElementById("minus").addEventListener("click", function () { value -= 10; update(); });
