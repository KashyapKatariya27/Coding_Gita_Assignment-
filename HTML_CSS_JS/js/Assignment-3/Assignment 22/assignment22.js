const nameEl = document.getElementById("fbName");
const textEl = document.getElementById("fbText");

function saveDraft() {
  localStorage.setItem("feedbackDraft", JSON.stringify({
    name: nameEl.value,
    feedback: textEl.value,
  }));
}

nameEl.addEventListener("input", saveDraft);
textEl.addEventListener("input", saveDraft);