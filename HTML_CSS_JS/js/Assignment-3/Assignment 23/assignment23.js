const nameEl = document.getElementById("fbName");
const textEl = document.getElementById("fbText");

const draft = JSON.parse(localStorage.getItem("feedbackDraft") || "null");
if (draft) {
  nameEl.value = draft.name || "";
  textEl.value = draft.feedback || "";
}

function saveDraft() {
  localStorage.setItem("feedbackDraft", JSON.stringify({
    name: nameEl.value,
    feedback: textEl.value,
  }));
}

nameEl.addEventListener("input", saveDraft);
textEl.addEventListener("input", saveDraft);