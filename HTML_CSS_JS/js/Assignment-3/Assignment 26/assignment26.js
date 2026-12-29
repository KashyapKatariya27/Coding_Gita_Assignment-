const input = document.getElementById("noteInput");
const list = document.getElementById("notesList");

function getNotes() {
  return JSON.parse(localStorage.getItem("notes_q26") || "[]");
}

function saveNotes(notes) {
  localStorage.setItem("notes_q26", JSON.stringify(notes));
}

function render() {
  const notes = getNotes();
  list.innerHTML = "";
  notes.forEach((note) => {
    const li = document.createElement("li");
    li.textContent = note.text + " ";
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      saveNotes(getNotes().filter((n) => n.id !== note.id));
      render();
    };
    li.appendChild(del);
    list.appendChild(li);
  });
}

document.getElementById("addNoteBtn").onclick = () => {
  const text = input.value.trim();
  if (!text) return;
  const notes = getNotes();
  notes.push({ id: Date.now(), text });
  saveNotes(notes);
  input.value = "";
  render();
};

render();