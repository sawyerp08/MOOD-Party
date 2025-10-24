// MOOD Party Website JavaScript

// Shopping cart functionality
let cart = [];
let cartTotal = 0;

// Page transition management
function initializePageTransitions() {
    // Hide loader and show content
    const loader = document.querySelector('.page-loader');
    if (loader) {
        setTimeout(() => {
            loader.classList.add('hidden');
            setTimeout(() => {
                loader.remove();
            }, 400);
        }, 500);
    }
    
    // Add loaded class after a short delay to trigger animations
    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 200);
    
    // Handle navigation links for smooth transitions
    const internalLinks = document.querySelectorAll('a[href^="pages/"], a[href="index.html"], a[href="../index.html"]');
    
    internalLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Check if this is the current page link
            if (this.classList.contains('active')) {
                e.preventDefault();
                return false;
            }
            
            // Only prevent default for internal navigation
            if (!e.ctrlKey && !e.metaKey && this.target !== '_blank') {
                e.preventDefault();
                const href = this.getAttribute('href');
                
                // Start fade out
                document.body.style.opacity = '0.7';
                document.body.style.transform = 'scale(0.98)';
                document.body.style.transition = 'all 0.2s ease-out';
                
                // Navigate after transition
                setTimeout(() => {
                    window.location.href = href;
                }, 150);
            }
        });
    });
}

document.addEventListener('DOMContentLoaded', function() {
    // Initialize page transitions first
    initializePageTransitions();
    
    // Initialize cart functionality if on merch page - check multiple ways
    const isMerchPage = window.location.pathname.includes('merch.html') || 
                       window.location.href.includes('merch.html') ||
                       document.querySelector('.merch-hero') !== null;
    
    if (isMerchPage) {
        console.log('Initializing merch page functionality...');
        initializeMerchPage();
    }
    
    // Create mobile navigation toggle for responsive design
    createMobileNavToggle();
    
    // Mobile navigation toggle functionality
    const navToggle = document.querySelector('.mobile-nav-toggle');
    const header = document.querySelector('header');
    
    if (navToggle && header) {
        navToggle.addEventListener('click', function() {
            header.classList.toggle('mobile-open');
            
            // Update button text
            if (header.classList.contains('mobile-open')) {
                navToggle.innerHTML = '✕';
            } else {
                navToggle.innerHTML = '☰';
            }
        });
        
        // Close mobile menu when clicking on a nav link
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                if (window.innerWidth <= 768) {
                    header.classList.remove('mobile-open');
                    navToggle.innerHTML = '☰';
                }
            });
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', function(event) {
            if (window.innerWidth <= 768 && 
                !header.contains(event.target) && 
                !navToggle.contains(event.target) &&
                header.classList.contains('mobile-open')) {
                header.classList.remove('mobile-open');
                navToggle.innerHTML = '☰';
            }
        });
    }
    
    // Handle window resize to show/hide mobile toggle
    window.addEventListener('resize', function() {
        const navToggle = document.querySelector('.mobile-nav-toggle');
        const header = document.querySelector('header');
        
        if (window.innerWidth > 768) {
            if (navToggle) navToggle.style.display = 'none';
            if (header) header.classList.remove('mobile-open');
        } else {
            if (navToggle) navToggle.style.display = 'block';
        }
    });
    
    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
    
    // Add animation to cards on scroll (optional enhancement)
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
            }
        });
    }, observerOptions);
    
    // Observe cards for animation
    const cards = document.querySelectorAll('.issue-card, .value-card, .nominee-card, .highlight-card, .merch-item');
    cards.forEach(card => {
        observer.observe(card);
    });
    
    // Add current year to footer
    const currentYear = new Date().getFullYear();
    const yearElements = document.querySelectorAll('.current-year');
    yearElements.forEach(element => {
        element.textContent = currentYear;
    });
    
    // Highlight active navigation item based on current page and disable clicking
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    navLinks.forEach(link => {
        const linkPath = link.getAttribute('href');
        const isCurrentPage = currentPath.includes(linkPath) || 
            (currentPath.endsWith('/') && linkPath === 'index.html') ||
            (currentPath.endsWith('index.html') && linkPath === 'index.html');
            
        if (isCurrentPage) {
            link.classList.add('active');
            link.style.pointerEvents = 'none';
            link.style.cursor = 'default';
        } else {
            link.classList.remove('active');
            link.style.pointerEvents = 'auto';
            link.style.cursor = 'pointer';
        }
    });
    
    // Add hover effects to external links
    const externalLinks = document.querySelectorAll('a[href^="http"]');
    externalLinks.forEach(link => {
        link.setAttribute('target', '_blank');
        link.setAttribute('rel', 'noopener noreferrer');
        
        // Add an icon to indicate external link (optional)
        if (!link.querySelector('.external-icon')) {
            const icon = document.createElement('span');
            icon.className = 'external-icon';
            icon.innerHTML = ' ↗';
            icon.style.fontSize = '0.8em';
            icon.style.opacity = '0.7';
            link.appendChild(icon);
        }
    });
});

