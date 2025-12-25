function loadCart() {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  let total = 0;
  const container = document.getElementById("cart");

  container.innerHTML = "";
  cart.forEach((item, index) => {
    total += item.price * item.qty;
    container.innerHTML += `
      <div class="card">
        <h3>${item.name}</h3>
        <p>₹${item.price} × ${item.qty}</p>
        <button onclick="removeItem(${index})">Remove</button>
      </div>
    `;
  });

  document.getElementById("total").innerText = total;
}

function removeItem(index) {
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}
