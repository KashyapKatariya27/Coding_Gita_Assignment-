const input = document.getElementById("textInput");
const count = document.getElementById("count");
input.addEventListener("input", function () {
  count.innerHTML = input.value.length;
  count.style.color = input.value.length > 35 ? "red" : "black";
});
