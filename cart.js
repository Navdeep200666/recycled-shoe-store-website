function loadCart() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const container = document.getElementById('cartItemsContainer');
    
    if (cart.length === 0) {
        container.innerHTML = `
            <p class="text-center mt-4">Your cart is empty</p>
            <div class="cart-footer mt-auto">
                <div class="d-flex justify-content-between mb-3">
                    <div class="product-name">Subtotal:</div>
                    <div class="price">$0.00</div>
                </div>
                <div class="cart-btn" onclick="window.location.href='viewcart.html'">VIEW CART</div>
                <div class="cart-btn">CHECKOUT</div>
            </div>
        `;
        return;
    }
    
    let subtotal = 0;
    let html = '';
    
    cart.forEach((item, index) => {
        const itemTotal = parseFloat(item.price) * item.quantity;
        subtotal += itemTotal;
        
        html += `
            <div class="cart-item d-flex align-items-center">
                <img src="${item.image}" class="me-3">
                <div class="flex-grow-1">
                    <div class="product-name">${item.title}</div>
                    <div class="qty-box">
                        <button onclick="updateQuantity(${index}, -1)">-</button>
                        <input value="${item.quantity}" readonly>
                        <button onclick="updateQuantity(${index}, 1)">+</button>
                    </div>
                </div>
                <div class="text-end ms-3">
                    <div class="remove-btn mb-2" onclick="removeItem(${index})">×</div>
                    <div class="price">$${itemTotal.toFixed(2)}</div>
                </div>
            </div>
        `;
    });
    
    html += `
        <div class="cart-footer mt-auto">
            <div class="d-flex justify-content-between mb-3">
                <div class="product-name">Subtotal:</div>
                <div class="price">$${subtotal.toFixed(2)}</div>
            </div>
            <div class="cart-btn" onclick="window.location.href='viewcart.html'">VIEW CART</div>
            <div class="cart-btn">CHECKOUT</div>
        </div>
    `;
    
    container.innerHTML = html;
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalQty = cart.reduce((sum, item) => sum + item.quantity, 0);
    const countEl = document.getElementById('cartCount');
    const countMobileEl = document.getElementById('cartCountMobile');
    if (countEl) countEl.textContent = totalQty;
    if (countMobileEl) countMobileEl.textContent = totalQty;
}

function updateQuantity(index, change) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart[index].quantity += change;
    if (cart[index].quantity < 1) cart[index].quantity = 1;
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

function removeItem(index) {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
    updateCartCount();
}

function initCart() {
    updateCartCount();
    
    const cartIcon = document.getElementById('cartIcon');
    const cartIconMobile = document.getElementById('cartIconMobile');
    const cartSidebarEl = document.getElementById('cartSidebar');
    
    if (cartSidebarEl) {
        const cartSidebar = new bootstrap.Offcanvas(cartSidebarEl);
        
        if (cartIcon) {
            cartIcon.addEventListener('click', function(e) {
                e.preventDefault();
                loadCart();
                cartSidebar.show();
            });
        }
        
        if (cartIconMobile) {
            cartIconMobile.addEventListener('click', function(e) {
                e.preventDefault();
                loadCart();
                cartSidebar.show();
            });
        }
    }
}

document.addEventListener('DOMContentLoaded', initCart);
