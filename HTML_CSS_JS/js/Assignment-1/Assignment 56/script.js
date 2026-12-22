document.getElementById("addBtn").addEventListener("click", function () {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (task === "") return;
  const item = document.createElement("li");
  const text = document.createElement("span");
  text.textContent = task;
  const button = document.createElement("button");
  button.textContent = "Delete";
  button.addEventListener("click", function () { item.remove(); });
  item.append(text, " ", button);
  document.getElementById("taskList").appendChild(item);
  input.value = "";
});
