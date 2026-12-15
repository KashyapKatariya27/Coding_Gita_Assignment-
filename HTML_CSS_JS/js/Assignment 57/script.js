document.getElementById("addBtn").addEventListener("click", function () {
  const input = document.getElementById("itemInput");
  const value = input.value.trim();
  if (value === "") return;
  const item = document.createElement("li");
  const label = document.createElement("span");
  label.textContent = value;
  const remove = document.createElement("button");
  remove.textContent = "Remove";
  remove.addEventListener("click", function () { item.remove(); });
  item.append(label, " ", remove);
  document.getElementById("shoppingList").appendChild(item);
  input.value = "";
});
