// Product detail page functionality

// Get product data from URL parameters
function getProductFromURL() {
    const urlParams = new URLSearchParams(window.location.search);
    return {
        id: urlParams.get('id'),
        title: urlParams.get('title'),
        price: urlParams.get('price'),
        image: urlParams.get('image')
    };
}

// Load product details on page load
window.addEventListener('DOMContentLoaded', function() {
    const product = getProductFromURL();
    
    if (product.id && product.title && product.price && product.image) {
        // Update product details
        document.getElementById('productImage').src = decodeURIComponent(product.image);
        document.getElementById('productTitle').textContent = decodeURIComponent(product.title);
        document.getElementById('productPrice').innerHTML = `$${product.price} <span style="font-size: 18px; color: #979a9b;">&amp; Free Shopping</span>`;
    }
});

// Add to cart functionality
document.getElementById('addToCartBtn').addEventListener('click', function() {
    const product = getProductFromURL();
    const quantity = parseInt(document.querySelector('.qty-number').textContent);
    
    // Get existing cart from localStorage
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Check if product already exists in cart
    const existingProductIndex = cart.findIndex(item => item.id === product.id);
    
    if (existingProductIndex > -1) {
        // Update quantity if product exists
        cart[existingProductIndex].quantity += quantity;
    } else {
        // Add new product to cart
        cart.push({
            id: product.id,
            title: decodeURIComponent(product.title),
            price: product.price,
            image: decodeURIComponent(product.image),
            quantity: quantity
        });
    }
    
    // Save cart to localStorage
    localStorage.setItem('cart', JSON.stringify(cart));
    
    // Update cart count in navbar
    if (typeof updateCartCount === 'function') {
        updateCartCount();
    }
});

// Quantity selector functionality
document.querySelectorAll('.qty-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        const qtyNumber = document.querySelector('.qty-number');
        let currentQty = parseInt(qtyNumber.textContent);
        
        if (this.textContent === '+') {
            currentQty++;
        } else if (this.textContent === '-' && currentQty > 1) {
            currentQty--;
        }
        
        qtyNumber.textContent = currentQty;
    });
});


