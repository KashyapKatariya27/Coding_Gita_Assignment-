const quotes = [
  { quote: "Believe you can and you're halfway there.", author: "Theodore Roosevelt" },
  { quote: "Well done is better than well said.", author: "Benjamin Franklin" },
  { quote: "It always seems impossible until it's done.", author: "Nelson Mandela" }
];
document.getElementById("quoteBtn").addEventListener("click", function () {
  const item = quotes[Math.floor(Math.random() * quotes.length)];
  document.getElementById("quote").innerHTML = item.quote;
  document.getElementById("author").innerHTML = "— " + item.author;
});
