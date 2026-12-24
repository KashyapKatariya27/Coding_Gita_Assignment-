const btn = document.getElementById("showColorBtn");
const output = document.getElementById("colorOutput");

btn.addEventListener("click", () => {
    localStorage.setItem("favcolor", "emerald");
    output.textContent = "Favorite color :" + localStorage.getItem("favcolor");
});