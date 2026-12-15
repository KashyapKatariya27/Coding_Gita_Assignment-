const quotes = [
  "Believe in yourself.",
  "Small steps lead to big results.",
  "Never stop learning.",
  "Every day is a new chance.",
  "Dream big and work hard.",
  "Success starts with action."
];
document.getElementById("quoteBtn").addEventListener("click", function () {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  document.getElementById("quote").innerHTML = quotes[randomIndex];
});
