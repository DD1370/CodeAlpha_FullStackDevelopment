
// Get checkoutCart data
let checkoutCart = JSON.parse(localStorage.getItem("cart")) || [];

// Get HTML elements
const checkoutItems = document.getElementById("checkout-items");
const checkoutTotal = document.getElementById("checkout-total");
const checkoutForm = document.getElementById("checkout-form");
const orderMessage = document.getElementById("order-message");

// Display order summary
function displayCheckout() {

    if (checkoutCart.length === 0) {
        checkoutItems.innerHTML = "<p>Your checkoutCart is empty!</p>";
        checkoutTotal.textContent = "0";

        checkoutForm.style.display = "none";
        return;
    }

    let total = 0;

    checkoutItems.innerHTML = "";

    checkoutCart.forEach(item => {

        const subtotal = item.price * item.quantity;
        total += subtotal;

        const product = document.createElement("p");

        product.textContent =
            `${item.name} × ${item.quantity} = ₹${subtotal}`;

        checkoutItems.appendChild(product);
    });

    checkoutTotal.textContent = total;
}

// Handle order placement
checkoutForm.addEventListener("submit", function(event) {

    event.preventDefault();

    if (checkoutCart.length === 0) {
        alert("Your checkoutCart is empty!");
        return;
    }

    // Get customer details
    const customer = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        address: document.getElementById("address").value,
        city: document.getElementById("city").value,
        pincode: document.getElementById("pincode").value
    };

    // Calculate total
    const total = checkoutCart.reduce((sum, item) => {
        return sum + item.price * item.quantity;
    }, 0);

    // Create order
    const order = {
        orderId: "IMC" + Date.now(),
        customer: customer,
        products: checkoutCart,
        total: total,
        orderDate: new Date().toLocaleString(),
        status: "Placed"
    };

    // Save order in LocalStorage
    let orders = JSON.parse(localStorage.getItem("orders")) || [];

    orders.push(order);

    localStorage.setItem("orders", JSON.stringify(orders));

    // Clear checkoutCart
    localStorage.removeItem("checkoutCart");

    // Show confirmation
    checkoutForm.style.display = "none";
    document.querySelector(".checkout-summary").style.display = "none";

    orderMessage.innerHTML = `
        <div class="success-message">
            <h2>🎉 Order Placed Successfully!</h2>
            <p>Thank you for shopping with ItsMyCart.</p>
            <p>Your Order ID: <strong>${order.orderId}</strong></p>
            <p>Total Amount: ₹${total}</p>
            <a href="index.html">Continue Shopping</a>
        </div>
    `;

});

// Display summary when page loads
displayCheckout();
