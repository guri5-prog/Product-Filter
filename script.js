const products = [
    { name: "Wireless Headphones", price: 129.99, category: "electronics" },
    { name: "Cotton T-Shirt", price: 24.99, category: "clothing" },
    { name: "Bluetooth Speaker", price: 89.99, category: "electronics" },
    { name: "Denim Jeans", price: 59.99, category: "clothing" }
];

const productGrid = document.getElementById("productGrid");
const filter = document.getElementById("filter");

function renderProducts(category) {
    productGrid.innerHTML = "";

    const filtered = category === "all"
        ? products
        : products.filter(p => p.category === category);

    filtered.forEach(product => {
        const card = document.createElement("div");
        card.className = "card";

        card.innerHTML = `
            <h2>${product.name}</h2>
            <div class="price">$${product.price.toFixed(2)}</div>
            <span class="tag ${product.category}">
                ${product.category}
            </span>
        `;

        productGrid.appendChild(card);
    });
}

filter.addEventListener("change", (e) => {
    renderProducts(e.target.value);
});

renderProducts("all");
