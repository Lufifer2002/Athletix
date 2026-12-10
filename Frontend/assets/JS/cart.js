
document.addEventListener("DOMContentLoaded", function () {
    const cartItemsContainer = document.getElementById("cartItems");
    const emptyCart = document.getElementById("emptyCart");
    const cartCount = document.getElementById("cartCount");
    const cartItemCount = document.getElementById("cartItemCount");
    const summaryItems = document.getElementById("summaryItems");
    const cartSubtotal = document.getElementById("cartSubtotal");
    const cartTotal = document.getElementById("cartTotal");
    const checkoutBtn = document.getElementById("checkoutBtn");
    const cartSummary = document.getElementById("cartSummary");

    let cart = [];

    // Load cart data safely
    try {
        cart = JSON.parse(localStorage.getItem("athletixCart")) || [];
        if (!Array.isArray(cart)) cart = [];
    } catch (error) {
        cart = [];
    }

    const productEmojis = {
        football: "⚽",
        basketball: "🏀",
        tennis: "🎾",
        badminton: "🏸",
        cricket: "🏏",
        accessories: "🎒"
    };

    function formatPrice(price) {
        return "Rs. " + Number(price).toLocaleString("en-IN");
    }

    function saveCart() {
        localStorage.setItem("athletixCart", JSON.stringify(cart));
    }

    function escapeHTML(value) {
        return String(value ?? "").replace(/[&<>"']/g, function (character) {
            return {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;"
            }[character];
        });
    }

    function renderCart() {
        cartItemsContainer.innerHTML = "";

        let totalQuantity = 0;
        let subtotal = 0;

        cart.forEach(function (item) {
            const quantity = Math.max(1, Number(item.quantity) || 1);
            const price = Math.max(0, Number(item.price) || 0);
            const itemTotal = price * quantity;

            totalQuantity += quantity;
            subtotal += itemTotal;

            const emoji = productEmojis[item.category] || "🏅";

            const cartItem = document.createElement("div");
            cartItem.className = "cart-item";

            cartItem.innerHTML = `
                <div class="cart-product-info">
                    <div class="cart-product-image">${emoji}</div>

                    <div class="cart-product-details">
                        <h3>${escapeHTML(item.name)}</h3>
                        <p>${escapeHTML(item.category)}</p>
                        <span class="cart-type">${escapeHTML(item.type || "Buy")}</span>
                        <button class="remove-item"
                            data-action="remove"
                            data-id="${escapeHTML(item.id)}">
                            Remove
                        </button>
                    </div>
                </div>

                <div class="cart-price">${formatPrice(price)}</div>

                <div class="quantity-control">
                    <button data-action="decrease"
                        data-id="${escapeHTML(item.id)}"
                        aria-label="Decrease quantity">−</button>

                    <span>${quantity}</span>

                    <button data-action="increase"
                        data-id="${escapeHTML(item.id)}"
                        aria-label="Increase quantity">+</button>
                </div>

                <div class="cart-line-total">${formatPrice(itemTotal)}</div>
            `;

            cartItemsContainer.appendChild(cartItem);
        });

        // Update cart count and summary
        cartCount.textContent = totalQuantity;
        cartItemCount.textContent = totalQuantity + 
            (totalQuantity === 1 ? " item in your cart" : " items in your cart");

        summaryItems.textContent = totalQuantity;
        cartSubtotal.textContent = formatPrice(subtotal);
        cartTotal.textContent = formatPrice(subtotal);

        // Show empty cart message
        const isEmpty = cart.length === 0;

        emptyCart.hidden = !isEmpty;
        cartSummary.hidden = isEmpty;
        checkoutBtn.disabled = isEmpty;
    }

    // Handle quantity changes and product removal
    cartItemsContainer.addEventListener("click", function (event) {
        const button = event.target.closest("button[data-action]");

        if (!button) return;

        const action = button.dataset.action;
        const productId = button.dataset.id;

        const productIndex = cart.findIndex(function (item) {
            return String(item.id) === String(productId);
        });

        if (productIndex === -1) return;

        if (action === "increase") {
            cart[productIndex].quantity =
                (Number(cart[productIndex].quantity) || 1) + 1;
        }

        if (action === "decrease") {
            const currentQuantity =
                Number(cart[productIndex].quantity) || 1;

            if (currentQuantity > 1) {
                cart[productIndex].quantity = currentQuantity - 1;
            } else {
                cart.splice(productIndex, 1);
            }
        }

        if (action === "remove") {
            cart.splice(productIndex, 1);
        }

        saveCart();
        renderCart();
    });

    // Checkout placeholder
    checkoutBtn.addEventListener("click", function () {
        if (cart.length === 0) return;

        alert("Checkout functionality will be added in the next stage.");
    });

    renderCart();
});
