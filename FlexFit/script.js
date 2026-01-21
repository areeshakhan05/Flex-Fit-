// DOM Elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.querySelector('.nav-menu');
const bookingForm = document.getElementById('bookingForm');
const bookingSuccess = document.getElementById('bookingSuccess');
const bookAnother = document.getElementById('bookAnother');
const sessionCountElement = document.getElementById('sessionCount');
const summarySessionCountElement = document.getElementById('summarySessionCount');
const decreaseSessions = document.getElementById('decreaseSessions');
const increaseSessions = document.getElementById('increaseSessions');
const calculatePrice = document.getElementById('calculatePrice');
const classTypeSelect = document.getElementById('classType');
const trainerSelect = document.getElementById('trainer');
const basePriceElement = document.getElementById('basePrice');
const trainerRateElement = document.getElementById('trainerRate');
const facilityFeeElement = document.getElementById('facilityFee');
const totalPriceElement = document.getElementById('totalPrice');
const dateInput = document.getElementById('date');

// API Base URL
const API_URL = window.location.origin + '/api';

// Initialize with today's date
if (dateInput) {
    dateInput.valueAsDate = new Date();
    dateInput.min = new Date().toISOString().split('T')[0];
}

// Mobile Menu Toggle
if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        if (navMenu) navMenu.classList.toggle('active');
    });
}

// Session Quantity Control
let sessionCount = 1;
const MAX_SESSIONS = 20;
const MIN_SESSIONS = 1;

function updateSessionDisplay() {
    sessionCountElement.textContent = sessionCount;
    summarySessionCountElement.textContent = sessionCount;
    calculatePriceLocally();
}

if (decreaseSessions) {
    decreaseSessions.addEventListener('click', () => {
        if (sessionCount > MIN_SESSIONS) {
            sessionCount--;
            updateSessionDisplay();
        }
    });
}

if (increaseSessions) {
    increaseSessions.addEventListener('click', () => {
        if (sessionCount < MAX_SESSIONS) {
            sessionCount++;
            updateSessionDisplay();
        }
    });
}

// Price Calculation (Local - simple version)
function calculatePriceLocally() {
    if (!trainerSelect || !classTypeSelect) return;
    
    const trainerValue = trainerSelect.value;
    let baseRate = 40; // Default rate
    
    // Adjust for trainer level
    if (trainerValue === 'elite') {
        baseRate = 60;
    }
    
    // Calculate
    const basePrice = baseRate * sessionCount;
    const facilityFee = 5 * sessionCount;
    const totalPrice = basePrice + facilityFee;
    
    // Apply package discounts
    let discount = 0;
    if (sessionCount >= 20) discount = 0.20;
    else if (sessionCount >= 10) discount = 0.15;
    else if (sessionCount >= 5) discount = 0.10;
    
    const discountAmount = basePrice * discount;
    const finalTotal = totalPrice - discountAmount;
    
    // Update display
    if (basePriceElement) basePriceElement.textContent = `$${basePrice.toFixed(2)}`;
    if (trainerRateElement) trainerRateElement.textContent = `${trainerValue.toUpperCase()} ($${baseRate}/session)`;
    if (facilityFeeElement) facilityFeeElement.textContent = `$${facilityFee.toFixed(2)}`;
    
    if (totalPriceElement) {
        if (discount > 0) {
            totalPriceElement.innerHTML = `
                <span style="text-decoration: line-through; color: #666; font-size: 0.9em;">
                    $${totalPrice.toFixed(2)}
                </span>
                <span style="color: #38b000; margin-left: 8px;">
                    $${finalTotal.toFixed(2)}
                </span>
                <div style="font-size: 0.8em; color: #38b000;">
                    (Save ${(discount * 100)}%!)
                </div>
            `;
        } else {
            totalPriceElement.textContent = `$${finalTotal.toFixed(2)}`;
        }
    }
    
    return finalTotal;
}

// Event listeners for price updates
if (calculatePrice) {
    calculatePrice.addEventListener('click', calculatePriceLocally);
}

if (trainerSelect) {
    trainerSelect.addEventListener('change', calculatePriceLocally);
}

if (classTypeSelect) {
    classTypeSelect.addEventListener('change', calculatePriceLocally);
}

// FAQ Accordion
const faqQuestions = document.querySelectorAll('.faq-question');
faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        faqItem.classList.toggle('active');
    });
});

// Modal functionality
const membershipTriggers = document.querySelectorAll('.membership-modal-trigger');
const membershipModal = document.getElementById('membershipModal');
const closeModal = document.getElementById('closeModal');
const cancelModal = document.getElementById('cancelModal');
const agreeTerms = document.getElementById('agreeTerms');

if (membershipModal) {
    membershipTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            membershipModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
        });
    });
    
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            membershipModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    if (cancelModal) {
        cancelModal.addEventListener('click', () => {
            membershipModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        });
    }
    
    if (agreeTerms) {
        agreeTerms.addEventListener('click', () => {
            membershipModal.style.display = 'none';
            document.body.style.overflow = 'auto';
            showNotification('Terms accepted!', 'success');
        });
    }
    
    // Close modal when clicking outside
    membershipModal.addEventListener('click', (e) => {
        if (e.target === membershipModal) {
            membershipModal.style.display = 'none';
            document.body.style.overflow = 'auto';
        }
    });
}

