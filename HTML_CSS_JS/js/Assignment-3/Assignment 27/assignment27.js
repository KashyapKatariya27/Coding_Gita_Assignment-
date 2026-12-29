const recentList = document.getElementById("recentList");

function getRecent() {
  return JSON.parse(localStorage.getItem("recentlyViewed") || "[]");
}

function render() {
  recentList.innerHTML = getRecent().map((p) => `<li>${p}</li>`).join("");
}

document.querySelectorAll(".card").forEach((card) => {
  card.addEventListener("click", () => {
    const name = card.dataset.product;
    const updated = [name, ...getRecent().filter((item) => item !== name)].slice(0, 3);
    localStorage.setItem("recentlyViewed", JSON.stringify(updated));
    render();
  });
});

render();