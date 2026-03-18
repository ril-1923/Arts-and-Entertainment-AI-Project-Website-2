// Authentication JavaScript

// Login form handler
function initializeLoginForm() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = loginForm.querySelector('button[type="submit"]');
        
        const data = {
            email: document.getElementById('loginEmail').value,
            password: document.getElementById('loginPassword').value,
            rememberMe: document.getElementById('rememberMe').checked
        };

        // Validate form
        if (!validateLoginForm(data)) {
            return;
        }

        try {
            const originalText = ArtsHub.showLoading(submitBtn);
            
            const response = await ArtsHub.apiCall('/api/login', 'POST', data);
            
            if (response.success) {
                ArtsHub.showToast('Login successful! Redirecting...', 'success');
                
                // Set current user
                ArtsHub.setCurrentUser(response.user);
                
                // Redirect based on user type
                setTimeout(() => {
                    const redirectUrl = getRedirectUrl(response.user.userType);
                    window.location.href = redirectUrl;
                }, 1500);
            }
        } catch (error) {
            ArtsHub.showToast(error.message || 'Login failed. Please check your credentials.', 'error');
            
            // Add shake animation to form
            loginForm.classList.add('shake');
            setTimeout(() => {
                loginForm.classList.remove('shake');
            }, 500);
        } finally {
            ArtsHub.hideLoading(submitBtn);
        }
    });
}

// Register form handler
function initializeRegisterForm() {
    const registerForm = document.getElementById('registerForm');
    if (!registerForm) return;

    registerForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = registerForm.querySelector('button[type="submit"]');
        
        const data = {
            firstName: document.getElementById('firstName').value,
            lastName: document.getElementById('lastName').value,
            email: document.getElementById('registerEmail').value,
            password: document.getElementById('registerPassword').value,
            confirmPassword: document.getElementById('confirmPassword').value,
            userType: document.getElementById('userType').value,
            agreeTerms: document.getElementById('agreeTerms').checked,
            subscribeNewsletter: document.getElementById('subscribeNewsletter').checked
        };

        // Validate form
        if (!validateRegisterForm(data)) {
            return;
        }

        try {
            const originalText = ArtsHub.showLoading(submitBtn);
            
            const response = await ArtsHub.apiCall('/api/register', 'POST', data);
            
            if (response.success) {
                ArtsHub.showToast('Account created successfully! Logging you in...', 'success');
                
                // Set current user
                ArtsHub.setCurrentUser(response.user);
                
                // Subscribe to newsletter if opted in
                if (data.subscribeNewsletter) {
                    try {
                        await ArtsHub.apiCall('/api/newsletter', 'POST', { email: data.email });
                    } catch (error) {
                        console.log('Newsletter subscription failed:', error);
                    }
                }
                
                // Redirect to appropriate page
                setTimeout(() => {
                    const redirectUrl = getRedirectUrl(response.user.userType);
                    window.location.href = redirectUrl;
                }, 2000);
            }
        } catch (error) {
            ArtsHub.showToast(error.message || 'Registration failed. Please try again.', 'error');
        } finally {
            ArtsHub.hideLoading(submitBtn);
        }
    });
}

// Form validation functions
function validateLoginForm(data) {
    if (!ArtsHub.validateEmail(data.email)) {
        ArtsHub.showToast('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!data.password) {
        ArtsHub.showToast('Please enter your password', 'error');
        return false;
    }
    
    return true;
}

function validateRegisterForm(data) {
    if (!data.firstName.trim()) {
        ArtsHub.showToast('Please enter your first name', 'error');
        return false;
    }
    
    if (!data.lastName.trim()) {
        ArtsHub.showToast('Please enter your last name', 'error');
        return false;
    }
    
    if (!ArtsHub.validateEmail(data.email)) {
        ArtsHub.showToast('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!ArtsHub.validatePassword(data.password)) {
        ArtsHub.showToast('Password must be at least 8 characters with letters and numbers', 'error');
        return false;
    }
    
    if (data.password !== data.confirmPassword) {
        ArtsHub.showToast('Passwords do not match', 'error');
        return false;
    }
    
    if (!data.userType) {
        ArtsHub.showToast('Please select an account type', 'error');
        return false;
    }
    
    if (!data.agreeTerms) {
        ArtsHub.showToast('Please agree to the Terms of Service', 'error');
        return false;
    }
    
    return true;
}

// Password toggle functionality
function initializePasswordToggle() {
    const passwordToggles = document.querySelectorAll('.password-toggle');
    
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const input = toggle.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            
            const icon = toggle.querySelector('i');
            icon.classList.toggle('bi-eye');
            icon.classList.toggle('bi-eye-slash');
            
            // Add animation
            toggle.style.transform = 'scale(1.1)';
            setTimeout(() => {
                toggle.style.transform = 'scale(1)';
            }, 150);
        });
    });
}

