
// Get cart data from LocalStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Save cart data
function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

// Update cart count
function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    if (cartCount) {
        const totalItems = cart.reduce((sum, item) => {
            return sum + item.quantity;
        }, 0);

        cartCount.textContent = totalItems;
    }
}

// Add products to cart (homepage)
const productCards = document.querySelectorAll(".product-card");

productCards.forEach(card => {
    const button = card.querySelector("button");

    button.addEventListener("click", () => {
        const name = card.querySelector("h3").textContent;
        const priceText = card.querySelector("p").textContent;
        const price = Number(priceText.replace(/[₹,]/g, ""));

        const existingProduct = cart.find(item => item.name === name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: name,
                price: price,
                quantity: 1
            });
        }

        saveCart();
        updateCartCount();

        button.textContent = "Added ✓";
    });
});

// Product Search
// Search and Category Filter

const searchInput = document.getElementById("search-input");
const categoryButtons = document.querySelectorAll(".category-btn");
const products = document.querySelectorAll(".product-card");

let selectedCategory = "all";

function filterProducts() {

    const searchValue = searchInput.value.toLowerCase();

    products.forEach(product => {

        const name = product.querySelector("h3").textContent.toLowerCase();
        const category = product.dataset.category;

        const matchesSearch = name.includes(searchValue);

        const matchesCategory =
            selectedCategory === "all" ||
            category === selectedCategory;

        if (matchesSearch && matchesCategory) {
            product.style.display = "";
        } else {
            product.style.display = "none";
        }
    });
}

// Search
if (searchInput) {
    searchInput.addEventListener("input", filterProducts);
}

// Category buttons
categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        selectedCategory = button.dataset.category;

        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterProducts();
    });
});
// Display products on cart page
function displayCart() {
    const cartItems = document.getElementById("cart-items");

    // If this is not the cart page, stop here
    if (!cartItems) return;

    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<h3>Your cart is empty! 🛒</h3>";
    }

    cart.forEach((item, index) => {
        const itemElement = document.createElement("div");

        itemElement.className = "cart-item";

        itemElement.innerHTML = `
            <div>
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>
            </div>

            <div class="quantity-controls">
                <button class="decrease-btn" data-index="${index}">-</button>

                <span>${item.quantity}</span>

                <button class="increase-btn" data-index="${index}">+</button>
            </div>

            <p>Subtotal: ₹${item.price * item.quantity}</p>

            <button class="remove-btn" data-index="${index}">
                Remove
            </button>
        `;

        cartItems.appendChild(itemElement);
    });

    updateTotal();
}

// Calculate total price
function updateTotal() {
    const totalElement = document.getElementById("cart-total");

    if (!totalElement) return;

    const total = cart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    totalElement.textContent = total;
}

// Handle cart buttons
document.addEventListener("click", function(event) {
    const index = Number(event.target.dataset.index);

    if (event.target.classList.contains("increase-btn")) {
        cart[index].quantity++;
    }

    else if (event.target.classList.contains("decrease-btn")) {
        if (cart[index].quantity > 1) {
            cart[index].quantity--;
        }
    }

    else if (event.target.classList.contains("remove-btn")) {
        cart.splice(index, 1);
    }

    else {
        return;
    }

    saveCart();
    updateCartCount();
    displayCart();
});

// Temporary checkout action
const checkoutButton = document.getElementById("checkout-btn");

if (checkoutButton) {
    checkoutButton.addEventListener("click", () => {
        if (cart.length === 0) {
            alert("Your cart is empty!");
        } else {
            alert("Checkout feature coming next!");
        }
    });
}

// Run when page loads
updateCartCount();
displayCart();
