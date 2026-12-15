document.getElementById("contactForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const email = document.getElementById("email").value;
  const message = document.getElementById("message").value;
  document.getElementById("result").innerHTML =
    "Email: " + email + "<br>Message: " + message;
});
