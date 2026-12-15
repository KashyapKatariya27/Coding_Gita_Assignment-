let focused = false;
document.getElementById("focusBtn").addEventListener("click", function () {
  focused = !focused;
  document.body.style.backgroundColor = focused ? "#eeeeee" : "white";
  document.getElementById("mainHeading").style.fontSize = focused ? "48px" : "32px";
  this.innerHTML = focused ? "Remove Focus" : "Focus Mode";
});