// Real-time password strength indicator
function initializePasswordStrength() {
    const passwordInput = document.getElementById('registerPassword');
    if (!passwordInput) return;

    passwordInput.addEventListener('input', () => {
        const password = passwordInput.value;
        const strength = calculatePasswordStrength(password);
        showPasswordStrength(strength, passwordInput);
    });
}

function calculatePasswordStrength(password) {
    let strength = 0;
    
    if (password.length >= 8) strength += 1;
    if (/[a-z]/.test(password)) strength += 1;
    if (/[A-Z]/.test(password)) strength += 1;
    if (/[0-9]/.test(password)) strength += 1;
    if (/[^A-Za-z0-9]/.test(password)) strength += 1;
    
    return strength;
}

function showPasswordStrength(strength, input) {
    // Remove existing strength indicator
    const existingIndicator = input.parentNode.querySelector('.password-strength');
    if (existingIndicator) {
        existingIndicator.remove();
    }
    
    if (input.value === '') return;
    
    const indicator = document.createElement('div');
    indicator.className = 'password-strength mt-2';
    
    const strengthLabels = ['Very Weak', 'Weak', 'Fair', 'Good', 'Strong'];
    const strengthColors = ['#EF4444', '#F97316', '#F59E0B', '#10B981', '#059669'];
    
    const strengthLevel = Math.min(strength, 4);
    const strengthLabel = strengthLabels[strengthLevel];
    const strengthColor = strengthColors[strengthLevel];
    
    indicator.innerHTML = `
        <div class="strength-bar" style="background: #E5E7EB; height: 4px; border-radius: 2px; overflow: hidden;">
            <div class="strength-fill" style="
                width: ${(strengthLevel + 1) * 20}%; 
                height: 100%; 
                background: ${strengthColor}; 
                transition: all 0.3s ease;
            "></div>
        </div>
        <small style="color: ${strengthColor}; font-weight: 500; margin-top: 4px; display: block;">
            Password Strength: ${strengthLabel}
        </small>
    `;
    
    input.parentNode.appendChild(indicator);
}

// Social login handlers
function initializeSocialLogin() {
    const googleBtns = document.querySelectorAll('button:has(.bi-google)');
    const facebookBtns = document.querySelectorAll('button:has(.bi-facebook)');
    
    googleBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            ArtsHub.showToast('Google login integration coming soon!', 'info');
        });
    });
    
    facebookBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            ArtsHub.showToast('Facebook login integration coming soon!', 'info');
        });
    });
}

// Forgot password handler
function initializeForgotPassword() {
    const forgotLinks = document.querySelectorAll('.forgot-password');
    
    forgotLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            showForgotPasswordModal();
        });
    });
}

