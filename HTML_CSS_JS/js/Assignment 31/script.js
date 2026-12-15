document.getElementById("nameForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const input = document.getElementById("name");
  document.getElementById("result").innerHTML = "Thank you, " + input.value + "!";
  input.value = "";
});
