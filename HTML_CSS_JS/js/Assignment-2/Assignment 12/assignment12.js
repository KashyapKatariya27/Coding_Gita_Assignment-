const form = document.getElementById("draftForm");
const nameEl = document.getElementById("name");
const emailEl = document.getElementById("email");
const messageEl = document.getElementById("message");

function saveDraft() {
  localStorage.setItem(
    "formDraft",
    JSON.stringify({
      name: nameEl.value,
      email: emailEl.value,
      message: messageEl.value,
    })
  );
}

const savedDraft = JSON.parse(localStorage.getItem("formDraft") || "null");
if (savedDraft) {
  nameEl.value = savedDraft.name || "";
  emailEl.value = savedDraft.email || "";
  messageEl.value = savedDraft.message || "";
}

[nameEl, emailEl, messageEl].forEach((el) =>
  el.addEventListener("input", saveDraft)
);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  localStorage.removeItem("formDraft");
  form.reset();
  alert("Submitted and draft cleared!");
});