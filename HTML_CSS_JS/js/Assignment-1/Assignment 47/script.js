let reading = false;
document.getElementById("toggleBtn").addEventListener("click", function () {
  reading = !reading;
  document.body.style.backgroundColor = reading ? "cornsilk" : "white";
  document.body.style.fontSize = reading ? "22px" : "16px";
  this.innerHTML = reading ? "Exit Reading Mode" : "Enter Reading Mode";
});
