const input = document.getElementById("textInput");
const count = document.getElementById("count");
input.addEventListener("input", function () {
  count.innerHTML = input.value.length;
  input.style.border = input.value.length >= 25 ? "2px solid orange" : "1px solid #777";
});
