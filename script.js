const products = [
    {id: 1, name: "Wireless Headphones", price: 50, image: "headphones.jpg"},
    {id: 2, name: "Smart Watch", price: 80, image: "smart watch.jpg"},
    {id: 3, name: "Gaming Mouse", price: 25, image: "gaming mouse.jpg"},
    {id: 4, name: "Mechanical Keyboard", price: 60, image: "mechanical keyboard.jpg"},
    {id: 5, name: "HD Monitor", price: 150, image: "hd monitor.jpg"},
    {id: 6, name: "Laptop Stand", price: 30, image: "laptop stand.jpg"},
];

const productGrid = document.getElementById("productGrid");
const searchInput = document.getElementById("search");

// Display products
function displayProducts(items) {
    productGrid.innerHTML = "";
    items.forEach(item => {
        const card = document.createElement("div");
        card.classList.add("product-card");
        card.innerHTML = `
            <img src="${item.image}" alt="${item.name}">
            <h3>${item.name}</h3>
            <p>Price: $${item.price}</p>
            <button>Add to Cart</button>
        `;
        productGrid.appendChild(card);
    });
}

// Initial display
displayProducts(products);

// Search functionality
searchInput.addEventListener("input", (e) => {
    const searchTerm = e.target.value.toLowerCase();
    const filtered = products.filter(product => product.name.toLowerCase().includes(searchTerm));
    displayProducts(filtered);
});
