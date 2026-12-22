let highContrast = false;
document.getElementById("toggleBtn").addEventListener("click", function () {
  highContrast = !highContrast;
  document.body.style.backgroundColor = highContrast ? "black" : "white";
  document.body.style.color = highContrast ? "yellow" : "black";
  this.innerHTML = highContrast ? "Normal View" : "High Contrast View";
});
