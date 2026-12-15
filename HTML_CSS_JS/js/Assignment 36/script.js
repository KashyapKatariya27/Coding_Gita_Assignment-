document.addEventListener("keydown", function (event) {
  if (event.code === "Space") {
    event.preventDefault();
    document.getElementById("box").style.backgroundColor =
      "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
  }
});
