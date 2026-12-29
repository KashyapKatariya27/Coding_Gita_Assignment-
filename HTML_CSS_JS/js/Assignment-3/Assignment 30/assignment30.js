const defaultQuotes = [
  { id: 1, text: "Simplicity is the soul of efficiency." },
  { id: 2, text: "First, solve the problem. Then, write the code." },
  { id: 3, text: "Consistency compounds over time." },
  { id: 4, text: "Measure twice, build once." },
  { id: 5, text: "Clarity beats cleverness." },
];

function getFavorites() {
  return JSON.parse(localStorage.getItem("favQuotes") || "[]");
}

function render() {
  const favIds = getFavorites();
  const quotesUl = document.getElementById("quotesList");
  const favUl = document.getElementById("favoritesList");

  quotesUl.innerHTML = "";
  favUl.innerHTML = "";

  defaultQuotes.forEach((q) => {
    const isFav = favIds.includes(q.id);
    const li = document.createElement("li");
    li.textContent = `"${q.text}" `;
    const btn = document.createElement("button");
    btn.textContent = isFav ? "Unfavorite" : "Favorite";
    btn.onclick = () => {
      const current = getFavorites();
      const next = isFav ? current.filter((id) => id !== q.id) : [...current, q.id];
      localStorage.setItem("favQuotes", JSON.stringify(next));
      render();
    };
    li.appendChild(btn);
    quotesUl.appendChild(li);

    if (isFav) {
      const favLi = document.createElement("li");
      favLi.textContent = `"${q.text}"`;
      favUl.appendChild(favLi);
    }
  });
}

render();