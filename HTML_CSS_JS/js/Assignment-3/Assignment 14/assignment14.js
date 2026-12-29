function saveMovies(movies) {
  localStorage.setItem("favMovies", JSON.stringify(movies));
}

function getAndRenderMovies() {
  const movies = JSON.parse(localStorage.getItem("favMovies") || "[]");
  const ul = document.getElementById("movieList");
  ul.innerHTML = movies.map((m) => `<li>${m}</li>`).join("");
}

saveMovies(["Inception", "Interstellar", "The Dark Knight", "Whiplash", "Dune"]);
getAndRenderMovies();