let allProducts = [];
let currentPage = 1;
let currentSortOrder = 'default';
const productsPerPage = 12;

fetch('data.json')
    .then(response => response.json())
    .then(data => {
        data.categories.forEach(category => {
            category.products.forEach((product, index) => {
                allProducts.push({
                    ...product,
                    id: `${category.name.toLowerCase()}-${index}`,
                    category: category.name
                });
            });
        });
        loadCollectionProducts(1);
        setupSorting();
    })
    .catch(error => console.error('Error loading products:', error));

function createProductCard(product) {
    const priceHTML = product.original_price 
        ? `<p class="price"><span style="text-decoration: line-through; color: #ccc;">$${product.original_price.toFixed(2)}</span> $${product.price.toFixed(2)}</p>`
        : `<p class="price">$${product.price.toFixed(2)}</p>`;
    
    return `
        <div class="col-md-4">
            <div class="product-card" style="cursor: pointer;" 
                 data-id="${product.id}" 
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

function loadCollectionProducts(page) {
    currentPage = page;
    const container = document.getElementById('collectionProductRow');
    const sortedProducts = sortProducts(allProducts, currentSortOrder);
    const startIndex = (page - 1) * productsPerPage;
    const endIndex = startIndex + productsPerPage;
    const productsToShow = sortedProducts.slice(startIndex, endIndex);
    
    container.innerHTML = productsToShow.map(product => createProductCard(product)).join('');
    updatePaginationButtons();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updatePaginationButtons() {
    const btn1 = document.getElementById('btn1');
    const btn2 = document.getElementById('btn2');
    
    btn1.classList.toggle('active', currentPage === 1);
    btn2.classList.toggle('active', currentPage === 2);
    
    if (allProducts.length <= productsPerPage) {
        btn2.style.display = 'none';
    }
}

function setupSorting() {
    const sortSelect = document.querySelector('.sorting');
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            currentSortOrder = this.value;
            loadCollectionProducts(currentPage);
        });
    }
}

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('btn1').addEventListener('click', () => loadCollectionProducts(1));
    document.getElementById('btn2').addEventListener('click', () => loadCollectionProducts(2));
    document.getElementById('btn3').addEventListener('click', () => {
        if (currentPage === 1 && allProducts.length > productsPerPage) {
            loadCollectionProducts(2);
        }
    });
});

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
