document.getElementById("resetBtn").addEventListener("click", () => {
    localStorage.clear();
    document.getElementById("confirMsg").textContent = "All localstorage setting have been cleared";
});