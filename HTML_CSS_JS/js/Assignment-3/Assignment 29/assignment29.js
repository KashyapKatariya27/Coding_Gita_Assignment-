const nameEl = document.getElementById("expName");
const amtEl = document.getElementById("expAmount");
const listEl = document.getElementById("expList");
const totalEl = document.getElementById("expTotal");

function getExpenses() {
  return JSON.parse(localStorage.getItem("expenses_q29") || "[]");
}

function saveExpenses(items) {
  localStorage.setItem("expenses_q29", JSON.stringify(items));
}

function render() {
  const items = getExpenses();
  listEl.innerHTML = "";
  let total = 0;

  items.forEach((item) => {
    total += item.amount;
    const li = document.createElement("li");
    li.textContent = `${item.name}: ₹${item.amount} `;
    const del = document.createElement("button");
    del.textContent = "Delete";
    del.onclick = () => {
      saveExpenses(getExpenses().filter((e) => e.id !== item.id));
      render();
    };
    li.appendChild(del);
    listEl.appendChild(li);
  });

  totalEl.textContent = total;
}

document.getElementById("addExpBtn").onclick = () => {
  const name = nameEl.value.trim();
  const amount = Number(amtEl.value);
  if (!name || Number.isNaN(amount) || amount <= 0) return;
  const items = getExpenses();
  items.push({ id: Date.now(), name, amount });
  saveExpenses(items);
  nameEl.value = "";
  amtEl.value = "";
  render();
};

render();