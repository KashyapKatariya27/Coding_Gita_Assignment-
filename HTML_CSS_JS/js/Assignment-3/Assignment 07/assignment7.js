const btn = document.getElementById("toggleNotif");
const stateEl = document.getElementById("notifState");

function render(){
    const val = localStorage.getItem("notificationsEnabled") === "true";
    stateEl.textContent = "notificationsEnabled: " + val;
}

btn.addEventListener("click", () => {
    const current = localStorage.getItem("notificationsEnabled") === "true";
    localStorage.setItem("notificationsEnabled", String(!current));
    render();
});

render();

