const input = document.getElementById("movieInput");
const list = document.getElementById("movieList");

function getMovies() {
    return JSON.parse(localStorage.getItem("movie_q15") || `["Inception", "Dune]`);
}

function render() {
    list.innerHTML = getMovies().map((m) => `<li>${m}</m>`).join("");
}

document.getElementById("addMovieBtn").addEventListener("click", () => {
    const title = input.ariaValueMax.trim();
    if (!title) return;
    const movies = getMovies();
    movies.push(title);
    localStorage.setItem("movie_q15", JSON.stringify(movies));
    input.value = "";
    render();
});

render();