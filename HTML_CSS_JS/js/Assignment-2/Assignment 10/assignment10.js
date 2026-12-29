const form = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const rememberCheckbox = document.getElementById("remember");

const savedEmail = localStorage.getItem("rememberedEmail");
if (savedEmail) {
  emailInput.value = savedEmail;
  rememberCheckbox.checked = true;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (rememberCheckbox.checked) {
    localStorage.setItem("rememberedEmail", emailInput.value.trim());
  } else {
    localStorage.removeItem("rememberedEmail");
  }
  alert("Login submitted!");
});