// Booking Form Submission
if (bookingForm) {
    bookingForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const classType = classTypeSelect.options[classTypeSelect.selectedIndex].text;
        const trainerLevel = trainerSelect.value;
        const date = dateInput.value;
        const phone = document.getElementById('phone') ? document.getElementById('phone').value.trim() : '';
        
        // Simple validation
        if (!name || !email || !classType || !trainerLevel || !date) {
            showNotification('Please fill in all required fields.', 'error');
            return;
        }
        
        if (!validateEmail(email)) {
            showNotification('Please enter a valid email address.', 'error');
            return;
        }
        
        // Calculate total price
        const totalPrice = calculatePriceLocally();
        
        // Show loading state
        const submitButton = document.getElementById('submitBooking');
        const originalText = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitButton.disabled = true;
        
        try {
            // Send booking to backend
            const response = await fetch(API_URL + '/book', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    phone: phone,
                    class_type: classType,
                    trainer_level: trainerLevel,
                    session_count: sessionCount,
                    total_price: totalPrice,
                    date: date
                })
            });
            
            const data = await response.json();
            
            if (data.success) {
                // Show success message
                if (bookingSuccess) {
                    bookingSuccess.querySelector('h4').textContent = 'Booking Confirmed!';
                    bookingSuccess.querySelector('p').innerHTML = `
                        Thank you, ${name}!<br>
                        Your ${sessionCount} ${sessionCount === 1 ? 'session' : 'sessions'} of ${classType}<br>
                        with ${trainerLevel.toUpperCase()} trainer has been booked.<br>
                        <strong>Confirmation:</strong> ${data.confirmation}<br>
                        <strong>Total:</strong> $${totalPrice.toFixed(2)}
                    `;
                    bookingSuccess.classList.add('active');
                }
                
                // Show notification
                showNotification(`Booking confirmed! Confirmation: ${data.confirmation}`, 'success');
                
                // Reset form after 5 seconds
                setTimeout(() => {
                    if (bookingForm) bookingForm.reset();
                    sessionCount = 1;
                    updateSessionDisplay();
                    dateInput.valueAsDate = new Date();
                    if (bookingSuccess) bookingSuccess.classList.remove('active');
                }, 5000);
            } else {
                showNotification(data.error || 'Booking failed. Please try again.', 'error');
            }
            
        } catch (error) {
            console.error('Booking error:', error);
            showNotification('Network error. Please check your connection.', 'error');
        } finally {
            submitButton.innerHTML = originalText;
            submitButton.disabled = false;
        }
    });
}

// Book Another Session
if (bookAnother) {
    bookAnother.addEventListener('click', () => {
        if (bookingSuccess) bookingSuccess.classList.remove('active');
        // Scroll to booking form
        const bookingSection = document.getElementById('booking');
        if (bookingSection) {
            bookingSection.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

// Helper Functions
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function showNotification(message, type = 'info') {
    // Remove any existing notification
    const existing = document.querySelector('.notification');
    if (existing) existing.remove();
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
        <button class="notification-close"><i class="fas fa-times"></i></button>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#38b000' : '#e63946'};
        color: white;
        padding: 15px 20px;
        border-radius: 8px;
        display: flex;
        align-items: center;
        gap: 10px;
        z-index: 9999;
        box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        animation: slideIn 0.3s ease;
        max-width: 350px;
    `;
    
    document.body.appendChild(notification);
    
    // Close button functionality
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    });
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Add CSS for notifications
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .notification-close {
        background: none;
        border: none;
        color: white;
        cursor: pointer;
        padding: 0;
        margin-left: 10px;
    }
`;
document.head.appendChild(style);

// Scroll Animations
function checkScroll() {
    const elements = document.querySelectorAll('.animate-on-scroll');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
}

// Smooth scrolling for navigation
// const navLinks = document.querySelectorAll('.nav-link');
// navLinks.forEach(link => {
//     link.addEventListener('click', (e) => {
//         e.preventDefault();
//         const targetId = link.getAttribute('href');
        
//         if (targetId.startsWith('#')) {
//             const targetElement = document.querySelector(targetId);
//             if (targetElement) {
//                 const offsetTop = targetElement.offsetTop - 80;
//                 window.scrollTo({
//                     top: offsetTop,
//                     behavior: 'smooth'
//                 });
//             }
//         }
//     });
// });

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const targetId = link.getAttribute('href');
        
        // Only prevent default and do smooth scrolling for # links
        if (targetId && targetId.startsWith('#')) {
            e.preventDefault();
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const offsetTop = targetElement.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        }
        // For other links (like supplements.html, equipment.html), let them work normally
    });
});
// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    calculatePriceLocally();
    checkScroll();
    
    // Add scroll event listener
    window.addEventListener('scroll', checkScroll);
    
    // Test API connection
    fetch(API_URL + '/health')
        .then(response => response.json())
        .then(data => console.log('✅ API connected:', data.status))
        .catch(() => console.log('⚠️ API not connected, using local mode'));
});