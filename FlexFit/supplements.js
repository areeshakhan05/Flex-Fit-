// supplements.js
document.addEventListener('DOMContentLoaded', function() {
    // Supplements Data
    const supplements = [
        {
            id: 1,
            name: "Whey Protein Isolate",
            category: "Protein",
            description: "Ultra-pure 90% protein isolate. Low in carbs and fat, perfect for lean muscle growth.",
            price: 59.99,
            image: "https://images.unsplash.com/photo-1693996046865-19217d179161?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            serving: "30 servings",
            rating: 4.9,
            badge: "Best Seller"
        },
        {
            id: 2,
            name: "Pre-Workout Energizer",
            category: "Pre-Workout",
            description: "Maximum energy and focus. With beta-alanine and caffeine for intense workouts.",
            price: 44.99,
            image: "https://images.unsplash.com/photo-1593095948071-474c5cc2989d?auto=format&fit=crop&w=1470&q=80",
            serving: "40 servings",
            rating: 4.8,
            badge: "New"
        },
        {
            id: 3,
            name: "BCAA Recovery",
            category: "Recovery",
            description: "2:1:1 ratio BCAAs to reduce muscle soreness and accelerate recovery.",
            price: 34.99,
            image: "https://images.unsplash.com/photo-1709976142774-ce1ef41a8378?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            serving: "30 servings",
            rating: 4.7,
            badge: ""
        },
        {
            id: 4,
            name: "Creatine Monohydrate",
            category: "Strength",
            description: "Pure creatine monohydrate. Increase strength, power, and muscle mass.",
            price: 24.99,
            image: "https://images.unsplash.com/photo-1693996046514-0406d0773a7d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            serving: "100 servings",
            rating: 4.9,
            badge: "Essential"
        },
        {
            id: 5,
            name: "Multivitamin Complex",
            category: "Health",
            description: "Complete vitamin and mineral formula for overall health and immunity.",
            price: 29.99,
            image: "https://plus.unsplash.com/premium_photo-1690115970322-44bce1f09488?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            serving: "60 capsules",
            rating: 4.6,
            badge: ""
        },
        {
            id: 6,
            name: "Casein Protein",
            category: "Protein",
            description: "Slow-digesting protein for sustained amino acid release overnight.",
            price: 54.99,
            image: "https://images.unsplash.com/photo-1693996045899-7cf0ac0229c7?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            serving: "28 servings",
            rating: 4.7,
            badge: "Night"
        },
        {
            id: 7,
            name: "Fat Burner Complex",
            category: "Weight Loss",
            description: "Thermogenic formula to support fat loss and metabolism.",
            price: 49.99,
            image: "https://plus.unsplash.com/premium_photo-1678313630093-5d31ee6bfcb6?q=80&w=1528&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            serving: "90 capsules",
            rating: 4.5,
            badge: "Hot"
        },
        {
            id: 8,
            name: "Glutamine Recovery",
            category: "Recovery",
            description: "Reduce muscle breakdown and improve immune function post-workout.",
            price: 27.99,
            image: "https://plus.unsplash.com/premium_photo-1690534068702-01ae6252016c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            serving: "50 servings",
            rating: 4.6,
            badge: ""
        }
    ];

    // Shopping Cart
    let supplementCart = JSON.parse(localStorage.getItem('supplementCart')) || [];

    // Initialize
    renderSupplements();
    updateCartDisplay();
    setupEventListeners();

    function renderSupplements() {
        const grid = document.getElementById('supplementsGrid');
        if (!grid) return;

        grid.innerHTML = supplements.map(supplement => `
            <div class="class-card animate-on-scroll">
                <div class="class-card-inner">
                    <div class="class-image">
                        <img src="${supplement.image}" alt="${supplement.name}">
                        ${supplement.badge ? `<div class="class-badge">${supplement.badge}</div>` : ''}
                    </div>
                    <div class="class-content">
                        <div class="class-header">
                            <span class="class-category">${supplement.category}</span>
                            <span class="class-duration">${supplement.serving}</span>
                        </div>
                        <h3 class="class-title">${supplement.name}</h3>
                        <p class="class-description">${supplement.description}</p>
                        <div class="class-footer">
                            <div class="trainer-badge badge-pro">
                                <i class="fas fa-star"></i> ${supplement.rating}/5
                            </div>
                            <div class="class-price">$${supplement.price.toFixed(2)}</div>
                        </div>
                        <button class="btn btn-primary btn-sm add-to-cart" data-id="${supplement.id}" style="width: 100%; margin-top: 10px;">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function setupEventListeners() {
        // Add to Cart buttons
        document.addEventListener('click', function(e) {
            if (e.target.closest('.add-to-cart')) {
                const button = e.target.closest('.add-to-cart');
                const id = parseInt(button.getAttribute('data-id'));
                addToCart(id);
            }
        });

        // Payment method toggle
        const paymentRadios = document.querySelectorAll('input[name="paymentMethod"]');
        const cardDetails = document.getElementById('cardDetails');
        
        paymentRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                cardDetails.style.display = this.value === 'card' ? 'block' : 'none';
            });
        });

        // Clear Cart
        const clearCartBtn = document.getElementById('clearCart');
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', clearCart);
        }

        // Order Again
        const orderAgainBtn = document.getElementById('orderAgain');
        if (orderAgainBtn) {
            orderAgainBtn.addEventListener('click', function() {
                const orderSuccess = document.getElementById('supplementOrderSuccess');
                orderSuccess.classList.remove('active');
                clearCart();
            });
        }

        // Form Submission
        const orderForm = document.getElementById('supplementOrderForm');
        if (orderForm) {
            orderForm.addEventListener('submit', submitOrder);
        }

        // Checkout from modal
        const checkoutModalBtn = document.getElementById('checkoutModal');
        if (checkoutModalBtn) {
            checkoutModalBtn.addEventListener('click', function() {
                const cartModal = document.getElementById('cartModal');
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                // Scroll to order form
                const orderSection = document.getElementById('order');
                if (orderSection) {
                    orderSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }

        // Continue Shopping
        const continueShoppingBtn = document.getElementById('continueShopping');
        if (continueShoppingBtn) {
            continueShoppingBtn.addEventListener('click', function() {
                const cartModal = document.getElementById('cartModal');
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }

        // Close Cart Modal
        const closeCartModalBtn = document.getElementById('closeCartModal');
        if (closeCartModalBtn) {
            closeCartModalBtn.addEventListener('click', function() {
                const cartModal = document.getElementById('cartModal');
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }

        // Cart icon in header (if exists)
        const cartIcon = document.querySelector('.cart-icon');
        if (cartIcon) {
            cartIcon.addEventListener('click', showCartModal);
        }
    }

    function addToCart(id) {
        const supplement = supplements.find(s => s.id === id);
        if (!supplement) return;

        // Check if already in cart
        const existingItem = supplementCart.find(item => item.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            supplementCart.push({
                id: supplement.id,
                name: supplement.name,
                price: supplement.price,
                quantity: 1,
                image: supplement.image
            });
        }

        saveCart();
        updateCartDisplay();
        showNotification(`Added ${supplement.name} to cart`, 'success');
    }

    function updateCartDisplay() {
        const cartContainer = document.getElementById('supplementCart');
        const cartEmpty = document.getElementById('cartEmpty');
        const totalElement = document.getElementById('supplementTotal');
        const modalCartContainer = document.getElementById('cartItemsModal');
        
        if (!cartContainer) return;

        if (supplementCart.length === 0) {
            if (cartEmpty) cartEmpty.style.display = 'block';
            cartContainer.innerHTML = '';
            if (totalElement) totalElement.textContent = '$0.00';
            if (modalCartContainer) modalCartContainer.innerHTML = '<p>Cart is empty</p>';
            return;
        }

        // Hide empty message
        if (cartEmpty) cartEmpty.style.display = 'none';

        // Calculate total
        let total = 0;
        let cartHTML = '';
        let modalHTML = '';

        supplementCart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            total += itemTotal;

            cartHTML += `
                <div class="summary-item cart-item" data-id="${item.id}">
                    <div class="cart-item-info">
                        <strong>${item.name}</strong>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn cart-decrease" data-id="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn cart-increase" data-id="${item.id}">+</button>
                        </div>
                    </div>
                    <span>$${itemTotal.toFixed(2)}</span>
                </div>
            `;

            modalHTML += `
                <div class="cart-item-modal" data-id="${item.id}">
                    <strong>${item.name}</strong>
                    <div class="cart-item-modal-controls">
                        <span>$${item.price.toFixed(2)} × ${item.quantity} = $${itemTotal.toFixed(2)}</span>
                        <button class="btn btn-sm btn-outline remove-item" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
        });

        // Add shipping
        const shipping = total >= 75 ? 0 : 9.99;
        total += shipping;

        cartHTML += `
            <div class="summary-item">
                <span>Shipping</span>
                <span>${shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
        `;

        // Add discount if applicable
        let discount = 0;
        if (total >= 100) {
            discount = total * 0.1; // 10% discount for orders over $100
            cartHTML += `
                <div class="summary-item" style="color: #38b000;">
                    <span>10% Discount (Over $100)</span>
                    <span>-$${discount.toFixed(2)}</span>
                </div>
            `;
            total -= discount;
        }

        cartContainer.innerHTML = cartHTML;
        if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
        if (modalCartContainer) modalCartContainer.innerHTML = modalHTML || '<p>Cart is empty</p>';

        // Add event listeners for quantity controls
        document.querySelectorAll('.cart-decrease').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                updateQuantity(id, -1);
            });
        });

        document.querySelectorAll('.cart-increase').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                updateQuantity(id, 1);
            });
        });

        document.querySelectorAll('.remove-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                removeFromCart(id);
            });
        });
    }

    function updateQuantity(id, change) {
        const item = supplementCart.find(item => item.id === id);
        if (!item) return;

        item.quantity += change;
        
        if (item.quantity < 1) {
            removeFromCart(id);
        } else {
            saveCart();
            updateCartDisplay();
        }
    }

    function removeFromCart(id) {
        supplementCart = supplementCart.filter(item => item.id !== id);
        saveCart();
        updateCartDisplay();
        showNotification('Item removed from cart', 'info');
    }

    function clearCart() {
        supplementCart = [];
        saveCart();
        updateCartDisplay();
        showNotification('Cart cleared', 'info');
    }

    function saveCart() {
        localStorage.setItem('supplementCart', JSON.stringify(supplementCart));
    }

    

    // function submitOrder(e) {
    //     e.preventDefault();
        
    //     if (supplementCart.length === 0) {
    //         showNotification('Your cart is empty', 'error');
    //         return;
    //     }

    //     // Get form values
    //     const name = document.getElementById('supplementName').value.trim();
    //     const email = document.getElementById('supplementEmail').value.trim();
    //     const phone = document.getElementById('supplementPhone').value.trim();
    //     const address = document.getElementById('supplementAddress').value.trim();
    //     const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    //     // Validate
    //     if (!name || !email || !address) {
    //         showNotification('Please fill in all required fields', 'error');
    //         return;
    //     }

    //     if (!validateEmail(email)) {
    //         showNotification('Please enter a valid email address', 'error');
    //         return;
    //     }

    //     // Show loading
    //     const submitBtn = document.getElementById('submitSupplementOrder');
    //     const originalText = submitBtn.innerHTML;
    //     submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    //     submitBtn.disabled = true;

    //     // Simulate API call
    //     setTimeout(() => {
    //         // Calculate total
    //         let total = 0;
    //         supplementCart.forEach(item => {
    //             total += item.price * item.quantity;
    //         });
    //         const shipping = total >= 75 ? 0 : 9.99;
    //         total += shipping;
    //         if (total >= 100) total *= 0.9;

    //         // Show success
    //         const orderSuccess = document.getElementById('supplementOrderSuccess');
    //         if (orderSuccess) {
    //             orderSuccess.classList.add('active');
    //         }

    //         // Create order data
    //         const orderData = {
    //             type: 'supplement',
    //             name,
    //             email,
    //             phone,
    //             address,
    //             paymentMethod,
    //             items: supplementCart,
    //             total: total.toFixed(2),
    //             orderDate: new Date().toISOString(),
    //             orderId: 'SUP-' + Date.now().toString().slice(-8)
    //         };

    //         // Save to localStorage for admin panel
    //         saveOrderToStorage(orderData);

    //         // Clear cart and form
    //         clearCart();
    //         e.target.reset();
    //         document.getElementById('cardDetails').style.display = 'none';

    //         // Reset button
    //         submitBtn.innerHTML = originalText;
    //         submitBtn.disabled = false;

    //         showNotification(`Order confirmed! Order ID: ${orderData.orderId}`, 'success');
    //     }, 1500);
    // }

