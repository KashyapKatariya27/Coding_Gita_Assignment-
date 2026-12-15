let unlocked = false;
document.getElementById("toggleBtn").addEventListener("click", function () {
  const box = document.getElementById("box");
  unlocked = !unlocked;
  box.innerHTML = unlocked ? "Unlocked" : "Locked";
  box.style.backgroundColor = unlocked ? "lightgreen" : "lightcoral";
});
