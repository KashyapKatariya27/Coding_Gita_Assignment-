document.getElementById("addBtn").addEventListener("click", function () {
  const input = document.getElementById("taskInput");
  const task = input.value.trim();
  if (task === "") return;
  const item = document.createElement("li");
  const label = document.createElement("span");
  label.textContent = task;
  const button = document.createElement("button");
  button.textContent = "Complete";
  button.addEventListener("click", function () {
    label.style.textDecoration = "line-through";
    label.style.color = "gray";
    button.disabled = true;
  });
  item.append(label, " ", button);
  document.getElementById("taskList").appendChild(item);
  input.value = "";
});
