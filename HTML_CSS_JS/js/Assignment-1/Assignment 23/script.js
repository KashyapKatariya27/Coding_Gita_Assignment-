let success = true;
document.getElementById("toggleBtn").addEventListener("click", function () {
  const message = document.getElementById("message");
  success = !success;
  message.innerHTML = success ? "Success: Everything is working!" : "Error: Something went wrong!";
  message.style.backgroundColor = success ? "lightgreen" : "lightcoral";
});
