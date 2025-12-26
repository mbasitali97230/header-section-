// HAMBURGER
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// CART LOGIC
document.addEventListener("DOMContentLoaded", updateCartCount);

function addToCart() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  cart.push({ id: Date.now(), qty: 1 });
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  document.querySelector(".cart-count").innerText = cart.length;
}
