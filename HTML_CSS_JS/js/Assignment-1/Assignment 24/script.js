let online = true;
document.getElementById("toggleBtn").addEventListener("click", function () {
  const status = document.getElementById("status");
  online = !online;
  status.innerHTML = online ? "Online" : "Offline";
  status.style.backgroundColor = online ? "lightgreen" : "lightgray";
});
