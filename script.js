const productsData = [
  { id: 1, name: "T-shirt", price: 20, img: "https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcRCL8pOw9Ii2kWyd6ECSHHr9Fqyj6SxKpkHaR2TZHPseEGkASmjSgob4DTwj9zpyepH5NvD-HLyE4w8oXie2ORIEI7dr4uMdka50MF597ESUwJmf6jUReIrx-0&usqp=CAc" },
  { id: 2, name: "Jeans", price: 40, img: "https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcQv5ii9u22qY5qdV3PbB757IvCi7BICLvk2Fm8KwHuq1yUHJfmq5YzvdREB4wt8tTq-1F9wpsitlR3rxygsrE8Hchr5X6NIT7PesRS7tskMZ1RgmRjh1d_BTug&usqp=CAc" },
  { id: 3, name: "Sneakers", price: 60, img: "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcQjWyip23Ui6ZivYpF-VZTe-MPIq62HBUd0aHAWqloMQgKBxej_WSwke6l8-VbnKdgZvLjQhviEng-ugrWOBKsLx0oaM0vTzeFXajZYjqf6kLmFlQpsbB78" }
];

const productsContainer = document.getElementById("products");
const cartContainer = document.getElementById("cart");

let cart = {};

// Render products to the page
function renderProducts() {
  productsData.forEach(product => {
    const prodDiv = document.createElement("div");
    prodDiv.className = "product";
    prodDiv.innerHTML = `
      <img src="${product.img}" alt="${product.name}" />
      <h3>${product.name}</h3>
      <p>$${product.price.toFixed(2)}</p>
      <button data-id="${product.id}">Add to Cart</button>
    `;
    productsContainer.appendChild(prodDiv);
  });
}

// Update cart display
function renderCart() {
  cartContainer.innerHTML = "";

  const cartItems = Object.values(cart);
  if (cartItems.length === 0) {
    cartContainer.innerHTML = "<p>No items in cart.</p>";
    return;
  }

  let total = 0;
  cartItems.forEach(item => {
    const itemDiv = document.createElement("div");
    itemDiv.className = "cart-item";
    itemDiv.innerHTML = `
      <span>${item.name} x ${item.quantity}</span>
      <span>$${(item.price * item.quantity).toFixed(2)}</span>
    `;
    cartContainer.appendChild(itemDiv);
    total += item.price * item.quantity;
  });

  const totalDiv = document.createElement("div");
  totalDiv.style.fontWeight = "bold";
  totalDiv.style.marginTop = "10px";
  totalDiv.textContent = `Total: $${total.toFixed(2)}`;
  cartContainer.appendChild(totalDiv);
}

// Add item to cart
function addToCart(id) {
  const product = productsData.find(p => p.id === id);
  if (!product) return;

  if (cart[id]) {
    cart[id].quantity++;
  } else {
    cart[id] = { ...product, quantity: 1 };
  }
  renderCart();
}

// Event listener for Add to Cart buttons
productsContainer.addEventListener("click", event => {
  if (event.target.tagName === "BUTTON") {
    const id = parseInt(event.target.getAttribute("data-id"));
    addToCart(id);
  }
});

// Initialize
renderProducts();
renderCart();
