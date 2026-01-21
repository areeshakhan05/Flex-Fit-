// equipment.js
document.addEventListener('DOMContentLoaded', function() {
    // Equipment Data
    const equipment = [
        {
            id: 1,
            name: "Adjustable Dumbbell Set",
            category: "Weights",
            description: "Space-saving adjustable dumbbells from 5-50 lbs each. Perfect for home gyms.",
            price: 399.99,
            image: "https://media.istockphoto.com/id/2167907001/photo/dumbbells-in-a-gym-top-view.jpg?s=2048x2048&w=is&k=20&c=ZATgjBjn9Ll-rYMF9vo76T3hMcRliaT6W_I05L7PzBA=",
            weight: "50 lbs max",
            rating: 4.9,
            badge: "Best Seller"
        },
        {
            id: 2,
            name: "Power Rack with Cable",
            category: "Strength",
            description: "Commercial power rack with lat pulldown and cable crossover attachments.",
            price: 1299.99,
            image: "https://plus.unsplash.com/premium_photo-1723899614031-65938585c39a?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            weight: "300 lbs capacity",
            rating: 4.8,
            badge: ""
            
        },
        {
            id: 3,
            name: "Adjustable Bench",
            category: "Benches",
            description: "Professional adjustable bench with 7 back positions and 3 seat positions.",
            price: 299.99,
            image: "https://images.unsplash.com/photo-1735647134600-fd2b75fba36d?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            weight: "600 lbs capacity",
            rating: 4.7,
            badge: ""
        },
        {
            id: 4,
            name: "Olympic Barbell Set",
            category: "Weights",
            description: "7ft Olympic barbell with 300 lbs of bumper plates. Great for powerlifting.",
            price: 599.99,
            image: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?auto=format&fit=crop&w=1470&q=80",
            weight: "300 lbs total",
            rating: 4.9,
            badge: "Premium"
        },
        {
            id: 5,
            name: "Treadmill Pro",
            category: "Cardio",
            description: "Folding treadmill with 12% incline, 12 mph speed, and heart rate monitoring.",
            price: 1499.99,
            image: "https://images.unsplash.com/photo-1652364653960-1c23c208ef43?q=80&w=880&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            weight: "300 lbs user",
            rating: 4.6,
            badge: "Cardio"
        },
        {
            id: 6,
            name: "Kettlebell Set",
            category: "Weights",
            description: "Set of 5 cast iron kettlebells (10, 15, 20, 25, 30 lbs) with rack.",
            price: 249.99,
            image: "https://plus.unsplash.com/premium_photo-1670505062610-b9041ebe603c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            weight: "30 lbs max",
            rating: 4.7,
            badge: "Set"
        },
        {
            id: 7,
            name: "Rowing Machine",
            category: "Cardio",
            description: "Magnetic resistance rower with 16 levels and performance tracking.",
            price: 899.99,
            image: "https://images.unsplash.com/photo-1763899992014-a935d3d20a53?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
            weight: "250 lbs user",
            rating: 4.8,
            badge: "Full Body"
        },
        {
            id: 8,
            name: "Resistance Band Set",
            category: "Accessories",
            description: "Set of 5 resistance bands with handles, door anchor, and exercise guide.",
            price: 49.99,
            image: "https://media.istockphoto.com/id/2014750552/photo/resistance-bands-at-the-gym.jpg?s=2048x2048&w=is&k=20&c=qbhDDOJYuZBMUcWbOIsCzencHi5MJi3Sk7E-S_zMEDE=",
            weight: "5-150 lbs",
            rating: 4.5,
            badge: "Portable"
        }
    ];

    // Shopping Cart
    let equipmentCart = JSON.parse(localStorage.getItem('equipmentCart')) || [];

    // Initialize
    renderEquipment();
    updateEquipmentCartDisplay();
    setupEquipmentEventListeners();

    function renderEquipment() {
        const grid = document.getElementById('equipmentGrid');
        if (!grid) return;

        grid.innerHTML = equipment.map(item => `
            <div class="class-card animate-on-scroll">
                <div class="class-card-inner">
                    <div class="class-image">
                        <img src="${item.image}" alt="${item.name}">
                        ${item.badge ? `<div class="class-badge">${item.badge}</div>` : ''}
                    </div>
                    <div class="class-content">
                        <div class="class-header">
                            <span class="class-category">${item.category}</span>
                            <span class="class-duration">${item.weight}</span>
                        </div>
                        <h3 class="class-title">${item.name}</h3>
                        <p class="class-description">${item.description}</p>
                        <div class="class-footer">
                            <div class="trainer-badge badge-elite">
                                <i class="fas fa-star"></i> ${item.rating}/5
                            </div>
                            <div class="class-price">$${item.price.toFixed(2)}</div>
                        </div>
                        <button class="btn btn-primary btn-sm add-to-equipment-cart" data-id="${item.id}" style="width: 100%; margin-top: 10px;">
                            <i class="fas fa-cart-plus"></i> Add to Cart
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    function setupEquipmentEventListeners() {
        // Add to Cart buttons
        document.addEventListener('click', function(e) {
            if (e.target.closest('.add-to-equipment-cart')) {
                const button = e.target.closest('.add-to-equipment-cart');
                const id = parseInt(button.getAttribute('data-id'));
                addToEquipmentCart(id);
            }
        });

        // Payment method toggle
        const paymentRadios = document.querySelectorAll('input[name="equipmentPayment"]');
        const cardDetails = document.getElementById('equipmentCardDetails');
        
        paymentRadios.forEach(radio => {
            radio.addEventListener('change', function() {
                cardDetails.style.display = this.value === 'card' ? 'block' : 'none';
            });
        });

        // Clear Cart
        const clearCartBtn = document.getElementById('clearEquipmentCart');
        if (clearCartBtn) {
            clearCartBtn.addEventListener('click', clearEquipmentCart);
        }

        // Order Again
        const orderAgainBtn = document.getElementById('equipmentOrderAgain');
        if (orderAgainBtn) {
            orderAgainBtn.addEventListener('click', function() {
                const orderSuccess = document.getElementById('equipmentOrderSuccess');
                orderSuccess.classList.remove('active');
                clearEquipmentCart();
            });
        }

        // Form Submission
        const orderForm = document.getElementById('equipmentOrderForm');
        if (orderForm) {
            orderForm.addEventListener('submit', submitEquipmentOrder);
        }

        // Checkout from modal
        const checkoutModalBtn = document.getElementById('checkoutEquipmentModal');
        if (checkoutModalBtn) {
            checkoutModalBtn.addEventListener('click', function() {
                const cartModal = document.getElementById('equipmentCartModal');
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
                
                // Scroll to order form
                const orderSection = document.getElementById('orderEquipment');
                if (orderSection) {
                    orderSection.scrollIntoView({ behavior: 'smooth' });
                }
            });
        }

        // Continue Shopping
        const continueShoppingBtn = document.getElementById('continueEquipmentShopping');
        if (continueShoppingBtn) {
            continueShoppingBtn.addEventListener('click', function() {
                const cartModal = document.getElementById('equipmentCartModal');
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }

        // Close Cart Modal
        const closeCartModalBtn = document.getElementById('closeEquipmentCartModal');
        if (closeCartModalBtn) {
            closeCartModalBtn.addEventListener('click', function() {
                const cartModal = document.getElementById('equipmentCartModal');
                cartModal.style.display = 'none';
                document.body.style.overflow = 'auto';
            });
        }

        // Set minimum delivery date to tomorrow
        const deliveryDateInput = document.getElementById('deliveryDate');
        if (deliveryDateInput) {
            const tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            deliveryDateInput.min = tomorrow.toISOString().split('T')[0];
            
            // Set default to 3 days from now
            const defaultDate = new Date();
            defaultDate.setDate(defaultDate.getDate() + 3);
            deliveryDateInput.value = defaultDate.toISOString().split('T')[0];
        }

        // Assembly option price adjustment
        const assemblySelect = document.getElementById('assemblyOption');
        if (assemblySelect) {
            assemblySelect.addEventListener('change', updateEquipmentTotal);
        }
    }

    function addToEquipmentCart(id) {
        const item = equipment.find(e => e.id === id);
        if (!item) return;

        // Check if already in cart
        const existingItem = equipmentCart.find(cartItem => cartItem.id === id);
        
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            equipmentCart.push({
                id: item.id,
                name: item.name,
                price: item.price,
                quantity: 1,
                image: item.image,
                assembly: 'free' // Default assembly option
            });
        }

        saveEquipmentCart();
        updateEquipmentCartDisplay();
        showNotification(`Added ${item.name} to cart`, 'success');
    }

    function updateEquipmentCartDisplay() {
        const cartContainer = document.getElementById('equipmentCart');
        const cartEmpty = document.getElementById('equipmentCartEmpty');
        const totalElement = document.getElementById('equipmentTotal');
        const modalCartContainer = document.getElementById('equipmentCartItemsModal');
        
        if (!cartContainer) return;

        if (equipmentCart.length === 0) {
            if (cartEmpty) cartEmpty.style.display = 'block';
            cartContainer.innerHTML = '';
            if (totalElement) totalElement.textContent = '$0.00';
            if (modalCartContainer) modalCartContainer.innerHTML = '<p>Cart is empty</p>';
            return;
        }

        // Hide empty message
        if (cartEmpty) cartEmpty.style.display = 'none';

        // Calculate total
        let subtotal = 0;
        let cartHTML = '';
        let modalHTML = '';

        equipmentCart.forEach(item => {
            const itemTotal = item.price * item.quantity;
            subtotal += itemTotal;

            cartHTML += `
                <div class="summary-item cart-item" data-id="${item.id}">
                    <div class="cart-item-info">
                        <strong>${item.name}</strong>
                        <div class="cart-item-quantity">
                            <button class="quantity-btn cart-decrease-equipment" data-id="${item.id}">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn cart-increase-equipment" data-id="${item.id}">+</button>
                        </div>
                    </div>
                    <span>$${itemTotal.toFixed(2)}</span>
                </div>
            `;

            modalHTML += `
                <div class="cart-item-modal" data-id="${item.id}" style="margin-bottom: 15px; padding-bottom: 15px; border-bottom: 1px solid #eee;">
                    <strong>${item.name}</strong>
                    <div class="cart-item-modal-controls">
                        <span>$${item.price.toFixed(2)} × ${item.quantity} = $${itemTotal.toFixed(2)}</span>
                        <button class="btn btn-sm btn-outline remove-equipment-item" data-id="${item.id}">Remove</button>
                    </div>
                </div>
            `;
        });

        // Add shipping
        let shipping = subtotal >= 500 ? 0 : 49.99;
        
        // Assembly discount
        const assemblySelect = document.getElementById('assemblyOption');
        let assemblyDiscount = 0;
        if (assemblySelect && assemblySelect.value === 'self') {
            assemblyDiscount = subtotal * 0.1; // 10% discount for self-assembly
        }

        let total = subtotal + shipping - assemblyDiscount;

        cartHTML += `
            <div class="summary-item">
                <span>Shipping & Delivery</span>
                <span>${shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
            </div>
        `;

        if (assemblyDiscount > 0) {
            cartHTML += `
                <div class="summary-item" style="color: #38b000;">
                    <span>10% Self-Assembly Discount</span>
                    <span>-$${assemblyDiscount.toFixed(2)}</span>
                </div>
            `;
        }

        cartContainer.innerHTML = cartHTML;
        if (totalElement) totalElement.textContent = `$${total.toFixed(2)}`;
        if (modalCartContainer) modalCartContainer.innerHTML = modalHTML || '<p>Cart is empty</p>';

        // Add event listeners for quantity controls
        document.querySelectorAll('.cart-decrease-equipment').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                updateEquipmentQuantity(id, -1);
            });
        });

        document.querySelectorAll('.cart-increase-equipment').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                updateEquipmentQuantity(id, 1);
            });
        });

        document.querySelectorAll('.remove-equipment-item').forEach(btn => {
            btn.addEventListener('click', function() {
                const id = parseInt(this.getAttribute('data-id'));
                removeFromEquipmentCart(id);
            });
        });
    }

    function updateEquipmentQuantity(id, change) {
        const item = equipmentCart.find(item => item.id === id);
        if (!item) return;

        item.quantity += change;
        
        if (item.quantity < 1) {
            removeFromEquipmentCart(id);
        } else {
            saveEquipmentCart();
            updateEquipmentCartDisplay();
        }
    }

    function updateEquipmentTotal() {
        updateEquipmentCartDisplay();
    }

    function removeFromEquipmentCart(id) {
        equipmentCart = equipmentCart.filter(item => item.id !== id);
        saveEquipmentCart();
        updateEquipmentCartDisplay();
        showNotification('Item removed from cart', 'info');
    }

    function clearEquipmentCart() {
        equipmentCart = [];
        saveEquipmentCart();
        updateEquipmentCartDisplay();
        showNotification('Cart cleared', 'info');
    }

    function saveEquipmentCart() {
        localStorage.setItem('equipmentCart', JSON.stringify(equipmentCart));
    }

    // function submitEquipmentOrder(e) {
    //     e.preventDefault();
        
    //     if (equipmentCart.length === 0) {
    //         showNotification('Your cart is empty', 'error');
    //         return;
    //     }

    //     // Get form values
    //     const name = document.getElementById('equipmentName').value.trim();
    //     const email = document.getElementById('equipmentEmail').value.trim();
    //     const phone = document.getElementById('equipmentPhone').value.trim();
    //     const address = document.getElementById('equipmentAddress').value.trim();
    //     const deliveryDate = document.getElementById('deliveryDate').value;
    //     const assemblyOption = document.getElementById('assemblyOption').value;
    //     const paymentMethod = document.querySelector('input[name="equipmentPayment"]:checked').value;

    //     // Validate
    //     if (!name || !email || !phone || !address || !deliveryDate) {
    //         showNotification('Please fill in all required fields', 'error');
    //         return;
    //     }

    //     if (!validateEmail(email)) {
    //         showNotification('Please enter a valid email address', 'error');
    //         return;
    //     }

    //     // Show loading
    //     const submitBtn = document.getElementById('submitEquipmentOrder');
    //     const originalText = submitBtn.innerHTML;
    //     submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    //     submitBtn.disabled = true;

    //     // Simulate API call
    //     setTimeout(() => {
    //         // Calculate total
    //         let subtotal = 0;
    //         equipmentCart.forEach(item => {
    //             subtotal += item.price * item.quantity;
    //         });
            
    //         let shipping = subtotal >= 500 ? 0 : 49.99;
    //         let assemblyDiscount = assemblyOption === 'self' ? subtotal * 0.1 : 0;
    //         let total = subtotal + shipping - assemblyDiscount;

    //         // Show success
    //         const orderSuccess = document.getElementById('equipmentOrderSuccess');
    //         if (orderSuccess) {
    //             orderSuccess.classList.add('active');
    //         }

    //         // Create order data
    //         const orderData = {
    //             type: 'equipment',
    //             name,
    //             email,
    //             phone,
    //             address,
    //             deliveryDate,
    //             assemblyOption,
    //             paymentMethod,
    //             items: equipmentCart,
    //             subtotal: subtotal.toFixed(2),
    //             shipping: shipping.toFixed(2),
    //             discount: assemblyDiscount.toFixed(2),
    //             total: total.toFixed(2),
    //             orderDate: new Date().toISOString(),
    //             orderId: 'EQP-' + Date.now().toString().slice(-8)
    //         };

    //         // Save to localStorage for admin panel
    //         saveEquipmentOrderToStorage(orderData);

    //         // Clear cart and form
    //         clearEquipmentCart();
    //         e.target.reset();
    //         document.getElementById('equipmentCardDetails').style.display = 'none';

    //         // Reset button
    //         submitBtn.innerHTML = originalText;
    //         submitBtn.disabled = false;

    //         showNotification(`Order confirmed! Order ID: ${orderData.orderId}`, 'success');
    //     }, 1500);
    // }


function submitEquipmentOrder(e) {
    e.preventDefault();
    
    if (equipmentCart.length === 0) {
        showNotification('Your cart is empty', 'error');
        return;
    }

    // Get form values
    const name = document.getElementById('equipmentName').value.trim();
    const email = document.getElementById('equipmentEmail').value.trim();
    const phone = document.getElementById('equipmentPhone').value.trim();
    const address = document.getElementById('equipmentAddress').value.trim();
    const deliveryDate = document.getElementById('deliveryDate').value;
    const assemblyOption = document.getElementById('assemblyOption').value;
    const paymentMethod = document.querySelector('input[name="equipmentPayment"]:checked').value;

    // Validate
    if (!name || !email || !phone || !address || !deliveryDate) {
        showNotification('Please fill in all required fields', 'error');
        return;
    }

    if (!validateEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }

    // Calculate totals
    let subtotal = 0;
    equipmentCart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    
    let shipping = subtotal >= 500 ? 0 : 49.99;
    let assemblyDiscount = assemblyOption === 'self' ? subtotal * 0.1 : 0;
    let total = subtotal + shipping - assemblyDiscount;

    // Prepare order data
    const orderData = {
        type: 'equipment',
        name: name,
        email: email,
        phone: phone,
        address: address,
        delivery_date: deliveryDate,
        assembly_option: assemblyOption,
        payment_method: paymentMethod,
        items: equipmentCart,
        subtotal: subtotal.toFixed(2),
        shipping: shipping.toFixed(2),
        discount: assemblyDiscount.toFixed(2),
        total: total.toFixed(2)
    };

    // Show loading
    const submitBtn = document.getElementById('submitEquipmentOrder');
    const originalText = submitBtn.innerHTML;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
    submitBtn.disabled = true;

    // Send to backend
    fetch('/api/order/equipment', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(orderData)
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            // Show success
            const orderSuccess = document.getElementById('equipmentOrderSuccess');
            if (orderSuccess) {
                orderSuccess.classList.add('active');
                orderSuccess.querySelector('h4').textContent = 'Order Confirmed!';
                orderSuccess.querySelector('p').innerHTML = `
                    Thank you, ${name}!<br>
                    Your equipment order has been placed.<br>
                    <strong>Order ID:</strong> ${data.order_id}<br>
                    <strong>Delivery Date:</strong> ${deliveryDate}<br>
                    <strong>Total:</strong> $${total.toFixed(2)}
                `;
            }
            
            // Clear cart and form
            clearEquipmentCart();
            e.target.reset();
            document.getElementById('equipmentCardDetails').style.display = 'none';
            
            showNotification(`Order confirmed! Order ID: ${data.order_id}`, 'success');
        } else {
            showNotification(data.error || 'Order failed. Please try again.', 'error');
        }
    })
    .catch(error => {
        console.error('Order error:', error);
        showNotification('Network error. Please check your connection.', 'error');
    })
    .finally(() => {
        // Reset button
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
    });
}














    function saveEquipmentOrderToStorage(orderData) {
        // Save to localStorage with correct type
        let equipmentOrders = JSON.parse(localStorage.getItem('equipmentOrders')) || [];
        equipmentOrders.push(orderData);
        localStorage.setItem('equipmentOrders', JSON.stringify(equipmentOrders));
        
        // Also save to combined orders for admin panel
        let allOrders = JSON.parse(localStorage.getItem('flexfitOrders')) || [];
        allOrders.push(orderData);
        localStorage.setItem('flexfitOrders', JSON.stringify(allOrders));
    }
    // Helper functions
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }

    function showNotification(message, type = 'info') {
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