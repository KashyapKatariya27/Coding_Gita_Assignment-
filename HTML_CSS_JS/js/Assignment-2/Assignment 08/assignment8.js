const todoInput = document.getElementById("todoInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");

function getTodos() {
  return JSON.parse(localStorage.getItem("todos_q8") || "[]");
}

function saveTodos(todos) {
  localStorage.setItem("todos_q8", JSON.stringify(todos));
}

function toggleTodo(id) {
  const updated = getTodos().map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  );
  saveTodos(updated);
  renderTodos();
}

function deleteTodo(id) {
  const updated = getTodos().filter((t) => t.id !== id);
  saveTodos(updated);
  renderTodos();
}

function renderTodos() {
  todoList.innerHTML = "";
  getTodos().forEach((todo) => {
    const li = document.createElement("li");
    const span = document.createElement("span");
    span.textContent = todo.text;
    if (todo.completed) span.classList.add("done");

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = todo.completed ? "Undo" : "Complete";
    toggleBtn.onclick = () => toggleTodo(todo.id);

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.onclick = () => deleteTodo(todo.id);

    li.append(span, toggleBtn, delBtn);
    todoList.appendChild(li);
  });
}

addBtn.addEventListener("click", () => {
  const text = todoInput.value.trim();
  if (!text) return;
  const todos = getTodos();
  todos.push({ id: Date.now(), text, completed: false });
  saveTodos(todos);
  todoInput.value = "";
  renderTodos();
});

renderTodos();