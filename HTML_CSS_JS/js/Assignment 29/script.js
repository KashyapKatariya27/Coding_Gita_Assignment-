const password = document.getElementById("password");
const count = document.getElementById("count");
password.addEventListener("input", function () {
  count.innerHTML = password.value.length;
  count.style.color = password.value.length >= 8 ? "green" : "black";
});
