document.getElementById("feedbackForm").addEventListener("submit", function (event) {
  event.preventDefault();
  document.getElementById("feedbackForm").innerHTML = "<h2>Feedback received</h2>";
});
