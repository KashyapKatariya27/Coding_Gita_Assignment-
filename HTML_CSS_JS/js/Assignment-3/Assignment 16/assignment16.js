const input = document.getElementById("movieInput");
const list = document.getElementById("movieList");

function getMovies() {
  return JSON.parse(localStorage.getItem("movies_q16") || '["Matrix","Heat","Arrival"]');
}

function saveMovies(movies) {
  localStorage.setItem("movies_q16", JSON.stringify(movies));
}

function render() {
  const movies = getMovies();
  list.innerHTML = "";
  movies.forEach((movie, idx) => {
    const li = document.createElement("li");
    li.textContent = movie + " ";
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      const next = getMovies().filter((_, i) => i !== idx);
      saveMovies(next);
      render();
    };
    li.appendChild(del);
    list.appendChild(li);
  });
}

document.getElementById("addBtn").onclick = () => {
  const val = input.value.trim();
  if (!val) return;
  const next = [...getMovies(), val];
  saveMovies(next);
  input.value = "";
  render();
};

render();