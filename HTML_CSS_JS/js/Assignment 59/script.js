document.getElementById("addBtn").addEventListener("click", function () {
  const input = document.getElementById("noteInput");
  const note = input.value.trim();
  if (note === "") return;
  const card = document.createElement("div");
  card.className = "box";
  const text = document.createElement("p");
  text.textContent = note;
  const button = document.createElement("button");
  button.textContent = "Delete";
  button.addEventListener("click", function () { card.remove(); });
  card.append(text, button);
  document.getElementById("notes").appendChild(card);
  input.value = "";
});
