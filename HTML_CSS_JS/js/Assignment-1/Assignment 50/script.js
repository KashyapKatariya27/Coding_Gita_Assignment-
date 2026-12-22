let warm = true;
document.getElementById("themeBtn").addEventListener("click", function () {
  warm = !warm;
  document.body.style.backgroundColor = warm ? "#ffe0b2" : "#dbeafe";
  document.body.style.color = warm ? "#7c2d12" : "#1e3a8a";
  this.innerHTML = warm ? "Switch to Cool Theme" : "Switch to Warm Theme";
});
