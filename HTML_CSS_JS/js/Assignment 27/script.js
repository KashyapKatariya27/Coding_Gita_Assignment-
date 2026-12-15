const message = document.getElementById("message");
const remaining = document.getElementById("remaining");
message.addEventListener("input", function () {
  const left = 80 - message.value.length;
  remaining.innerHTML = "Characters remaining: " + left;
  remaining.style.color = left < 15 ? "red" : "black";
});
