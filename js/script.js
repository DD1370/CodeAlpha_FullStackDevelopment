
// Get the cart count element
const cartCount = document.getElementById("cart-count");

// Get saved cart items from LocalStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Update the cart count
function updateCartCount() {

    let totalItems = cart.reduce((sum, item) => {
        return sum + item.quantity;
    }, 0);

    cartCount.textContent = totalItems;
}

// Add products to cart
const productCards = document.querySelectorAll(".product-card");

productCards.forEach(card => {

    const button = card.querySelector("button");

    button.addEventListener("click", () => {

        const name = card.querySelector("h3").textContent;

        const priceText = card.querySelector("p").textContent;

        const price = Number(priceText.replace(/[₹,]/g, ""));

        // Check whether product already exists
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

        // Save cart
        localStorage.setItem("cart", JSON.stringify(cart));

        // Update cart count
        updateCartCount();

        button.textContent = "Added ✓";
    });

});

// Display saved cart count when page loads
updateCartCount();