// Update the submitOrder function in supplements.js - replace the fetch call with:
function submitOrder(e) {
    e.preventDefault();
    
    if (supplementCart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }

    // Get form values
    const name = document.getElementById('supplementName').value.trim();
    const email = document.getElementById('supplementEmail').value.trim();
    const phone = document.getElementById('supplementPhone').value.trim();
    const address = document.getElementById('supplementAddress').value.trim();
    const paymentMethod = document.querySelector('input[name="paymentMethod"]:checked').value;

    // Validate
    if (!name || !email || !address) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Calculate totals
    let subtotal = 0;
    supplementCart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    const shipping = subtotal >= 75 ? 0 : 9.99;
    let discount = 0;
    if (subtotal >= 100) {
        discount = subtotal * 0.1;
    }
    const total = subtotal + shipping - discount;

    // Prepare order data
    const orderData = {
        type: 'supplement',
        name: name,
        email: email,
        phone: phone,
        address: address,
        payment_method: paymentMethod,
        items: supplementCart,
        subtotal: subtotal.toFixed(2),
        shipping: shipping.toFixed(2),
        discount: discount.toFixed(2),
        total: total.toFixed(2)
    };

    // Show loading
    const submitBtn = document.getElementById('submitSupplementOrder');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;

    console.log('Sending order data:', orderData);

    // Send to backend - FIXED URL
    fetch('/api/order/supplement', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
    })
    .then(response => {
        console.log('Response status:', response.status, response.statusText);
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        return response.json();
    })
    .then(data => {
        console.log('Response data:', data);
        if (data.success) {
            // Show success
            const orderSuccess = document.getElementById('supplementOrderSuccess');
            if (orderSuccess) {
                orderSuccess.classList.add('active');
                orderSuccess.querySelector('h4').textContent = 'Order Confirmed!';
                orderSuccess.querySelector('p').innerHTML = `
                    Thank you, ${name}!<br>
                    Your supplement order has been placed.<br>
                    <strong>Order ID:</strong> ${data.order_id}<br>
                    <strong>Total:</strong> $${total.toFixed(2)}
                `;
            }
            
            // Clear cart and form
            clearCart();
            e.target.reset();
            document.getElementById('cardDetails').style.display = 'none';
            
            showNotification(`Order confirmed! Order ID: ${data.order_id}`, 'success');
        } else {
            showNotification(data.error || 'Order failed. Please try again.', 'error');
        }
    })
    .catch(error => {
        console.error('Order error:', error);
        showNotification('Server error. Please try again later.', 'error');
    })
    .finally(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
}















    function saveOrderToStorage(orderData) {
        // Save to localStorage with correct type
        let supplementOrders = JSON.parse(localStorage.getItem('supplementOrders')) || [];
        supplementOrders.push(orderData);
        localStorage.setItem('supplementOrders', JSON.stringify(supplementOrders));
        
        // Also save to combined orders for admin panel
        let allOrders = JSON.parse(localStorage.getItem('flexfitOrders')) || [];
        allOrders.push(orderData);
        localStorage.setItem('flexfitOrders', JSON.stringify(allOrders));
    }

    function showCartModal() {
        const cartModal = document.getElementById('cartModal');
        if (!cartModal) return;
        
        updateCartDisplay(); // Refresh cart display
        cartModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
    }

    // Helper functions
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showNotification(message, type = 'info') {
        // Reuse notification function from main script or create simple alert
        if (typeof showNotification === 'function') {
            window.showNotification(message, type);
        } else {
            alert(message);
        }
    }

    // Initialize scroll animations
    function checkScroll() {
        const elements = document.querySelectorAll('.animate-on-scroll');
        elements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            if (elementTop < window.innerHeight - 150) {
                element.classList.add('visible');
            }
        });
    }

    window.addEventListener('scroll', checkScroll);
    checkScroll();
});