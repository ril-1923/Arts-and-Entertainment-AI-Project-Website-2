// Main JavaScript - Global Functions and Utilities

// Global variables
let currentUser = null;
let isLoading = false;

// Utility Functions
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast align-items-center text-white bg-${type === 'success' ? 'success' : 'danger'} border-0`;
    toast.setAttribute('role', 'alert');
    toast.innerHTML = `
        <div class="d-flex">
            <div class="toast-body">
                <i class="bi bi-${type === 'success' ? 'check-circle' : 'exclamation-triangle'} me-2"></i>
                ${message}
            </div>
            <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
    `;
    
    // Create toast container if it doesn't exist
    let toastContainer = document.querySelector('.toast-container');
    if (!toastContainer) {
        toastContainer = document.createElement('div');
        toastContainer.className = 'toast-container position-fixed bottom-0 end-0 p-3';
        document.body.appendChild(toastContainer);
    }
    
    toastContainer.appendChild(toast);
    const bsToast = new bootstrap.Toast(toast);
    bsToast.show();
    
    // Remove toast element after it's hidden
    toast.addEventListener('hidden.bs.toast', () => {
        toast.remove();
    });
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    // At least 8 characters, one letter, one number
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*#?&]{8,}$/;
    return passwordRegex.test(password);
}

function showLoading(button) {
    const originalText = button.innerHTML;
    button.classList.add('loading');
    button.disabled = true;
    button.dataset.originalText = originalText;
    return originalText;
}

function hideLoading(button, originalText = null) {
    button.classList.remove('loading');
    button.disabled = false;
    if (originalText || button.dataset.originalText) {
        button.innerHTML = originalText || button.dataset.originalText;
    }
}

// Animation Observer
function initializeAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animationPlayState = 'running';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all animated elements
    document.querySelectorAll('.fade-in-up, .fade-in, .slide-in-left, .slide-in-right').forEach(el => {
        el.style.animationPlayState = 'paused';
        observer.observe(el);
    });
}

// Navigation Scroll Effect
function initializeNavigation() {
    const navbar = document.querySelector('.navbar');
    if (!navbar) return;

    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        // Add/remove background on scroll
        if (scrollTop > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Hide/show navbar on scroll
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            navbar.style.transform = 'translateY(-100%)';
        } else {
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// Smooth Scroll for Anchor Links
function initializeSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Local Storage Utilities
function saveToLocalStorage(key, data) {
    try {
        localStorage.setItem(key, JSON.stringify(data));
        return true;
    } catch (error) {
        console.error('Error saving to localStorage:', error);
        return false;
    }
}

function getFromLocalStorage(key) {
    try {
        const data = localStorage.getItem(key);
        return data ? JSON.parse(data) : null;
    } catch (error) {
        console.error('Error reading from localStorage:', error);
        return null;
    }
}

function removeFromLocalStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (error) {
        console.error('Error removing from localStorage:', error);
        return false;
    }
}

// User Session Management
function initializeUserSession() {
    currentUser = getFromLocalStorage('currentUser');
    
    if (currentUser) {
        updateUIForLoggedInUser();
    }
}

function updateUIForLoggedInUser() {
    const loginLink = document.querySelector('a[href="login.html"]');
    const registerLink = document.querySelector('a[href="register.html"]');
    
    if (loginLink && registerLink) {
        loginLink.innerHTML = `<i class="bi bi-person-circle me-1"></i>${currentUser.firstName}`;
        loginLink.href = '#';
        loginLink.addEventListener('click', showUserMenu);
        
        registerLink.innerHTML = '<i class="bi bi-box-arrow-right me-1"></i>Logout';
        registerLink.href = '#';
        registerLink.addEventListener('click', logout);
        registerLink.classList.remove('btn', 'btn-outline-light', 'btn-primary');
        registerLink.classList.add('btn', 'btn-outline-secondary');
    }
}

function showUserMenu(e) {
    e.preventDefault();
    // Implementation for user dropdown menu
    showToast('User menu feature coming soon!', 'info');
}

function logout() {
    currentUser = null;
    removeFromLocalStorage('currentUser');
    window.location.href = 'index.html';
    showToast('Successfully logged out!');
}

// Form Validation Utilities
function addFormValidation(formElement) {
    const inputs = formElement.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        input.addEventListener('blur', () => validateField(input));
        input.addEventListener('input', () => clearFieldError(input));
    });
}

function validateField(field) {
    const value = field.value.trim();
    const fieldType = field.type;
    const isRequired = field.hasAttribute('required');
    
    // Clear previous validation
    field.classList.remove('is-valid', 'is-invalid');
    
    // Check if required field is empty
    if (isRequired && !value) {
        setFieldError(field, 'This field is required');
        return false;
    }
    
    // Type-specific validation
    if (value) {
        if (fieldType === 'email' && !validateEmail(value)) {
            setFieldError(field, 'Please enter a valid email address');
            return false;
        }
        
        if (fieldType === 'password' && !validatePassword(value)) {
            setFieldError(field, 'Password must be at least 8 characters with letters and numbers');
            return false;
        }
        
        if (field.id === 'confirmPassword') {
            const password = document.getElementById('registerPassword');
            if (password && value !== password.value) {
                setFieldError(field, 'Passwords do not match');
                return false;
            }
        }
    }
    
    // Field is valid
    if (value || !isRequired) {
        setFieldValid(field);
        return true;
    }
    
    return true;
}

function setFieldError(field, message) {
    field.classList.add('is-invalid');
    
    let feedback = field.parentNode.querySelector('.invalid-feedback');
    if (!feedback) {
        feedback = document.createElement('div');
        feedback.className = 'invalid-feedback';
        field.parentNode.appendChild(feedback);
    }
    feedback.textContent = message;
}

function setFieldValid(field) {
    field.classList.add('is-valid');
    const feedback = field.parentNode.querySelector('.invalid-feedback');
    if (feedback) {
        feedback.remove();
    }
}

function clearFieldError(field) {
    field.classList.remove('is-invalid');
    const feedback = field.parentNode.querySelector('.invalid-feedback');
    if (feedback) {
        feedback.remove();
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeAnimations();
    initializeNavigation();
    initializeSmoothScroll();
    initializeUserSession();
    
    // Add form validation to all forms
    document.querySelectorAll('form').forEach(form => {
        addFormValidation(form);
    });
    
    // Scroll indicator click handler
    const scrollIndicator = document.querySelector('.scroll-indicator');
    if (scrollIndicator) {
        scrollIndicator.addEventListener('click', () => {
            window.scrollTo({
                top: window.innerHeight,
                behavior: 'smooth'
            });
        });
    }
    
    console.log('ArtsHub website initialized successfully!');
});

// Global error handler
window.addEventListener('error', function(e) {
    console.error('Global error:', e.error);
    showToast('Something went wrong. Please try again.', 'error');
});

// Utility function for API calls (simulated)
async function apiCall(endpoint, method = 'GET', data = null) {
    try {
        // Simulate API delay
        await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1000));
        
        // Simulate different responses based on endpoint
        if (endpoint.includes('newsletter')) {
            return { success: true, message: 'Successfully subscribed to newsletter!' };
        }
        
        if (endpoint.includes('contact')) {
            return { success: true, message: 'Message sent successfully!' };
        }
        
        if (endpoint.includes('artist')) {
            return { success: true, message: 'Application submitted successfully!' };
        }
        
        if (endpoint.includes('feedback')) {
            return { success: true, message: 'Thank you for your feedback!' };
        }
        
        if (endpoint.includes('login')) {
            if (data.email === 'demo@artshub.com' && data.password === 'demo123') {
                return { 
                    success: true, 
                    user: { 
                        id: 1, 
                        firstName: 'Demo', 
                        lastName: 'User', 
                        email: data.email,
                        userType: 'art-lover'
                    } 
                };
            } else {
                throw new Error('Invalid credentials');
            }
        }
        
        if (endpoint.includes('register')) {
            return { 
                success: true, 
                user: { 
                    id: Date.now(), 
                    firstName: data.firstName, 
                    lastName: data.lastName, 
                    email: data.email,
                    userType: data.userType
                } 
            };
        }
        
        return { success: true, data: [] };
        
    } catch (error) {
        throw error;
    }
}

// Export for use in other modules
window.ArtsHub = {
    showToast,
    validateEmail,
    validatePassword,
    showLoading,
    hideLoading,
    saveToLocalStorage,
    getFromLocalStorage,
    removeFromLocalStorage,
    apiCall,
    currentUser: () => currentUser,
    setCurrentUser: (user) => {
        currentUser = user;
        saveToLocalStorage('currentUser', user);
        updateUIForLoggedInUser();
    }
};