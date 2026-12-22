const colors = ["tomato", "skyblue", "lightgreen", "gold", "plum", "orange"];
document.getElementById("colorBtn").addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * colors.length);
  document.getElementById("box").style.backgroundColor = colors[randomIndex];
});
