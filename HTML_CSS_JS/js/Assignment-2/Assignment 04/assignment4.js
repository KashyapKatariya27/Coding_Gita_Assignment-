localStorage.setItem("theme", "dark");
localStorage.setItem("temp", "keep-me");

document.getElementById("removeBtn").addEventListener("click", () => {
    localStorage.removeItem(theme);
    console.log("theme:", localStorage.getItem("theme"));
    console.log("temp:", localStorage.getItem("temp"));
});