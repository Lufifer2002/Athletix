
// Athletix Shop Products
const products = [
    {
        id: 1,
        name: "Professional Football",
        category: "football",
        emoji: "⚽",
        price: 2500,
        description: "Durable football for training and matches.",
        rent: true
    },
    {
        id: 2,
        name: "Basketball",
        category: "basketball",
        emoji: "🏀",
        price: 2200,
        description: "High-grip basketball for indoor and outdoor play.",
        rent: true
    },
    {
        id: 3,
        name: "Tennis Racket",
        category: "tennis",
        emoji: "🎾",
        price: 4500,
        description: "Lightweight racket with comfortable grip.",
        rent: true
    },
    {
        id: 4,
        name: "Badminton Racket",
        category: "badminton",
        emoji: "🏸",
        price: 1800,
        description: "Lightweight racket for better control.",
        rent: true
    },
    {
        id: 5,
        name: "Cricket Bat",
        category: "cricket",
        emoji: "🏏",
        price: 5500,
        description: "Quality cricket bat for practice and matches.",
        rent: true
    },
    {
        id: 6,
        name: "Sports Shoes",
        category: "accessories",
        emoji: "👟",
        price: 4000,
        description: "Comfortable shoes for sports activities.",
        rent: false
    },
    {
        id: 7,
        name: "Sports Water Bottle",
        category: "accessories",
        emoji: "🥤",
        price: 800,
        description: "Reusable bottle for your training sessions.",
        rent: false
    },
    {
        id: 8,
        name: "Sports Gloves",
        category: "accessories",
        emoji: "🥊",
        price: 1200,
        description: "Comfortable gloves for sports training.",
        rent: false
    }
];

const productGrid = document.getElementById("productGrid");
const productSearch = document.getElementById("productSearch");
const productCount = document.getElementById("productCount");
const noProducts = document.getElementById("noProducts");

let selectedCategory = "all";

// Get cart from localStorage
function getCart() {
    try {
        const cart = JSON.parse(localStorage.getItem("athletixCart"));
        return Array.isArray(cart) ? cart : [];
    } catch {
        return [];
    }
}

// Update cart counter
function updateCartCount() {
    const cart = getCart();

    const count = cart.reduce((total, item) => {
        return total + Number(item.quantity || 1);
    }, 0);

    document.getElementById("cartCount").textContent = count;
}

// Display products
function displayProducts() {

    const searchText = productSearch.value.toLowerCase().trim();

    const filteredProducts = products.filter(product => {

        const matchesCategory =
            selectedCategory === "all" ||
            product.category === selectedCategory;

        const matchesSearch =
            product.name.toLowerCase().includes(searchText) ||
            product.category.toLowerCase().includes(searchText);

        return matchesCategory && matchesSearch;
    });

    productGrid.innerHTML = "";

    productCount.textContent =
        `Showing ${filteredProducts.length} products`;

    noProducts.hidden = filteredProducts.length !== 0;

    filteredProducts.forEach(product => {

        const card = document.createElement("div");
        card.className = "product-card";

        const actions = `
            <div class="product-actions">
                <button class="buy-btn" data-id="${product.id}" data-type="Buy">
                    Buy
                </button>
                ${
                    product.rent
                    ? `<button class="rent-btn" data-id="${product.id}" data-type="Rent">Rent</button>`
                    : ""
                }
            </div>
        `;

        card.innerHTML = `
            <div class="product-visual">
                <span class="product-category">${product.category}</span>
                <span class="product-emoji">${product.emoji}</span>
            </div>

            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-description">${product.description}</p>

                <div class="product-price">
                    Rs. ${product.price.toLocaleString("en-IN")}
                    <small>/ item</small>
                </div>

                ${actions}
            </div>
        `;

        productGrid.appendChild(card);
    });
}

// Category filter buttons
document.querySelectorAll(".filter-btn").forEach(button => {

    button.addEventListener("click", function() {

        document.querySelectorAll(".filter-btn").forEach(btn => {
            btn.classList.remove("active");
        });

        this.classList.add("active");

        selectedCategory = this.dataset.category;

        displayProducts();
    });
});

// Search products
productSearch.addEventListener("input", displayProducts);

// Add product to cart
productGrid.addEventListener("click", function(event) {

    const button = event.target.closest("button[data-id]");

    if (!button) return;

    const productId = Number(button.dataset.id);
    const purchaseType = button.dataset.type;

    const product = products.find(item => item.id === productId);

    if (!product) return;

    let cart = getCart();

    const existingItem = cart.find(item =>
        item.id === productId && item.type === purchaseType
    );

    if (existingItem) {
        existingItem.quantity = Number(existingItem.quantity || 1) + 1;
    } else {
        cart.push({
            id: product.id,
            name: product.name,
            category: product.category,
            price: product.price,
            type: purchaseType,
            quantity: 1
        });
    }

    localStorage.setItem("athletixCart", JSON.stringify(cart));

    updateCartCount();

    alert(
        product.name + " added to cart as " +
        purchaseType.toLowerCase() + "!"
    );

});

// Initial display
displayProducts();
updateCartCount();
