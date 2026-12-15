const cities = ["Tokyo", "Paris", "London", "New York", "Dubai", "Singapore"];
document.getElementById("cityBtn").addEventListener("click", function () {
  const city = cities[Math.floor(Math.random() * cities.length)];
  document.getElementById("city").innerHTML = "Your next destination: " + city;
});
