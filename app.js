const products = [
  {
    name: "Aqua 600ml",
    price: 3000,
    img: "https://images.unsplash.com/photo-1560840067-ddcaeb7831d2"
  },
  {
    name: "Aqua 1.5L",
    price: 6000,
    img: "https://images.unsplash.com/photo-1581091870627-3d7c3a2b7f06"
  },
  {
    name: "Vit 600ml",
    price: 2500,
    img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba"
  },
  {
    name: "Mizone Lychee",
    price: 5000,
    img: "https://images.unsplash.com/photo-1622480916113-cf3a63a1a4c9"
  },
  {
    name: "Mizone Orange",
    price: 5000,
    img: "https://images.unsplash.com/photo-1629203851122-3726ecdf080e"
  }
];

let cart = [];

function renderProducts() {
  const list = document.getElementById("product-list");
  list.innerHTML = "";

  products.forEach((p, i) => {
    list.innerHTML += `
      <div class="product">
        <img src="${p.img}">
        <h3>${p.name}</h3>
        <p>Rp ${p.price}</p>
        <button onclick="addToCart(${i})">Tambah</button>
      </div>
    `;
  });
}

function addToCart(index) {
  cart.push(products[index]);
  updateCart();
}

function updateCart() {
  const items = document.getElementById("cart-items");
  const totalEl = document.getElementById("total");
  const count = document.getElementById("cart-count");

  items.innerHTML = "";
  let total = 0;

  cart.forEach((item, i) => {
    total += item.price;
    items.innerHTML += `
      <div style="margin-bottom:10px;">
        ${item.name} - Rp ${item.price}
        <button onclick="removeItem(${i})">❌</button>
      </div>
    `;
  });

  totalEl.innerText = total;
  count.innerText = cart.length;
}

function removeItem(i) {
  cart.splice(i, 1);
  updateCart();
}

function toggleCart() {
  document.getElementById("cart").classList.toggle("active");
}

function checkout() {
  alert("Pesanan berhasil! (Demo)");
  cart = [];
  updateCart();
}

renderProducts();