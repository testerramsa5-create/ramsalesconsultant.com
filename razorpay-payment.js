// Razorpay Payment Integration - Simplified Version
// Configuration
const RAZORPAY_CONFIG = {
    key: 'rzp_live_RoDZ4nJQP6YzFR', // Your Razorpay Live Key ID
    currency: 'INR',
    name: 'M.S. Ramprasad',
    prefill: {
        email: '',
        contact: ''
    },
    theme: {
        color: '#667eea'
    },
    modal: {
        ondismiss: function() {
            console.log('Payment modal closed');
        }
    }
};

// Function to open payment dialog
function initiatePayment(amount, description = 'Payment for Services') {
    const options = {
        key: RAZORPAY_CONFIG.key,
        amount: Math.round(amount * 100), // Convert to paise
        currency: RAZORPAY_CONFIG.currency,
        name: RAZORPAY_CONFIG.name,
        description: description,
        handler: function(response) {
            console.log('Payment ID:', response.razorpay_payment_id);
            showPaymentSuccess(response.razorpay_payment_id);
        },
        prefill: RAZORPAY_CONFIG.prefill,
        theme: RAZORPAY_CONFIG.theme,
        modal: RAZORPAY_CONFIG.modal
    };
    
    const rzp = new Razorpay(options);
    rzp.open();
}

// Function to show payment success message
function showPaymentSuccess(paymentId) {
    const successDiv = document.createElement('div');
    successDiv.className = 'payment-notification success';
    successDiv.innerHTML = `
        <div class="notification-content">
            <span class="success-icon">✓</span>
            <div>
                <h4>Payment Successful!</h4>
                <p>Thank you for your payment.</p>
                <small>Payment ID: ${paymentId}</small>
            </div>
            <button class="close-notification" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    document.body.appendChild(successDiv);
    
    // Auto remove after 10 seconds
    setTimeout(() => {
        if (successDiv.parentElement) {
            successDiv.remove();
        }
    }, 10000);
}

// Function to show payment error message
function showPaymentError(errorMessage) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'payment-notification error';
    errorDiv.innerHTML = `
        <div class="notification-content">
            <span class="error-icon">✗</span>
            <div>
                <h4>Payment Failed</h4>
                <p>${errorMessage}</p>
            </div>
            <button class="close-notification" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    document.body.appendChild(errorDiv);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (errorDiv.parentElement) {
            errorDiv.remove();
        }
    }, 5000);
}

// Quick payment options
const quickPayments = {
    consultation: { amount: 500, label: 'Consultation Fee (₹500)' },
    service: { amount: 1000, label: 'Service Payment (₹1000)' },
    custom: { amount: 0, label: 'Custom Amount' }
};

// Function to open payment menu
function openPaymentMenu() {
    const existingMenu = document.querySelector('.payment-menu');
    if (existingMenu) {
        existingMenu.remove();
        return;
    }
    
    const menu = document.createElement('div');
    menu.className = 'payment-menu';
    menu.innerHTML = `
        <div class="payment-menu-header">
            <h3>Quick Payments</h3>
            <button class="close-menu" onclick="this.closest('.payment-menu').remove()">&times;</button>
        </div>
        <div class="payment-options">
            <button class="payment-option" onclick="initiatePayment(${quickPayments.consultation.amount}, 'Consultation Fee')">
                <span class="payment-amount">₹${quickPayments.consultation.amount}</span>
                <span class="payment-label">Consultation Fee</span>
            </button>
            <button class="payment-option" onclick="initiatePayment(${quickPayments.service.amount}, 'Service Payment')">
                <span class="payment-amount">₹${quickPayments.service.amount}</span>
                <span class="payment-label">Service Payment</span>
            </button>
            <button class="payment-option" onclick="openCustomAmount()">
                <span class="payment-amount">₹?</span>
                <span class="payment-label">Custom Amount</span>
            </button>
        </div>
    `;
    
    document.body.appendChild(menu);
    
    // Close menu when clicking outside
    document.addEventListener('click', function closeMenuOnOutsideClick(e) {
        if (!menu.contains(e.target) && !e.target.closest('.payment-float')) {
            menu.remove();
            document.removeEventListener('click', closeMenuOnOutsideClick);
        }
    });
}

// Function to open custom amount input
function openCustomAmount() {
    const amount = prompt('Enter amount (in INR):', '100');
    if (amount && !isNaN(amount) && amount > 0) {
        initiatePayment(parseFloat(amount), 'Custom Payment');
    } else if (amount !== null) {
        alert('Please enter a valid amount');
    }
}

// Initialize payment system
document.addEventListener('DOMContentLoaded', function() {
    // Add Razorpay SDK if not already loaded
    if (!window.Razorpay) {
        const script = document.createElement('script');
        script.src = 'https://checkout.razorpay.com/v1/checkout.js';
        script.onload = function() {
            console.log('Razorpay SDK loaded successfully');
        };
        script.onerror = function() {
            console.error('Failed to load Razorpay SDK');
        };
        document.head.appendChild(script);
    }
});