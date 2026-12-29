const nameEl = document.getElementById("fbName");
const textEl = document.getElementById("fbText");

const saved = JSON.parse(localStorage.getItem("feedbackDraft") || "null");
if (saved) {
  nameEl.value = saved.name || "";
  textEl.value = saved.feedback || "";
}

function saveDraft() {
  localStorage.setItem("feedbackDraft", JSON.stringify({
    name: nameEl.value,
    feedback: textEl.value,
  }));
}

nameEl.addEventListener("input", saveDraft);
textEl.addEventListener("input", saveDraft);

document.getElementById("discardBtn").addEventListener("click", () => {
  localStorage.removeItem("feedbackDraft");
  nameEl.value = "";
  textEl.value = "";
});