// Function to create mobile navigation toggle button
function createMobileNavToggle() {
    if (!document.querySelector('.mobile-nav-toggle')) {
        const toggleButton = document.createElement('button');
        toggleButton.className = 'mobile-nav-toggle';
        toggleButton.innerHTML = '☰';
        toggleButton.setAttribute('aria-label', 'Toggle navigation menu');
        
        // Initially hide on desktop
        if (window.innerWidth > 768) {
            toggleButton.style.display = 'none';
        }
        
        document.body.appendChild(toggleButton);
    }
}

// Function to toggle between different policy views (if needed)
function togglePolicyDetails(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const details = section.querySelector('.policy-details');
        if (details) {
            details.style.display = details.style.display === 'none' ? 'block' : 'none';
        }
    }
}

// Function to filter issues by category (future enhancement)
function filterIssues(category) {
    const issues = document.querySelectorAll('.issue-card');
    issues.forEach(issue => {
        if (category === 'all' || issue.dataset.category === category) {
            issue.style.display = 'block';
        } else {
            issue.style.display = 'none';
        }
    });
}

// Simple contact form handler (if form is added later)
function handleContactForm(event) {
    event.preventDefault();
    const formData = new FormData(event.target);
    
    // Here you would typically send the data to a server
    // For now, just show a confirmation message
    alert('Thank you for your interest in the MOOD Party! Your message has been received.');
    event.target.reset();
}

// Add print-friendly styles when printing
window.addEventListener('beforeprint', function() {
    document.body.classList.add('printing');
});

window.addEventListener('afterprint', function() {
    document.body.classList.remove('printing');
});

console.log('MOOD Party website loaded successfully! 🎉');
console.log('Movement of Optimistic Dreamers since 2025');

// Merchandise page functionality
function initializeMerchPage() {
    // Add size/color/scent selection functionality
    const sizeOptions = document.querySelectorAll('.sizes .size');
    const colorOptions = document.querySelectorAll('.colors .color');
    const scentOptions = document.querySelectorAll('.scents .scent');
    
    // Handle size selection
    sizeOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from siblings
            this.parentNode.querySelectorAll('.size').forEach(s => s.classList.remove('active'));
            // Add active class to clicked option
            this.classList.add('active');
        });
    });
    
    // Handle color selection
    colorOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from siblings
            this.parentNode.querySelectorAll('.color').forEach(c => c.classList.remove('active'));
            // Add active class to clicked option
            this.classList.add('active');
        });
    });
    
    // Handle scent selection
    scentOptions.forEach(option => {
        option.addEventListener('click', function() {
            // Remove active class from siblings
            this.parentNode.querySelectorAll('.scent').forEach(s => s.classList.remove('active'));
            // Add active class to clicked option
            this.classList.add('active');
        });
    });
    
    // Handle add to cart buttons
    const addToCartButtons = document.querySelectorAll('.merch-btn');
    console.log('Found', addToCartButtons.length, 'add to cart buttons');
    
    addToCartButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Add to cart button clicked');
            const merchItem = this.closest('.merch-item');
            addToCart(merchItem);
        });
    });
    
    // Create cart display
    createCartDisplay();
}

function addToCart(merchItem) {
    console.log('addToCart function called', merchItem);
    
    const productName = merchItem.querySelector('h3').textContent;
    const priceElement = merchItem.querySelector('.price');
    const price = parseFloat(priceElement.textContent.replace('$', ''));
    
    console.log('Product:', productName, 'Price:', price);
    
    // Get selected options
    const selectedSize = merchItem.querySelector('.sizes .size.active')?.textContent || 'Default';
    const selectedColor = merchItem.querySelector('.colors .color.active')?.textContent || 'Default';
    const selectedScent = merchItem.querySelector('.scents .scent.active')?.textContent || 'Default';
    
    // Check if required options are selected for items that need them
    const hasSize = merchItem.querySelector('.sizes');
    const hasColor = merchItem.querySelector('.colors');
    const hasScent = merchItem.querySelector('.scents');
    
    if (hasSize && !merchItem.querySelector('.sizes .size.active')) {
        alert('Please select a size before adding to cart.');
        return;
    }
    
    if (hasColor && !merchItem.querySelector('.colors .color.active')) {
        alert('Please select a color before adding to cart.');
        return;
    }
    
    if (hasScent && !merchItem.querySelector('.scents .scent.active')) {
        alert('Please select a scent before adding to cart.');
        return;
    }
    
    // Create cart item
    const cartItem = {
        id: Date.now(), // Simple ID based on timestamp
        name: productName,
        price: price,
        size: selectedSize,
        color: selectedColor,
        scent: selectedScent,
        quantity: 1
    };
    
    // Check if item already exists in cart
    const existingItem = cart.find(item => 
        item.name === cartItem.name && 
        item.size === cartItem.size && 
        item.color === cartItem.color && 
        item.scent === cartItem.scent
    );
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push(cartItem);
    }
    
    updateCartDisplay();
    
    // Show success message
    showAddToCartMessage(productName);
}

