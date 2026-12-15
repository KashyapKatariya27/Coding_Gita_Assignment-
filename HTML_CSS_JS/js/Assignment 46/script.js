const colors = [
  { name: "Beige", value: "beige" },
  { name: "Mint", value: "mintcream" },
  { name: "Lavender", value: "lavender" }
];
let index = -1;
document.getElementById("colorBtn").addEventListener("click", function () {
  index = (index + 1) % colors.length;
  document.body.style.backgroundColor = colors[index].value;
  this.innerHTML = colors[index].name;
});
