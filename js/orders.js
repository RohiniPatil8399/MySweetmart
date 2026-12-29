let orders = JSON.parse(
    localStorage.getItem("sweetOrders")
) || [];

const ordersList = document.getElementById("ordersList");
const statusFilter = document.getElementById("statusFilter");

// Prevent HTML injection from customer/order data
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Display all orders
function displayOrders() {

    const selectedStatus = statusFilter.value;

    let filteredOrders = [...orders];

    if (selectedStatus !== "All") {
        filteredOrders = filteredOrders.filter(
            order => order.orderStatus === selectedStatus
        );
    }

    // Latest orders first
    filteredOrders.reverse();

    if (filteredOrders.length === 0) {

        ordersList.innerHTML = `
            <div class="empty-orders">
                <div class="emoji">📦</div>
                <h3>No Orders Found!</h3>
                <p>You have not placed any orders yet.</p>
                <a href="products.html">Start Shopping</a>
            </div>
        `;

        return;
    }

    ordersList.innerHTML = filteredOrders.map(order => {

        const productsHTML = (order.products || []).map(product => `
            <div class="ordered-product">
                <span>
                    ${escapeHTML(product.name)}
                    × ${Number(product.quantity) || 0}
                </span>

                <strong>
                    ₹${Number(product.price) * Number(product.quantity)}
                </strong>
            </div>
        `).join("");

        const status = order.orderStatus || "Placed";

        return `
            <div class="order-card">

                <div class="order-header">

                    <div>
                        <p>Order ID</p>
                        <div class="order-id">
                            ${escapeHTML(order.orderId)}
                        </div>
                    </div>

                    <span class="status ${escapeHTML(status)}">
                        ${escapeHTML(status)}
                    </span>

                </div>

                <div class="order-info">

                    <div>
                        <p>Order Date</p>
                        <strong>${escapeHTML(order.orderDate)}</strong>
                    </div>

                    <div>
                        <p>Payment Method</p>
                        <strong>${escapeHTML(order.paymentMethod)}</strong>
                    </div>

                    <div>
                        <p>Customer</p>
                        <strong>${escapeHTML(order.customer?.name)}</strong>
                    </div>

                </div>

                <div class="ordered-products">

                    <h3>Ordered Products</h3>

                    ${productsHTML}

                </div>

                <div class="order-footer">

                    <div>
                        <p>Payment: ${escapeHTML(order.paymentStatus)}</p>
                        <div class="order-total">
                            Total: ₹${Number(order.grandTotal) || 0}
                        </div>
                    </div>

                    ${
                        status === "Placed"
                        ? `<button class="cancel-btn"
                            onclick="cancelOrder('${escapeHTML(order.orderId)}')">
                            Cancel Order
                           </button>`
                        : ""
                    }

                </div>

            </div>
        `;

    }).join("");
}

// Cancel order
function cancelOrder(orderId) {

    const confirmCancel = confirm(
        "Are you sure you want to cancel this order?"
    );

    if (!confirmCancel) return;

    const order = orders.find(
        item => item.orderId === orderId
    );

    if (!order || order.orderStatus !== "Placed") {
        alert("This order cannot be cancelled.");
        return;
    }

    order.orderStatus = "Cancelled";

    localStorage.setItem(
        "sweetOrders",
        JSON.stringify(orders)
    );

    alert("Your order has been cancelled.");

    displayOrders();
}

// Filter orders
statusFilter.addEventListener("change", displayOrders);

// Initial display
displayOrders();