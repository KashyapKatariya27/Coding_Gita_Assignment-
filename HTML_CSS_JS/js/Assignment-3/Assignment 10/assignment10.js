localStorage.setItem("rating", String(4.75));
const rating = parseFloat(localStorage.getItem("rating"));
document.getElementById("ratingOutput").textContent = `${rating} (${typeof rating})`;