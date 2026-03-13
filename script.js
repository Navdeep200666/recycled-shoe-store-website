const products = [
    { id: 1, title: "Men's Black Running", price: "79.00", image: "image/shoeproduct1.jpg" },
    { id: 2, title: "Women's White Sneaker", price: "89.00", image: "image/shoeproduct2.jpg" },
    { id: 3, title: "Men's Blue Sport", price: "99.00", image: "image/shoeproduct3.jpg" },
    { id: 4, title: "Women's Pink Runner", price: "85.00", image: "image/shoeproduct4.jpg" },
    { id: 5, title: "Men's Gray Classic", price: "95.00", image: "image/shoeproduct1.jpg" },
    { id: 6, title: "Men's Red Athletic", price: "105.00", image: "image/shoeproduct3.jpg" }
];

function createProductCard(product) {
    return `
        <div class="col-md-4">
            <div class="product-card" style="cursor: pointer;" data-id="${product.id}" data-title="${product.title}" data-price="${product.price}" data-image="${product.image}">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.title}">
                </div>
                <h6 class="mt-3 text-center">${product.title}</h6>
                <p class="price text-center">$${product.price}</p>
            </div>
        </div>
    `;
}

document.addEventListener('DOMContentLoaded', function() {
    const productRow = document.getElementById('productRow');
    const productRow1 = document.getElementById('productRow1');
    const menProductRow = document.getElementById('menProductRow');
    
    if (productRow) {
        productRow.innerHTML = products.map(product => createProductCard(product)).join('');
    }
    
    if (productRow1) {
        productRow1.innerHTML = products.map(product => createProductCard(product)).join('');
    }
    
    if (menProductRow) {
        const menProducts = products.filter(p => p.title.includes("Men's"));
        menProductRow.innerHTML = menProducts.map(product => createProductCard(product)).join('');
    }
    
    document.body.addEventListener('click', function(e) {
        const card = e.target.closest('.product-card');
        if (card) {
            const id = card.dataset.id;
            const title = card.dataset.title;
            const price = card.dataset.price;
            const image = card.dataset.image;
            window.location.href = `product-detail.html?id=${id}&title=${encodeURIComponent(title)}&price=${price}&image=${encodeURIComponent(image)}`;
        }
    });
});


