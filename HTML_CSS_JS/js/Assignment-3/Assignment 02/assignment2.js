const ageInput = document.getElementById("ageInput");
const saveAgeBtn = document.getElementById("saveAgeBtn");

saveAgeBtn.addEventListener("click", () => {
    localStorage.setItem("userAge", ageInput.value);
}); 