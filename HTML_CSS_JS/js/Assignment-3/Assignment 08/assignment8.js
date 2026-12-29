const enabled = localStorage.getItem("notificationsEnabled") === "true";
document.getElementById("notifStatus").textContent = enabled ? "Notifications On" : "Notifications Off";