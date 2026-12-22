function saveTodos(todosArray) {
    localStorage.setItem("todos", JSON.stringify(todosArray));
}

function getTodos() {
    const raw = localStorage.getItem("todos");
    return raw ? JSON.parse(raw) : [];
}

saveTodos([
    { id: 1, text: "Practice DOM", completed: false },
    { id: 2, text: "push to Github", completed: true},
]);

console.log("Todos:", getTodos());