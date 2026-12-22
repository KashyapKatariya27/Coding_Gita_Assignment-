document.getElementById("ageForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const age = Number(document.getElementById("age").value);
  document.getElementById("result").innerHTML = age >= 18 ? "Eligible" : "Not eligible";
});
