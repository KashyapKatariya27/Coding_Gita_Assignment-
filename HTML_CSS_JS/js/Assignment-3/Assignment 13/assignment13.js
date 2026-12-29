const keys = ["k1", "k2", "k3", "k4"];
keys.forEach((k, i) => {
    if (localStorage.getItem(k) === null) localStorage.setItem(k, `value-${i + 1}`);
});

const buttonsDiv = document.getElementById("keyButtons");
const dumpEl = document.getElementById("keyDump");

function render() {
    buttonsDiv.innerHTML ="";
    const current = {};
    keys.forEach((k) => {
        current[k] = localStorage.getItem(k);
        const btn = document.createElement("button");
        btn.textContent = `Delete ${k}`;
        btn.onclick = () => {
            localStorage.removeItem(k);
            render();
        };
        buttonsDiv.appendChild(btn);
    });
    dumpEl.textContent = JSON.stringify(current, null, 2);
}

render();