function showForgotPasswordModal() {
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.innerHTML = `
        <div class="modal-dialog">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">Reset Password</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body">
                    <p class="text-muted mb-3">Enter your email address and we'll send you a link to reset your password.</p>
                    <form id="forgotPasswordForm">
                        <div class="floating-input mb-3">
                            <input type="email" class="form-control" id="forgotEmail" placeholder=" " required>
                            <label for="forgotEmail"><i class="bi bi-envelope me-2"></i>Email Address</label>
                        </div>
                    </form>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn btn-secondary" data-bs-dismiss="modal">Cancel</button>
                    <button type="submit" class="btn btn-primary" form="forgotPasswordForm">
                        <i class="bi bi-send me-2"></i>Send Reset Link
                    </button>
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();

    // Handle form submission
    const form = modal.querySelector('#forgotPasswordForm');
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('forgotEmail').value;
        const submitBtn = form.querySelector('button[type="submit"]');
        
        if (!ArtsHub.validateEmail(email)) {
            ArtsHub.showToast('Please enter a valid email address', 'error');
            return;
        }
        
        try {
            const originalText = ArtsHub.showLoading(submitBtn);
            
            // Simulate API call
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            ArtsHub.showToast('Password reset link sent to your email!', 'success');
            bsModal.hide();
        } catch (error) {
            ArtsHub.showToast('Failed to send reset link. Please try again.', 'error');
        } finally {
            ArtsHub.hideLoading(submitBtn);
        }
    });

    modal.addEventListener('hidden.bs.modal', () => {
        modal.remove();
    });
}

// Get redirect URL based on user type
function getRedirectUrl(userType) {
    switch (userType) {
        case 'artist':
        case 'organizer':
            return 'contact.html';
        case 'business':
            return 'events.html';
        default:
            return 'index.html';
    }
}

// Check if user is already logged in
function checkAuthState() {
    const currentUser = ArtsHub.currentUser();
    if (currentUser) {
        // User is already logged in, redirect to appropriate page
        ArtsHub.showToast(`Welcome back, ${currentUser.firstName}!`, 'success');
        setTimeout(() => {
            window.location.href = getRedirectUrl(currentUser.userType);
        }, 1500);
    }
}

// Enhanced form interactions
function initializeFormInteractions() {
    const inputs = document.querySelectorAll('input, textarea, select');
    
    inputs.forEach(input => {
        // Add floating label enhancements
        input.addEventListener('focus', () => {
            input.parentNode.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            input.parentNode.classList.remove('focused');
            if (input.value) {
                input.classList.add('has-value');
            } else {
                input.classList.remove('has-value');
            }
        });
        
        // Real-time validation feedback
        input.addEventListener('input', () => {
            clearValidationErrors(input);
        });
    });
}

function clearValidationErrors(input) {
    input.classList.remove('is-invalid');
    const feedback = input.parentNode.querySelector('.invalid-feedback');
    if (feedback) {
        feedback.remove();
    }
}

// Initialize authentication pages
document.addEventListener('DOMContentLoaded', function() {
    // Check if user is already authenticated
    checkAuthState();
    
    initializeLoginForm();
    initializeRegisterForm();
    initializePasswordToggle();
    initializePasswordStrength();
    initializeSocialLogin();
    initializeForgotPassword();
    initializeFormInteractions();
    
    // Add demo credentials hint for login page
    if (document.getElementById('loginForm')) {
        addDemoCredentialsHint();
    }
    
    console.log('Authentication page loaded successfully!');
});

function addDemoCredentialsHint() {
    const loginForm = document.getElementById('loginForm');
    if (!loginForm) return;

    const hint = document.createElement('div');
    hint.className = 'alert alert-info mt-3';
    hint.innerHTML = `
        <i class="bi bi-info-circle me-2"></i>
        <strong>Demo Credentials:</strong><br>
        Email: demo@artshub.com<br>
        Password: demo123
    `;
    
    loginForm.appendChild(hint);
}

// Add CSS for shake animation
const authStyle = document.createElement('style');
authStyle.textContent = `
    .shake {
        animation: shake 0.5s ease-in-out;
    }
    
    @keyframes shake {
        0%, 100% { transform: translateX(0); }
        25% { transform: translateX(-10px); }
        75% { transform: translateX(10px); }
    }
    
    .floating-input.focused {
        transform: scale(1.02);
        transition: transform 0.2s ease;
    }
    
    .password-strength {
        margin-top: 0.5rem;
    }
    
    .strength-bar {
        height: 4px;
        background: #E5E7EB;
        border-radius: 2px;
        overflow: hidden;
        margin-bottom: 0.25rem;
    }
    
    .strength-fill {
        height: 100%;
        transition: all 0.3s ease;
        border-radius: 2px;
    }
    
    .form-control.has-value {
        background-color: rgba(107, 70, 193, 0.02);
    }
    
    .auth-form .btn-primary:active {
        transform: translateY(-1px);
    }
`;

document.head.appendChild(authStyle);

// Export functions for demo purposes
window.authDemo = {
    fillDemoCredentials: () => {
        const emailInput = document.getElementById('loginEmail');
        const passwordInput = document.getElementById('loginPassword');
        
        if (emailInput && passwordInput) {
            emailInput.value = 'demo@artshub.com';
            passwordInput.value = 'demo123';
            
            // Trigger events to update UI
            emailInput.dispatchEvent(new Event('input'));
            passwordInput.dispatchEvent(new Event('input'));
            emailInput.dispatchEvent(new Event('blur'));
            passwordInput.dispatchEvent(new Event('blur'));
            
            ArtsHub.showToast('Demo credentials filled!', 'info');
        }
    }
};