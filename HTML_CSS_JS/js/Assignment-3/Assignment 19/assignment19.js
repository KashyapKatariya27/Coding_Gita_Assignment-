const colors = { light: "#ffffff", dark: "#1e1e1e", blue: "#1d4ed8" };
const textColors = { light: "#111111", dark: "#f5f5f5", blue: "#ffffff" };

function setTheme(theme) {
  document.body.style.backgroundColor = colors[theme] || "#ffffff";
  document.body.style.color = textColors[theme] || "#111111";
  localStorage.setItem("theme_q19", theme);
}

document.querySelectorAll("button[data-theme]").forEach((btn) => {
  btn.addEventListener("click", () => setTheme(btn.dataset.theme));
});