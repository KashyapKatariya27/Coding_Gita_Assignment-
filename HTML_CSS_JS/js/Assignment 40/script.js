document.addEventListener("keydown", function (event) {
  if (/^[0-9]$/.test(event.key)) {
    document.getElementById("square").style.backgroundColor =
      "#" + Math.floor(Math.random() * 16777215).toString(16).padStart(6, "0");
  }
});
