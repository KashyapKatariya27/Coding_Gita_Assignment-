const animals = ["Lion", "Elephant", "Tiger", "Dolphin", "Panda", "Giraffe"];
document.getElementById("animalBtn").addEventListener("click", function () {
  const animal = animals[Math.floor(Math.random() * animals.length)];
  document.getElementById("animal").innerHTML = animal;
});
