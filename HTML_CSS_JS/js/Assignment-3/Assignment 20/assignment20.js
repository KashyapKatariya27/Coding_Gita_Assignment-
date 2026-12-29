const palette = { light: "#ffffff", dark: "#111827", blue: "#2563eb" };
const select = document.getElementById("themeSelect");

function apply(theme) {
  document.body.style.backgroundColor = palette[theme] || "#ffffff";
  document.body.style.color = theme === "light" ? "#111111" : "#ffffff";
  select.value = theme;
}

const saved = localStorage.getItem("theme_q19") || "light";
apply(saved);

select.addEventListener("change", () => {
  localStorage.setItem("theme_q19", select.value);
  apply(select.value);
});