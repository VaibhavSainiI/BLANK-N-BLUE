// Product Data
const products = [
    {
        id: 1,
        name: "Midnight Hoodie",
        price: 2999,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=400&h=500&fit=crop",
        description: "Premium black hoodie with subtle blue accents",
        featured: true,
        new: true
    },
    {
        id: 2,
        name: "Neon Dreams Tee",
        price: 1499,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=500&fit=crop",
        description: "Electric blue graphic tee with glow-in-the-dark print",
        featured: true,
        new: false
    },
    {
        id: 3,
        name: "Urban Explorer Jacket",
        price: 4999,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=500&fit=crop",
        description: "Technical jacket with reflective details",
        featured: false,
        new: true
    },
    {
        id: 4,
        name: "Cyber Snapback",
        price: 899,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=400&h=500&fit=crop",
        description: "Structured cap with holographic logo",
        featured: true,
        new: false
    },
    {
        id: 5,
        name: "Future Chain",
        price: 1999,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&h=500&fit=crop",
        description: "Stainless steel chain with LED pendant",
        featured: false,
        new: true
    },
    {
        id: 6,
        name: "Matrix Backpack",
        price: 3499,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop",
        description: "Tech-forward backpack with USB charging port",
        featured: true,
        new: false
    },
    {
        id: 7,
        name: "Glow Serum",
        price: 799,
        category: "grooming",
        image: "https://images.unsplash.com/photo-1556229174-f6803c3ac364?w=400&h=500&fit=crop",
        description: "Hydrating face serum with blue light protection",
        featured: false,
        new: true
    },
    {
        id: 8,
        name: "Night Cologne",
        price: 1299,
        category: "grooming",
        image: "https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=400&h=500&fit=crop",
        description: "Signature scent with notes of bergamot and cedar",
        featured: true,
        new: false
    },
    {
        id: 9,
        name: "Custom Logo Print",
        price: 299,
        category: "dtf",
        image: "https://images.unsplash.com/photo-1503602642458-232111445657?w=400&h=500&fit=crop",
        description: "High-quality DTF printing service per design",
        featured: false,
        new: true
    },
    {
        id: 10,
        name: "Holographic Transfer",
        price: 499,
        category: "dtf",
        image: "https://images.unsplash.com/photo-1558618666-4dde96be1e9c?w=400&h=500&fit=crop",
        description: "Premium holographic DTF print application",
        featured: true,
        new: false
    },
    {
        id: 11,
        name: "Shadow Joggers",
        price: 2499,
        category: "clothing",
        image: "https://images.unsplash.com/photo-1506629905720-cf08f5d84cd4?w=400&h=500&fit=crop",
        description: "Tapered joggers with reflective side stripes",
        featured: false,
        new: true
    },
    {
        id: 12,
        name: "Electric Slides",
        price: 1799,
        category: "accessories",
        image: "https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=400&h=500&fit=crop",
        description: "Comfortable slides with LED sole lighting",
        featured: true,
        new: false
    }
];

// Product Display Functions
function createProductCard(product) {
    const isNew = product.new ? '<span class="product-badge new">NEW</span>' : '';
    const isFeatured = product.featured ? '<span class="product-badge featured">FEATURED</span>' : '';
    
    return `
        <div class="product-card" data-category="${product.category}" data-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <div class="product-overlay">
                    <button class="product-btn quick-view" data-id="${product.id}">
                        <i class="fas fa-eye"></i>
                        Quick View
                    </button>
                    <button class="product-btn add-to-cart" data-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i>
                        Add to Cart
                    </button>
                </div>
                <div class="product-badges">
                    ${isNew}
                    ${isFeatured}
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-price">₹${product.price.toLocaleString()}</div>
                <div class="product-rating">
                    <div class="stars">
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                        <i class="fas fa-star"></i>
                    </div>
                    <span class="rating-text">(${Math.floor(Math.random() * 50) + 10} reviews)</span>
                </div>
            </div>
        </div>
    `;
}

