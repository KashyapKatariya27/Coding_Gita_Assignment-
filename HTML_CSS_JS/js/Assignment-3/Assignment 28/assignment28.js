const output = document.getElementById("lastMood");

function renderMood() {
  const saved = JSON.parse(localStorage.getItem("dailyMood") || "null");
  output.textContent = saved ? `Last mood: ${saved.mood} (${saved.date})` : "No mood recorded yet";
}

document.querySelectorAll("button[data-mood]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const entry = {
      mood: btn.dataset.mood,
      date: new Date().toISOString().slice(0, 10),
    };
    localStorage.setItem("dailyMood", JSON.stringify(entry));
    renderMood();
  });
});

renderMood();