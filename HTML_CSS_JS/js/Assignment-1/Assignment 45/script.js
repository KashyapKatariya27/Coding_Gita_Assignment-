let time = 15;
document.getElementById("startBtn").addEventListener("click", function () {
  if (time > 0) time--;
  document.getElementById("timer").innerHTML = time;
  if (time === 0) {
    document.getElementById("message").innerHTML = "Finished!";
    document.getElementById("message").style.color = "red";
  }
});
