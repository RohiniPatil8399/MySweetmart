let cart = JSON.parse(localStorage.getItem("sweetCart")) || [];

const DELIVERY_CHARGE = 40;
const FREE_DELIVERY_LIMIT = 500;

function saveCart() {
    localStorage.setItem("sweetCart", JSON.stringify(cart));
}

function displayCart() {

    const cartItems = document.getElementById("cartItems");

    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="empty-cart">
                <div class="emoji">🛒</div>
                <h3>Your Cart is Empty!</h3>
                <p>Add some delicious sweets.</p>
                <a href="products.html">Shop Now</a>
            </div>
        `;

        updateSummary(0);
        return;
    }

    let subtotal = 0;

    cartItems.innerHTML = cart.map(item => {

        const itemTotal = item.price * item.qty;

        subtotal += itemTotal;

        return `
            <div class="cart-item">

                <img src="${item.img}"
                     alt="${item.name}"
                     onerror="this.onerror=null;this.src='https://placehold.co/100x100?text=Sweet'">

                <div>
                    <h3>${item.name}</h3>

                    <p class="item-price">
                        ₹${item.price}
                    </p>

                    <div class="quantity">

                        <button onclick="changeQuantity(${item.id}, -1)">
                            -
                        </button>

                        <span>${item.qty}</span>

                        <button onclick="changeQuantity(${item.id}, 1)">
                            +
                        </button>

                    </div>

                    <button class="remove-btn"
                            onclick="removeProduct(${item.id})">
                        Remove
                    </button>

                </div>

                <div class="item-total">
                    ₹${itemTotal}
                </div>

            </div>
        `;

    }).join("");

    updateSummary(subtotal);
}

function updateSummary(subtotal) {

    let delivery = 0;

    if (subtotal > 0 && subtotal < FREE_DELIVERY_LIMIT) {
        delivery = DELIVERY_CHARGE;
    }

    const grandTotal = subtotal + delivery;

    document.getElementById("subtotal").textContent = subtotal;

    document.getElementById("delivery").textContent = delivery;

    document.getElementById("grandTotal").textContent = grandTotal;

    document.getElementById("cartCount").textContent =
        cart.reduce((sum, item) => sum + item.qty, 0);
}

function changeQuantity(id, amount) {

    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    saveCart();
    displayCart();
}

function removeProduct(id) {

    const confirmRemove = confirm(
        "Do you want to remove this product?"
    );

    if (!confirmRemove) return;

    cart = cart.filter(item => item.id !== id);

    saveCart();
    displayCart();
}

function goToCheckout() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    window.location.href = "checkout.html";
}

displayCart();