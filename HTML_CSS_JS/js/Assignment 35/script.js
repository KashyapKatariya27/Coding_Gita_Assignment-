document.getElementById("commentForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const input = document.getElementById("comment");
  const item = document.createElement("li");
  item.textContent = input.value;
  document.getElementById("comments").appendChild(item);
  input.value = "";
});
