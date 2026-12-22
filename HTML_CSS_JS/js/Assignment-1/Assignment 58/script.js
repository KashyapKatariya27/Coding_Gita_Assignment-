document.getElementById("addBtn").addEventListener("click", function () {
  const input = document.getElementById("goalInput");
  const goal = input.value.trim();
  if (goal === "") return;
  const item = document.createElement("li");
  const label = document.createElement("span");
  label.textContent = goal;
  const button = document.createElement("button");
  button.textContent = "Delete";
  button.addEventListener("click", function () { item.remove(); });
  item.append(label, " ", button);
  document.getElementById("goalList").appendChild(item);
  input.value = "";
});
