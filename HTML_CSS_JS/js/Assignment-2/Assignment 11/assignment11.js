const cartList = document.getElementById("cartList");
const totalEl = document.getElementById("total");

function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
}

function addItem(product) {
  const cart = getCart();
  const existing = cart.find((i) => i.id === product.id);
  if (existing) {
    existing.quantity += product.quantity;
  } else {
    cart.push({ ...product });
  }
  saveCart(cart);
  renderCart();
}

function changeQty(id, delta) {
  let cart = getCart();
  const item = cart.find((i) => i.id === id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) {
    cart = cart.filter((i) => i.id !== id);
  }
  saveCart(cart);
  renderCart();
}

function removeItem(id) {
  const cart = getCart().filter((i) => i.id !== id);
  saveCart(cart);
  renderCart();
}

function renderCart() {
  const cart = getCart();
  cartList.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price * item.quantity;
    const li = document.createElement("li");
    li.textContent = `${item.name} - ₹${item.price} x ${item.quantity} `;

    const inc = document.createElement("button");
    inc.textContent = "+";
    inc.onclick = () => changeQty(item.id, 1);

    const dec = document.createElement("button");
    dec.textContent = "-";
    dec.onclick = () => changeQty(item.id, -1);

    const rem = document.createElement("button");
    rem.textContent = "Remove";
    rem.onclick = () => removeItem(item.id);

    li.append(inc, dec, rem);
    cartList.appendChild(li);
  });

  totalEl.textContent = total;
}

document.getElementById("addPhone").onclick = () =>
  addItem({ id: 1, name: "Phone", price: 15000, quantity: 1 });
document.getElementById("addCase").onclick = () =>
  addItem({ id: 2, name: "Case", price: 500, quantity: 1 });

renderCart();