
const products = {
    headphones: {
        name: "Headphones",
        price: 1499,
        image: "images/headphones.jpg",
        description: "Enjoy high-quality sound with these comfortable wireless headphones. Perfect for music, movies and everyday use."
    },

    smartwatch: {
        name: "Smart Watch",
        price: 2499,
        image: "images/smartwatch.jpeg",
        description: "Track your daily activity and stay connected with this stylish smartwatch."
    },

    sneakers: {
        name: "Sneakers",
        price: 1999,
        image: "images/sneakers.jpeg",
        colors: "Black,Teal,White.",
        description: "Comfortable and stylish sneakers designed for everyday wear."
    },

    handbag: {
        name: "Handbag",
        price: 1299,
        image: "images/handbag.jpeg",
        description: "A fashionable handbag that combines style and convenience."
    },

    ring: {
        name: "Ring",
        price: 299,
        image: "images/ring.jpg",
        description: "A beautiful ring that adds elegance to your everyday look."
    }
};

// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = params.get("id");

const product = products[productId];
const container = document.getElementById("product-container");

if (product) {
    container.innerHTML = `
        <div class="product-detail-card">
            <img src="${product.image}" alt="${product.name}">

            <div class="product-info">
                <h1>${product.name}</h1>
                <h2>₹${product.price}</h2>
                <p>${product.description}</p>
                <p>${product.colors}</p>

                <button id="add-detail-cart">Add to Cart 🛒</button>

                <br><br>
                <a href="index.html#products">← Continue Shopping</a>
            </div>
        </div>
    `;

    document.getElementById("add-detail-cart").addEventListener("click", () => {
        let cart = JSON.parse(localStorage.getItem("cart")) || [];

        const existingProduct = cart.find(item => item.name === product.name);

        if (existingProduct) {
            existingProduct.quantity++;
        } else {
            cart.push({
                name: product.name,
                price: product.price,
                quantity: 1
            });
        }

        localStorage.setItem("cart", JSON.stringify(cart));

        alert("Product added to cart successfully! 🎉");
    });

} else {
    container.innerHTML = "<h2>Product not found!</h2>";
}
