let allProducts = [];
let currentSortOrder = 'default';

fetch('data.json')
    .then(response => response.json())
    .then(data => {
        allProducts = data.categories;
        loadPageProducts();
        setupSorting();
    })
    .catch(error => console.error('Error loading products:', error));

function createProductCardFromJSON(product, index, category) {
    const productId = `${category}-${index}`;
    const priceHTML = product.original_price 
        ? `<p class="price"><span style="text-decoration: line-through; color: #ccc;">$${product.original_price.toFixed(2)}</span> $${product.price.toFixed(2)}</p>`
        : `<p class="price">$${product.price.toFixed(2)}</p>`;
    
    return `
        <div class="col-md-4">
            <div class="product-card" style="cursor: pointer;" 
                 data-id="${productId}" 
                 data-title="${product.name}" 
                 data-price="${product.price}" 
                 data-image="${product.image}">
                <div class="product-img">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <h6 class="mt-3">${product.name}</h6>
                ${priceHTML}
            </div>
        </div>
    `;
}

function sortProducts(products, order) {
    const sorted = [...products];
    if (order === 'price-low') {
        return sorted.sort((a, b) => a.price - b.price);
    } else if (order === 'price-high') {
        return sorted.sort((a, b) => b.price - a.price);
    }
    return sorted;
}

function loadPageProducts() {
    const menProductRow = document.getElementById('menProductRow');
    const womenProductRow = document.getElementById('womenProductRow');
    
    if (menProductRow && allProducts.length > 0) {
        const menCategory = allProducts.find(cat => cat.name === 'Men');
        if (menCategory) {
            const sortedProducts = sortProducts(menCategory.products, currentSortOrder);
            menProductRow.innerHTML = sortedProducts.map((product, index) => 
                createProductCardFromJSON(product, index, 'men')
            ).join('');
        }
    }
    
    if (womenProductRow && allProducts.length > 0) {
        const womenCategory = allProducts.find(cat => cat.name === 'Women');
        if (womenCategory) {
            const sortedProducts = sortProducts(womenCategory.products, currentSortOrder);
            womenProductRow.innerHTML = sortedProducts.map((product, index) => 
                createProductCardFromJSON(product, index, 'women')
            ).join('');
        }
    }
}

function setupSorting() {
    const sortSelect = document.querySelector('.sorting');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSortOrder = this.value;
            loadPageProducts();
        });
    }
}

document.addEventListener('click', function(e) {
    const card = e.target.closest('.product-card');
    if (card) {
        const id = card.dataset.id;
        const title = card.dataset.title;
        const price = card.dataset.price;
        const image = card.dataset.image;
        window.location.href = `product-detail.html?id=${id}&title=${encodeURIComponent(title)}&price=${price}&image=${encodeURIComponent(image)}`;
    }
});