function createCartDisplay() {
    // Create floating cart icon in top right corner for merch page
    if (document.querySelector('.cart-icon')) return; // Prevent duplicates
    
    const cartIcon = document.createElement('div');
    cartIcon.className = 'cart-icon floating-cart';
    cartIcon.innerHTML = `
        <div class="cart-circle">
            <span class="cart-emoji">🛒</span>
            <span class="cart-count">0</span>
        </div>
        <div class="cart-dropdown" style="display: none;">
            <div class="cart-header">
                <h3>Shopping Cart</h3>
                <button class="close-cart">×</button>
            </div>
            <div class="cart-items"></div>
            <div class="cart-total">Total: $0.00</div>
            <button class="checkout-btn">Checkout</button>
        </div>
    `;
    
    // Append to body for fixed positioning
    document.body.appendChild(cartIcon);
    
    // Add cart toggle functionality
    const cartCircle = cartIcon.querySelector('.cart-circle');
    const cartDropdown = cartIcon.querySelector('.cart-dropdown');
    const closeCart = cartIcon.querySelector('.close-cart');
    
    cartCircle.addEventListener('click', function() {
        cartDropdown.style.display = cartDropdown.style.display === 'none' ? 'block' : 'none';
    });
    
    closeCart.addEventListener('click', function() {
        cartDropdown.style.display = 'none';
    });
    
    // Close cart when clicking outside
    document.addEventListener('click', function(event) {
        if (!cartIcon.contains(event.target)) {
            cartDropdown.style.display = 'none';
        }
    });
    
    // Checkout button functionality
    const checkoutBtn = cartIcon.querySelector('.checkout-btn');
    checkoutBtn.addEventListener('click', function() {
        if (cart.length === 0) {
            alert('Your cart is empty!');
            return;
        }
        
        // Simple checkout simulation
        const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        alert(`Thank you for your order! Total: $${total.toFixed(2)}\n\nThis is a demo - no actual purchase was made.`);
        
        // Clear cart
        cart = [];
        updateCartDisplay();
        cartDropdown.style.display = 'none';
    });
}

function updateCartDisplay() {
    const cartCount = document.querySelector('.cart-count');
    const cartItems = document.querySelector('.cart-items');
    const cartTotal = document.querySelector('.cart-total');
    
    if (!cartCount || !cartItems || !cartTotal) return;
    
    // Update cart count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.textContent = totalItems;
    
    // Update cart items
    cartItems.innerHTML = '';
    
    if (cart.length === 0) {
        cartItems.innerHTML = '<div class="empty-cart">Your cart is empty</div>';
    } else {
        cart.forEach(item => {
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <div class="cart-item-info">
                    <div class="cart-item-name">${item.name}</div>
                    <div class="cart-item-details">
                        ${item.size !== 'Default' ? `Size: ${item.size}` : ''}
                        ${item.color !== 'Default' ? `Color: ${item.color}` : ''}
                        ${item.scent !== 'Default' ? `Scent: ${item.scent}` : ''}
                    </div>
                    <div class="cart-item-price">$${item.price.toFixed(2)} x ${item.quantity}</div>
                </div>
                <button class="remove-item" data-id="${item.id}">×</button>
            `;
            cartItems.appendChild(cartItemElement);
        });
        
        // Add remove functionality
        cartItems.querySelectorAll('.remove-item').forEach(button => {
            button.addEventListener('click', function() {
                const itemId = parseInt(this.dataset.id);
                cart = cart.filter(item => item.id !== itemId);
                updateCartDisplay();
            });
        });
    }
    
    // Update total
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.textContent = `Total: $${total.toFixed(2)}`;
}

function showAddToCartMessage(productName) {
    // Get the floating cart element
    const floatingCart = document.querySelector('.cart-icon.floating-cart');
    
    // Create and show success message
    const message = document.createElement('div');
    message.className = 'cart-success-message';
    message.textContent = `${productName} added to cart!`;
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #1a365d;
        color: white;
        padding: 12px 20px;
        border-radius: 8px;
        z-index: 1003;
        animation: slideIn 0.3s ease;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
    `;
    
    // Temporarily move cart down to avoid overlap
    if (floatingCart) {
        floatingCart.style.transform = 'translateY(70px)';
        floatingCart.style.transition = 'transform 0.3s ease';
    }
    
    document.body.appendChild(message);
    
    // Remove message and restore cart position after 3 seconds
    setTimeout(() => {
        message.style.animation = 'slideOut 0.3s ease';
        
        // Restore cart position
        if (floatingCart) {
            floatingCart.style.transform = 'translateY(0)';
        }
        
        setTimeout(() => {
            if (message.parentNode) {
                message.parentNode.removeChild(message);
            }
        }, 300);
    }, 3000);
}
