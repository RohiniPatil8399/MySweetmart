// const products = [
   
// ];

let products = JSON.parse(
    localStorage.getItem("sweetProducts") || "null"
) || [
     {id:1,name:"Gulab Jamun",category:"Sweets",price:180,stock:10,unit:"500g",img:"https://images.unsplash.com/photo-1666190092159-7b4d6f7c0c15?w=500"},
    {id:2,name:"Kaju Katli",category:"Sweets",price:450,stock:10,unit:"500g",img:"https://images.unsplash.com/photo-1605197161470-5d1e6d8a3f0a?w=500"},
    {id:3,name:"Motichoor Laddu",category:"Sweets",price:250,stock:10,unit:"500g",img:"https://placehold.co/400x250?text=Motichoor+Laddu"},
    {id:4,name:"Rasgulla",category:"Sweets",price:160,stock:10,unit:"500g",img:"https://placehold.co/400x250?text=Rasgulla"},
    {id:5,name:"Milk Cake",category:"Sweets",price:300,stock:10,unit:"500g",img:"https://placehold.co/400x250?text=Milk+Cake"},
    {id:6,name:"Soan Papdi",category:"Sweets",price:140,stock:10,unit:"500g",img:"https://placehold.co/400x250?text=Soan+Papdi"},

    {id:7,name:"Dark Chocolate",category:"Chocolate",price:150,stock:10,unit:"100g",img:"https://images.unsplash.com/photo-1548907040-4d42d6b7b6a1?w=500"},
    {id:8,name:"Milk Chocolate",category:"Chocolate",price:120,stock:10,unit:"100g",img:"https://placehold.co/400x250?text=Milk+Chocolate"},
    {id:9,name:"Chocolate Truffle",category:"Chocolate",price:220,stock:10,unit:"Box",img:"https://placehold.co/400x250?text=Chocolate+Truffle"},
    {id:10,name:"Chocolate Box",category:"Chocolate",price:350,stock:10,unit:"Box",img:"https://placehold.co/400x250?text=Chocolate+Box"},

    {id:11,name:"Chocolate Cake",category:"Cake",price:550,stock:10,unit:"1kg",img:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"},
    {id:12,name:"Black Forest Cake",category:"Cake",price:650,stock:10,unit:"1kg",img:"https://placehold.co/400x250?text=Black+Forest"},
    {id:13,name:"Vanilla Cake",category:"Cake",price:450,stock:10,unit:"1kg",img:"https://placehold.co/400x250?text=Vanilla+Cake"},
    {id:14,name:"Red Velvet Cake",category:"Cake",price:750,stock:10,unit:"1kg",img:"https://placehold.co/400x250?text=Red+Velvet"},

    {id:15,name:"Vanilla Ice Cream",category:"Ice Cream",price:100,stock:10,unit:"500ml",img:"https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=500"},
    {id:16,name:"Chocolate Ice Cream",category:"Ice Cream",price:130,stock:10,unit:"500ml",img:"https://placehold.co/400x250?text=Chocolate+Ice+Cream"},
    {id:17,name:"Strawberry Ice Cream",category:"Ice Cream",price:120,stock:10,unit:"500ml",img:"https://placehold.co/400x250?text=Strawberry"},
    {id:18,name:"Mango Ice Cream",category:"Ice Cream",price:110,stock:10,unit:"500ml",img:"https://placehold.co/400x250?text=Mango+Ice+Cream"},

    {id:19,name:"Peda",category:"Sweets",price:200,stock:10,unit:"500g",img:"https://placehold.co/400x250?text=Peda"},
    {id:20,name:"Chocolate Brownie",category:"Cake",price:180,stock:10,unit:"Piece",img:"https://placehold.co/400x250?text=Brownie"}
];

if (!localStorage.getItem("sweetProducts")) {
    localStorage.setItem("sweetProducts", JSON.stringify(products));
}

let selectedCategory = "All";

function displayProducts() {
    const search = document
        .getElementById("searchInput")
        .value.toLowerCase();

    let filtered = products.filter(product => {
        const matchName = product.name.toLowerCase().includes(search);

        const matchCategory =
            selectedCategory === "All" ||
            product.category === selectedCategory;

        return matchName && matchCategory;
    });

    const sort = document.getElementById("sortSelect").value;

    if (sort === "low") {
        filtered.sort((a,b) => a.price - b.price);
    } else if (sort === "high") {
        filtered.sort((a,b) => b.price - a.price);
    } else if (sort === "name") {
        filtered.sort((a,b) => a.name.localeCompare(b.name));
    }

    document.getElementById("resultCount").textContent =
        filtered.length + " Products Found";

    const productList = document.getElementById("productList");

    if (filtered.length === 0) {
        productList.innerHTML =
            '<div class="no-products">No products found 😔</div>';
        return;
    }

    productList.innerHTML = filtered.map(product => `
        <div class="product-card">
            <img src="${product.img}"
                 alt="${product.name}"
                 onerror="this.onerror=null;this.src='https://placehold.co/400x250?text=Sweet+Mart'">

            <h3>${product.name}</h3>
            <p class="category">${product.category} | ${product.unit}</p>
            <p class="price">₹${product.price}</p>

            <button
                onclick="addToCart(${product.id})"
                ${product.stock <= 0 ? "disabled" : ""}>
                ${product.stock <= 0 ? "Out of Stock" : "Add to Cart"}
            </button>
        </div>
    `).join("");
}

// Category filter
document.querySelectorAll(".filter-buttons button")
.forEach(button => {
    button.addEventListener("click", () => {
        document.querySelectorAll(".filter-buttons button")
        .forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        displayProducts();
    });
});

// Search
document.getElementById("searchInput")
.addEventListener("input", displayProducts);

// Sorting
document.getElementById("sortSelect")
.addEventListener("change", displayProducts);

// Add to cart - shared localStorage
function addToCart(id) {
    const product = products.find(p => p.id === id);

    let cart = JSON.parse(localStorage.getItem("sweetCart")) || [];

    const existing = cart.find(item => item.id === id);

    if (existing) {
        existing.qty++;
    } else {
        cart.push({...product, qty:1});
    }

    localStorage.setItem("sweetCart", JSON.stringify(cart));

    updateCartCount();

    alert(product.name + " added to cart! ❤️");
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem("sweetCart")) || [];

    const count = cart.reduce((sum,item) => sum + item.qty, 0);

    document.getElementById("cartCount").textContent = count;
}

// URL category filter
const params = new URLSearchParams(window.location.search);
const categoryFromURL = params.get("category");

if (["Sweets","Chocolate","Cake","Ice Cream"].includes(categoryFromURL)) {
    selectedCategory = categoryFromURL;

    document.querySelectorAll(".filter-buttons button")
    .forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.category === selectedCategory
        );
    });
}

displayProducts();
updateCartCount();