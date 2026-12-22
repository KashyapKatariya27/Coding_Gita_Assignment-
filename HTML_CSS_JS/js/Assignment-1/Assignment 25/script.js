let dark = false;
document.getElementById("toggleBtn").addEventListener("click", function () {
  const text = document.getElementById("text");
  dark = !dark;
  text.style.color = dark ? "white" : "black";
  text.style.backgroundColor = dark ? "black" : "white";
});
