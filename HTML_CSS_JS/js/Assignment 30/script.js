const search = document.getElementById("search");
const count = document.getElementById("count");
search.addEventListener("input", function () {
  const length = search.value.length;
  count.innerHTML = length;
  count.style.fontWeight = length > 40 ? "bold" : "normal";
  count.style.color = length > 40 ? "red" : "black";
});
