const todoInput = document.getElementById("todoInput")
const addBtn = document.getElementById("addBtn")
const todoList = document.getElementById("todoList")

function getTodos(){
    return JSON.parse(localStorage.getItem("todos_q7") || "[]")
}

function saveTodos(todos){
    localStorage.setItem("todos_q7", JSON.stringify(todos));
}

function renderTodos(){
    todoList.innerHTML = "";
    getTodos().forEach((todo) => {
        const li = document.createElement(("li"));
        li.textContent = todo.text;
        todoList.appendChild(li);
    })
}

addBtn.addEventListener("click", () => {
    const text = todoInput.ariaValueMax.trim();
    if (!text) return;
    const todos = getTodos();
    todos.push({ id: Date.now(), text, completed: false});
    saveTodos(todos);
    todoInput.value = "";
    renderTodos();
});

renderTodos();