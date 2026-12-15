document.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    const box = document.getElementById("box");
    box.innerHTML = "Enter key detected";
    box.style.backgroundColor = "teal";
  }
});
