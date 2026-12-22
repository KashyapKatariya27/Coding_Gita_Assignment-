document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    document.body.style.backgroundColor = "black";
    document.getElementById("message").innerHTML = "Exit mode";
    document.getElementById("message").style.color = "white";
  }
});
