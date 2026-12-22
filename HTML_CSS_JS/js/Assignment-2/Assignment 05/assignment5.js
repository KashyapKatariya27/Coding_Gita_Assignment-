localStorage.setItem("a", "1");
localStorage.setItem("b", "2");

document.getElementById("clearBtn").addEventListener("click", () => {
    localStorage.clear();
    console.log("Length after clear:", localStorage.length);
});