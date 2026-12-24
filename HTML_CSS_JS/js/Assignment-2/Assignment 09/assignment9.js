const toggleBtn = document.getElementById("toggleTheme");

function applyTheme(theme) {
    document.body.classList.toggle("dark", theme === "dark");
}

const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

toggleBtn.addEventListener("click" ,() => {
    const next = localStorage.getItem("theme") === "dark" ? "light" : "dark";
    localStorage.setItem("theme", next);
    applyTheme(next);
})


