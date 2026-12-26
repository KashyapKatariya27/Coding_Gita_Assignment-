const age = localStorage.getItem("userAge");
document.getElementById("ageHeading").textContent = age ? 'user Age: ${age}' : "No age saved"
