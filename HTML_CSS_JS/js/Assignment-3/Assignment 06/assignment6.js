localStorage.setItem("siblings",String(2));
const siblings = Number(localStorage.getItem("siblings"));
document.getElementById("siblingsInfo").textContent = `Value: ${siblings}, Type: ${typeof siblings}`;
