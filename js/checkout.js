const cart = JSON.parse(localStorage.getItem("sweetCart")) || [];

const DELIVERY_CHARGE = 40;
const FREE_DELIVERY_LIMIT = 500;

const form = document.getElementById("checkoutForm");

// Calculate total
function calculateTotal() {

    const subtotal = cart.reduce((sum, item) => {
        return sum + item.price * item.qty;
    }, 0);

    const delivery =
        subtotal >= FREE_DELIVERY_LIMIT ? 0 :
        subtotal > 0 ? DELIVERY_CHARGE : 0;

    return {
        subtotal,
        delivery,
        grandTotal: subtotal + delivery
    };
}

// Display order summary
function displayCheckout() {

    const itemsContainer =
        document.getElementById("checkoutItems");

    if (cart.length === 0) {

        itemsContainer.innerHTML = `
            <p>Your cart is empty!</p>
            <a href="products.html">Shop Now</a>
        `;

        form.querySelector("button[type=submit]").disabled = true;
        form.querySelector("button[type=submit]").textContent =
            "Cart is Empty";

        return;
    }

    itemsContainer.innerHTML = cart.map(item => `
        <div class="order-product">
            <span>${item.name} × ${item.qty}</span>
            <strong>₹${item.price * item.qty}</strong>
        </div>
    `).join("");

    const total = calculateTotal();

    document.getElementById("subtotal").textContent =
        total.subtotal;

    document.getElementById("delivery").textContent =
        total.delivery;

    document.getElementById("grandTotal").textContent =
        total.grandTotal;
}

// Place order
form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (!form.reportValidity()) {
        return;
    }

    const name = document.getElementById("customerName").value.trim();
    const mobile = document.getElementById("mobile").value.trim();
    const email = document.getElementById("email").value.trim();
    const address = document.getElementById("address").value.trim();
    const city = document.getElementById("city").value.trim();
    const pincode = document.getElementById("pincode").value.trim();

    if (!/^[6-9]\d{9}$/.test(mobile)) {
        alert("Enter a valid 10 digit mobile number!");
        return;
    }

    if (!/^\d{6}$/.test(pincode)) {
        alert("Enter a valid 6 digit pincode!");
        return;
    }

    const paymentMethod =
        document.querySelector('input[name="payment"]:checked').value;

    const total = calculateTotal();

    // Generate order ID
    const orderId = "SM" + Date.now();

    // Create order object
    const order = {
        orderId: orderId,
        customer: {
            name: name,
            mobile: mobile,
            email: email,
            address: address,
            city: city,
            pincode: pincode
        },

        products: cart.map(item => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.qty
        })),

        subtotal: total.subtotal,
        delivery: total.delivery,
        grandTotal: total.grandTotal,

        paymentMethod: paymentMethod,
        paymentStatus:
            paymentMethod === "COD"
                ? "Pay on Delivery"
                : "Pending - Payment Gateway Required",

        orderStatus: "Placed",
        orderDate: new Date().toLocaleString()
    };

    // Save order history (demo only)
    let orders = JSON.parse(
        localStorage.getItem("sweetOrders")
    ) || [];

    orders.push(order);

    localStorage.setItem(
        "sweetOrders",
        JSON.stringify(orders)
    );

    // Clear shopping cart
    localStorage.removeItem("sweetCart");

    // Show confirmation
    document.querySelector(".checkout-container").innerHTML = `
        <div class="order-success">
            <div style="font-size:65px">🎉</div>

            <h2>Order Placed Successfully!</h2>

            <p>Thank you, ${name}!</p>

            <p>Your Order ID is:</p>

            <h3>${orderId}</h3>

            <p>Total Amount: ₹${total.grandTotal}</p>

            <p>Payment: ${paymentMethod}</p>

            <p>Payment Status: ${order.paymentStatus}</p>

            <p>We appreciate your shopping with Sweet Mart ❤️</p>

            <a href="index.html">Continue Shopping</a>
        </div>
    `;

});
 
displayCheckout();