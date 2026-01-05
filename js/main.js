// DOM Elements
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');
const modal = document.getElementById('galleryModal');
const modalImg = document.getElementById('modalImage');
const closeModal = document.querySelector('.modal-close');
const galleryItems = document.querySelectorAll('.gallery-item');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu when clicking links
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// Gallery Modal Functionality
if (galleryItems.length > 0) {
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.querySelector('img').src;
            modalImg.src = imgSrc;
            modal.style.display = 'flex';
        });
    });
}

// Close modal
if (closeModal) {
    closeModal.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

// Close modal when clicking outside
modal?.addEventListener('click', (e) => {
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// Newsletter Form Submission
const newsletterForm = document.querySelector('.newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (isValidEmail(email)) {
            // Here you would typically send to a server
            showNotification('Thank you for subscribing!', 'success');
            newsletterForm.reset();
        } else {
            showNotification('Please enter a valid email address', 'error');
        }
    });
}

// Order Now Buttons
document.querySelectorAll('.btn-small').forEach(button => {
    button.addEventListener('click', function() {
        const itemName = this.closest('.special-content')?.querySelector('h3')?.textContent ||
                         this.closest('.menu-item')?.querySelector('h4')?.textContent;
        if (itemName) {
            showNotification(`Added "${itemName}" to your cart!`, 'success');
        }
    });
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Sticky header on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.1)';
        header.style.backgroundColor = 'rgba(255,255,255,0.95)';
    } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        header.style.backgroundColor = 'white';
    }
});

// Current year for footer
document.addEventListener('DOMContentLoaded', () => {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

// Helper Functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        padding: 15px 25px;
        border-radius: 5px;
        color: white;
        font-weight: 500;
        z-index: 2000;
        animation: slideIn 0.3s ease;
    `;
    
    if (type === 'success') {
        notification.style.backgroundColor = '#2ecc71';
    } else {
        notification.style.backgroundColor = '#e74c3c';
    }
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// Add CSS for notifications
const notificationStyles = document.createElement('style');
notificationStyles.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes slideOut {
        from { transform: translateX(0); opacity: 1; }
        to { transform: translateX(100%); opacity: 0; }
    }
`;
document.head.appendChild(notificationStyles);

// Image lazy loading
document.addEventListener('DOMContentLoaded', function() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.getAttribute('data-src');
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
});

// Add to cart functionality
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function addToCart(itemName, price) {
    const item = {
        id: Date.now(),
        name: itemName,
        price: price,
        quantity: 1
    };
    
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    showNotification(`Added ${itemName} to cart!`, 'success');
}

function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        cartCount.textContent = cart.length;
    }
}

// Initialize cart count on page load
document.addEventListener('DOMContentLoaded', updateCartCount);


// Scroll functions for hero buttons
function scrollToMenu() {
    const menuSection = document.querySelector('.menu-section');
    if (menuSection) {
        window.scrollTo({
            top: menuSection.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

function scrollToGallery() {
    const galleryGrid = document.querySelector('.gallery-grid');
    if (galleryGrid) {
        window.scrollTo({
            top: galleryGrid.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

function scrollToContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        window.scrollTo({
            top: contactForm.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

function scrollToReservationForm() {
    const reservationForm = document.getElementById('reservationForm');
    if (reservationForm) {
        window.scrollTo({
            top: reservationForm.offsetTop - 80,
            behavior: 'smooth'
        });
    }
}

// Add image lazy loading for hero images
document.addEventListener('DOMContentLoaded', function() {
    const heroImages = document.querySelectorAll('.hero-image');
    
    heroImages.forEach(img => {
        // Add loading="lazy" for better performance
        img.setAttribute('loading', 'lazy');
        
        // Add error handling
        img.onerror = function() {
            console.log('Failed to load image:', img.src);
            // Fallback to a placeholder or different image
            img.src = 'images/placeholder.jpg';
        };
    });
});