const form = document.getElementById("newsForm");
const emailEl = document.getElementById("newsEmail");
const checkEl = document.getElementById("saveEmail");

const savedEmail = localStorage.getItem("newsletterEmail");
if (savedEmail) {
  emailEl.value = savedEmail;
  checkEl.checked = true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (checkEl.checked) {
    localStorage.setItem("newsletterEmail", emailEl.value.trim());
  } else {
    localStorage.removeItem("newsletterEmail");
  }
  alert("Subscribed!");
});