// ===== Shared (develop): product list and cart =====
const products = [
  { id: 1, name: "Misty Pine Forest", price: 32, category: "nature", img: "https://picsum.photos/seed/fw-forest/500/625" },
  { id: 2, name: "Night Over the City", price: 38, category: "city", img: "https://picsum.photos/seed/fw-city/500/625" },
  { id: 3, name: "Desert Lines", price: 29, category: "abstract", img: "https://picsum.photos/seed/fw-desert/500/625" },
  { id: 4, name: "Quiet Lake Morning", price: 34, category: "nature", img: "https://picsum.photos/seed/fw-lake/500/625" },
];

let cart = [];

// ===== Header (Member 1) =====
// TODO: show the number of items in the cart on the Cart button
// TODO: filter products when typing in the search box

// ===== Products (Member 2) =====
// TODO: show a card for each product in #productGrid
// TODO: "Add to cart" adds the product to `cart`


// ===== Cart (Member 3) =====

const cartDrawer = document.getElementById("cartDrawer");
const cartOverlay = document.getElementById("cartOverlay");
const closeCartBtn = document.getElementById("closeCart");
const cartItems = document.getElementById("cartItems");
const cartSubtotal = document.getElementById("cartSubtotal");
const checkoutBtn = document.getElementById("checkoutBtn");

// Open cart drawer
function openCart() {
    cartDrawer.classList.add("active");
    cartOverlay.classList.add("active");
    renderCart();
}

// Close cart drawer
function closeCartDrawer() {
    cartDrawer.classList.remove("active");
    cartOverlay.classList.remove("active");
}

closeCartBtn.addEventListener("click", closeCartDrawer);
cartOverlay.addEventListener("click", closeCartDrawer);

// Display cart products
function renderCart() {

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML =
            '<p class="empty-cart">Your cart is empty!</p>';

        cartSubtotal.textContent = "0.00";
        return;
    }

    let subtotal = 0;

    cart.forEach(item => {

        subtotal += item.price * item.quantity;

        const div = document.createElement("div");
        div.className = "cart-item";

        div.innerHTML = `
            <h3>${item.name}</h3>
            <p>$${item.price} × ${item.quantity}</p>

            <div class="quantity-controls">
                <button onclick="changeQuantity(${item.id}, -1)">−</button>

                <span>${item.quantity}</span>

                <button onclick="changeQuantity(${item.id}, 1)">+</button>
            </div>
        `;

        cartItems.appendChild(div);
    });

    cartSubtotal.textContent = subtotal.toFixed(2);
}

// Increase / decrease quantity
function changeQuantity(id, change) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += change;

    if (item.quantity <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    renderCart();
}

// Checkout button
checkoutBtn.addEventListener("click", () => {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    alert("Thank you for shopping with Framewell!");

    cart = [];

    renderCart();
    closeCartDrawer();
});

