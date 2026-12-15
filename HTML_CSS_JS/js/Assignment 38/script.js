let position = 0;
document.addEventListener("keydown", function (event) {
  if (event.key === "ArrowRight") {
    position += 10;
    document.getElementById("box").style.marginLeft = position + "px";
  }
});
