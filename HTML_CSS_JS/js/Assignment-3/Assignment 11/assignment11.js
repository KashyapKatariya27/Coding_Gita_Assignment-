const statusEl = document.getElementById("status")

function showKeys() {
    statusEl.textContent = JSON.stringify({
        dummyA: localStorage.getItem("dummyA"),
        dummyB: localStorage.getItem("dummyB"),
        dummyC: localStorage.getItem("dummyC"),
    }, null, 2)
}

document.getElementById("saveDummyBtn").addEventListener("click", () => {
    localStorage.setItem("dummyA", "1");
    localStorage.setItem("dummyB", "2");
    localStorage.setItem("dummyC", "3");
    showKeys();
});

document.getElementById("removeKeyBtn").addEventListener("click", () => {
    localStorage.removeItem("dummyB");
    showKeys();
});

showKeys();