function renderProducts(productsToRender = products) {
    const grid = document.getElementById('products-grid');
    if (!grid) return;
    
    grid.innerHTML = productsToRender.map(product => createProductCard(product)).join('');
    
    // Add scroll reveal animations
    const productCards = grid.querySelectorAll('.product-card');
    productCards.forEach((card, index) => {
        card.classList.add('scroll-reveal');
        card.style.animationDelay = `${index * 0.1}s`;
    });
    
    // Observe for scroll animations
    observeElements();
}

function filterProducts(category) {
    const filteredProducts = category === 'all' 
        ? products 
        : products.filter(product => product.category === category);
    
    renderProducts(filteredProducts);
    
    // Update active filter button
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[data-filter="${category}"]`).classList.add('active');
}

function searchProducts(query) {
    if (!query.trim()) {
        renderProducts(products);
        return;
    }
    
    const searchResults = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase()) ||
        product.category.toLowerCase().includes(query.toLowerCase())
    );
    
    renderProducts(searchResults);
}

// Shopping Cart Functions
let cart = JSON.parse(localStorage.getItem('blacknblue_cart')) || [];

function addToCart(productId) {
    const product = products.find(p => p.id === parseInt(productId));
    if (!product) return;
    
    const existingItem = cart.find(item => item.id === product.id);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    updateCartUI();
    saveCart();
    showCartAnimation();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== parseInt(productId));
    updateCartUI();
    saveCart();
}

function updateQuantity(productId, quantity) {
    const item = cart.find(item => item.id === parseInt(productId));
    if (item) {
        item.quantity = Math.max(0, quantity);
        if (item.quantity === 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
            saveCart();
        }
    }
}

function updateCartUI() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.getElementById('cart-items');
    const cartTotal = document.getElementById('cart-total');
    
    if (!cartCount || !cartItems || !cartTotal) return;
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    cartCount.style.display = totalItems > 0 ? 'block' : 'none';
    
    // Update cart items
    if (cart.length === 0) {
        cartItems.innerHTML = `
            <div class="cart-empty">
                <i class="fas fa-shopping-bag"></i>
                <p>Your cart is empty</p>
                <button class="btn btn-primary" onclick="closeCart()">Start Shopping</button>
            </div>
        `;
    } else {
        cartItems.innerHTML = cart.map(item => `
            <div class="cart-item" data-id="${item.id}">
                <div class="cart-item-image">
                    <img src="${item.image}" alt="${item.name}">
                </div>
                <div class="cart-item-info">
                    <h4>${item.name}</h4>
                    <p>₹${item.price.toLocaleString()}</p>
                    <div class="quantity-controls">
                        <button onclick="updateQuantity(${item.id}, ${item.quantity - 1})">-</button>
                        <span>${item.quantity}</span>
                        <button onclick="updateQuantity(${item.id}, ${item.quantity + 1})">+</button>
                    </div>
                </div>
                <button class="cart-item-remove" onclick="removeFromCart(${item.id})">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `).join('');
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = total.toLocaleString();
}

function saveCart() {
    localStorage.setItem('blacknblue_cart', JSON.stringify(cart));
}

function showCartAnimation() {
    // Add a subtle animation to show item was added
    const cartBtn = document.getElementById('cart-btn');
    if (cartBtn) {
        cartBtn.classList.add('animate-pulse');
        setTimeout(() => {
            cartBtn.classList.remove('animate-pulse');
        }, 600);
    }
}

// Quick View Modal Functions
function showQuickView(productId) {
    const product = products.find(p => p.id === parseInt(productId));
    if (!product) return;
    
    // Create modal if it doesn't exist
    let modal = document.getElementById('quick-view-modal');
    if (!modal) {
        modal = document.createElement('div');
        modal.id = 'quick-view-modal';
        modal.className = 'quick-view-modal';
        document.body.appendChild(modal);
    }
    
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeQuickView()"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="closeQuickView()">
                <i class="fas fa-times"></i>
            </button>
            <div class="modal-product">
                <div class="modal-image">
                    <img src="${product.image}" alt="${product.name}">
                </div>
                <div class="modal-info">
                    <h2>${product.name}</h2>
                    <p class="modal-price">₹${product.price.toLocaleString()}</p>
                    <p class="modal-description">${product.description}</p>
                    <div class="modal-actions">
                        <button class="btn btn-primary" onclick="addToCart(${product.id}); closeQuickView();">
                            <i class="fas fa-shopping-cart"></i>
                            Add to Cart
                        </button>
                        <button class="btn btn-secondary" onclick="closeQuickView()">
                            Close
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    modal.style.display = 'flex';
    setTimeout(() => modal.classList.add('open'), 10);
}

function closeQuickView() {
    const modal = document.getElementById('quick-view-modal');
    if (modal) {
        modal.classList.remove('open');
        setTimeout(() => {
            modal.style.display = 'none';
        }, 300);
    }
}

// Search Functions
function handleSearch() {
    const searchInput = document.getElementById('search-input');
    const searchResults = document.getElementById('search-results');
    
    if (!searchInput || !searchResults) return;
    
    const query = searchInput.value.trim();
    
    if (query.length === 0) {
        searchResults.innerHTML = '';
        return;
    }
    
    const results = products.filter(product => 
        product.name.toLowerCase().includes(query.toLowerCase()) ||
        product.description.toLowerCase().includes(query.toLowerCase())
    ).slice(0, 5); // Limit to 5 results
    
    if (results.length === 0) {
        searchResults.innerHTML = '<div class="search-no-results">No products found</div>';
        return;
    }
    
    searchResults.innerHTML = results.map(product => `
        <div class="search-result-item" onclick="selectSearchResult(${product.id})">
            <img src="${product.image}" alt="${product.name}">
            <div class="search-result-info">
                <h4>${product.name}</h4>
                <p>₹${product.price.toLocaleString()}</p>
            </div>
        </div>
    `).join('');
}

function selectSearchResult(productId) {
    showQuickView(productId);
    closeSearch();
}

function openSearch() {
    const searchOverlay = document.getElementById('search-overlay');
    if (searchOverlay) {
        searchOverlay.classList.add('open');
        setTimeout(() => {
            document.getElementById('search-input')?.focus();
        }, 100);
    }
}

function closeSearch() {
    const searchOverlay = document.getElementById('search-overlay');
    if (searchOverlay) {
        searchOverlay.classList.remove('open');
        document.getElementById('search-input').value = '';
        document.getElementById('search-results').innerHTML = '';
    }
}

function openCart() {
    document.getElementById('cart-sidebar')?.classList.add('open');
}

function closeCart() {
    document.getElementById('cart-sidebar')?.classList.remove('open');
}

// Initialize Products
document.addEventListener('DOMContentLoaded', function() {
    // Render initial products
    renderProducts();
    
    // Update cart UI
    updateCartUI();
    
    // Setup filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', function() {
            const filter = this.dataset.filter;
            filterProducts(filter);
        });
    });
    
    // Setup product interactions
    document.addEventListener('click', function(e) {
        if (e.target.closest('.add-to-cart')) {
            const productId = e.target.closest('.add-to-cart').dataset.id;
            addToCart(productId);
        }
        
        if (e.target.closest('.quick-view')) {
            const productId = e.target.closest('.quick-view').dataset.id;
            showQuickView(productId);
        }
    });
    
    // Setup search
    const searchInput = document.getElementById('search-input');
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
        searchInput.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeSearch();
            }
        });
    }
    
    // Setup cart and search buttons
    document.getElementById('search-btn')?.addEventListener('click', openSearch);
    document.getElementById('cart-btn')?.addEventListener('click', openCart);
    document.getElementById('cart-close')?.addEventListener('click', closeCart);
    document.getElementById('search-close')?.addEventListener('click', closeSearch);
});

// Export functions for global use
window.addToCart = addToCart;
window.removeFromCart = removeFromCart;
window.updateQuantity = updateQuantity;
window.showQuickView = showQuickView;
window.closeQuickView = closeQuickView;
window.selectSearchResult = selectSearchResult;
window.openSearch = openSearch;
window.closeSearch = closeSearch;
window.openCart = openCart;
window.closeCart = closeCart;