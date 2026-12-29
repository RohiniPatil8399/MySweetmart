const PRODUCT_KEY = "sweetProducts";
const ORDER_KEY = "sweetOrders";
const SESSION_KEY = "sweetCurrentUser";

// Demo admin access
const ADMIN_EMAIL = "admin@sweetmart.com";

const session = JSON.parse(
    localStorage.getItem(SESSION_KEY) || "null"
);

if (!session || session.email !== ADMIN_EMAIL) {
    alert("Please login with your admin account.");
    window.location.href = "login.html";
}

// Read data
function getProducts() {
    return JSON.parse(localStorage.getItem(PRODUCT_KEY) || "[]");
}

function getOrders() {
    return JSON.parse(localStorage.getItem(ORDER_KEY) || "[]");
}

// Save data
function saveProducts(products) {
    localStorage.setItem(PRODUCT_KEY, JSON.stringify(products));
}

function saveOrders(orders) {
    localStorage.setItem(ORDER_KEY, JSON.stringify(orders));
}

// Safe text for HTML display
function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[char]);
}

// Dashboard statistics
function updateDashboard() {
    const products = getProducts();
    const orders = getOrders();

    const deliveredSales = orders
        .filter(order => order.orderStatus === "Delivered")
        .reduce((total, order) => total + Number(order.grandTotal || 0), 0);

    document.getElementById("totalProducts").textContent =
        products.length;

    document.getElementById("totalOrders").textContent =
        orders.length;

    document.getElementById("totalSales").textContent =
        "₹" + deliveredSales.toFixed(2);
}

// Display products
function displayProducts() {
    const products = getProducts();
    const table = document.getElementById("productTable");

    table.innerHTML = products.map(product => `
        <tr>
            <td>${escapeHTML(product.id)}</td>
            <td>${escapeHTML(product.name)}</td>
            <td>${escapeHTML(product.category)}</td>
            <td>₹${Number(product.price).toFixed(2)}</td>
            <td>${escapeHTML(product.stock)}</td>
            <td>
                <button class="edit-btn"
                    data-action="edit"
                    data-id="${escapeHTML(product.id)}">Edit</button>

                <button class="delete-btn"
                    data-action="delete"
                    data-id="${escapeHTML(product.id)}">Delete</button>
            </td>
        </tr>
    `).join("");
}

// Add product
document.getElementById("productForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("productName").value.trim();
    const category = document.getElementById("productCategory").value;
    const price = Number(document.getElementById("productPrice").value);
    const stock = Number(document.getElementById("productStock").value);
    const unit = document.getElementById("productUnit").value.trim();
    const img = document.getElementById("productImage").value.trim();

    if (!name || !category || !unit ||
        !Number.isFinite(price) || price <= 0 ||
        !Number.isInteger(stock) || stock < 0) {
        document.getElementById("productMessage").textContent =
            "Please enter valid product details.";
        return;
    }

    if (img && !/^https?:\/\//i.test(img)) {
        document.getElementById("productMessage").textContent =
            "Image URL must start with http:// or https://";
        return;
    }

    const products = getProducts();

    const newProduct = {
        id: Date.now(),
        name,
        category,
        price,
        stock,
        unit,
        img
    };

    products.push(newProduct);
    saveProducts(products);

    this.reset();

    document.getElementById("productMessage").textContent =
        "Product added successfully!";

    refreshDashboard();
});

// Edit and Delete products
document.getElementById("productTable").addEventListener("click", function(e) {
    const button = e.target.closest("button[data-action]");
    if (!button) return;

    const id = button.dataset.id;
    const products = getProducts();

    const product = products.find(item => String(item.id) === id);
    if (!product) return;

    if (button.dataset.action === "delete") {
        if (!confirm("Are you sure you want to delete this product?")) {
            return;
        }

        saveProducts(products.filter(item => String(item.id) !== id));
    }

    if (button.dataset.action === "edit") {
        const newName = prompt("Enter product name:", product.name);
        if (newName === null) return;

        const newPrice = prompt("Enter product price:", product.price);
        if (newPrice === null) return;

        const newStock = prompt("Enter stock quantity:", product.stock);
        if (newStock === null) return;

        const price = Number(newPrice);
        const stock = Number(newStock);

        if (!newName.trim() || !Number.isFinite(price) || price <= 0 ||
            !Number.isInteger(stock) || stock < 0) {
            alert("Please enter valid product details.");
            return;
        }

        product.name = newName.trim();
        product.price = price;
        product.stock = stock;

        saveProducts(products);
    }

    refreshDashboard();
});

// Display customer orders
function displayOrders() {
    const orders = getOrders();
    const table = document.getElementById("orderTable");

    const statuses = [
        "Placed", "Processing", "Shipped", "Delivered", "Cancelled"
    ];

    table.innerHTML = orders.map(order => `
        <tr>
            <td>${escapeHTML(order.orderId)}</td>
            <td>${escapeHTML(order.customer?.name || "Customer")}</td>
            <td>₹${Number(order.grandTotal || 0).toFixed(2)}</td>
            <td>${escapeHTML(order.paymentMethod)}</td>
            <td>${escapeHTML(order.orderStatus)}</td>
            <td>
                <select data-order-id="${escapeHTML(order.orderId)}"
                        class="order-status">
                    ${statuses.map(status => `
                        <option value="${status}"
                            ${order.orderStatus === status ? "selected" : ""}>
                            ${status}
                        </option>
                    `).join("")}
                </select>
            </td>
        </tr>
    `).join("");
}

// Update order status
document.getElementById("orderTable").addEventListener("change", function(e) {
    if (!e.target.matches(".order-status")) return;

    const orderId = e.target.dataset.orderId;
    const newStatus = e.target.value;

    const allowedStatuses = [
        "Placed", "Processing", "Shipped", "Delivered", "Cancelled"
    ];

    if (!allowedStatuses.includes(newStatus)) return;

    const orders = getOrders();

    const order = orders.find(item =>
        String(item.orderId) === orderId
    );

    if (!order) return;

    order.orderStatus = newStatus;

    saveOrders(orders);
    updateDashboard();

    alert("Order status updated!");
});

// Logout
document.getElementById("logoutBtn").addEventListener("click", function() {
    localStorage.removeItem(SESSION_KEY);
    window.location.href = "login.html";
});

// Refresh all sections
function refreshDashboard() {
    updateDashboard();
    displayProducts();
    displayOrders();
}

refreshDashboard();