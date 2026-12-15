let shown = false;
document.getElementById("toggleBtn").addEventListener("click", function () {
  shown = !shown;
  this.innerHTML = shown ? "Hide" : "Show";
  this.style.backgroundColor = shown ? "orange" : "lightblue";
});
