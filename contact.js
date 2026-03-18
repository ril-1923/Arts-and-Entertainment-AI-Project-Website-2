// Contact Page Specific JavaScript

// Star rating functionality
function initializeStarRating() {
    const starRating = document.getElementById('starRating');
    if (!starRating) return;

    const stars = starRating.querySelectorAll('i');
    let currentRating = 0;

    stars.forEach((star, index) => {
        star.addEventListener('mouseenter', () => {
            highlightStars(index + 1);
        });

        star.addEventListener('mouseleave', () => {
            highlightStars(currentRating);
        });

        star.addEventListener('click', () => {
            currentRating = index + 1;
            highlightStars(currentRating);
            starRating.dataset.rating = currentRating;
        });
    });

    function highlightStars(rating) {
        stars.forEach((star, index) => {
            if (index < rating) {
                star.classList.remove('bi-star');
                star.classList.add('bi-star-fill', 'active');
            } else {
                star.classList.remove('bi-star-fill', 'active');
                star.classList.add('bi-star');
            }
        });
    }
}

// Contact form handler
function initializeContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formData = new FormData(contactForm);
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        
        const data = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            subject: document.getElementById('contactSubject').value,
            message: document.getElementById('contactMessage').value
        };

        // Validate form
        if (!validateContactForm(data)) {
            return;
        }

        try {
            const originalText = ArtsHub.showLoading(submitBtn);
            
            const response = await ArtsHub.apiCall('/api/contact', 'POST', data);
            
            if (response.success) {
                ArtsHub.showToast(response.message);
                contactForm.reset();
                
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('contactModal'));
                modal.hide();
                
                // Save to localStorage
                saveContactSubmission(data);
            }
        } catch (error) {
            ArtsHub.showToast('Failed to send message. Please try again.', 'error');
        } finally {
            ArtsHub.hideLoading(submitBtn);
        }
    });
}

// Artist form handler
function initializeArtistForm() {
    const artistForm = document.getElementById('artistForm');
    if (!artistForm) return;

    artistForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = artistForm.querySelector('button[type="submit"]');
        
        const data = {
            name: document.getElementById('artistName').value,
            email: document.getElementById('artistEmail').value,
            type: document.getElementById('artistType').value,
            portfolioLink: document.getElementById('portfolioLink').value,
            bio: document.getElementById('artistBio').value
        };

        // Handle file uploads
        const fileInput = document.getElementById('artworkUpload');
        const files = Array.from(fileInput.files);

        // Validate form
        if (!validateArtistForm(data)) {
            return;
        }

        try {
            const originalText = ArtsHub.showLoading(submitBtn);
            
            // Simulate file upload process
            if (files.length > 0) {
                ArtsHub.showToast(`Uploading ${files.length} file${files.length > 1 ? 's' : ''}...`, 'info');
                await new Promise(resolve => setTimeout(resolve, 2000));
            }
            
            const response = await ArtsHub.apiCall('/api/artist-application', 'POST', data);
            
            if (response.success) {
                ArtsHub.showToast(response.message);
                artistForm.reset();
                
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('artistModal'));
                modal.hide();
                
                // Save to localStorage
                saveArtistApplication(data);
            }
        } catch (error) {
            ArtsHub.showToast('Failed to submit application. Please try again.', 'error');
        } finally {
            ArtsHub.hideLoading(submitBtn);
        }
    });
}

// Feedback form handler
function initializeFeedbackForm() {
    const feedbackForm = document.getElementById('feedbackForm');
    if (!feedbackForm) return;

    feedbackForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const submitBtn = feedbackForm.querySelector('button[type="submit"]');
        const starRating = document.getElementById('starRating');
        
        const data = {
            name: document.getElementById('feedbackName').value,
            email: document.getElementById('feedbackEmail').value,
            rating: starRating?.dataset.rating || 0,
            message: document.getElementById('feedbackMessage').value
        };

        // Validate form
        if (!validateFeedbackForm(data)) {
            return;
        }

        try {
            const originalText = ArtsHub.showLoading(submitBtn);
            
            const response = await ArtsHub.apiCall('/api/feedback', 'POST', data);
            
            if (response.success) {
                ArtsHub.showToast(response.message);
                feedbackForm.reset();
                
                // Reset star rating
                if (starRating) {
                    starRating.dataset.rating = '0';
                    starRating.querySelectorAll('i').forEach(star => {
                        star.classList.remove('bi-star-fill', 'active');
                        star.classList.add('bi-star');
                    });
                }
                
                // Close modal
                const modal = bootstrap.Modal.getInstance(document.getElementById('feedbackModal'));
                modal.hide();
                
                // Save to localStorage
                saveFeedbackSubmission(data);
            }
        } catch (error) {
            ArtsHub.showToast('Failed to submit feedback. Please try again.', 'error');
        } finally {
            ArtsHub.hideLoading(submitBtn);
        }
    });
}

// Form validation functions
function validateContactForm(data) {
    if (!data.name.trim()) {
        ArtsHub.showToast('Please enter your name', 'error');
        return false;
    }
    
    if (!ArtsHub.validateEmail(data.email)) {
        ArtsHub.showToast('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!data.subject) {
        ArtsHub.showToast('Please select a subject', 'error');
        return false;
    }
    
    if (!data.message.trim()) {
        ArtsHub.showToast('Please enter your message', 'error');
        return false;
    }
    
    return true;
}

function validateArtistForm(data) {
    if (!data.name.trim()) {
        ArtsHub.showToast('Please enter your name', 'error');
        return false;
    }
    
    if (!ArtsHub.validateEmail(data.email)) {
        ArtsHub.showToast('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!data.type) {
        ArtsHub.showToast('Please select your artist type', 'error');
        return false;
    }
    
    if (!data.bio.trim()) {
        ArtsHub.showToast('Please provide your bio and experience', 'error');
        return false;
    }
    
    if (data.portfolioLink && !isValidUrl(data.portfolioLink)) {
        ArtsHub.showToast('Please enter a valid portfolio URL', 'error');
        return false;
    }
    
    return true;
}

function validateFeedbackForm(data) {
    if (!data.name.trim()) {
        ArtsHub.showToast('Please enter your name', 'error');
        return false;
    }
    
    if (!ArtsHub.validateEmail(data.email)) {
        ArtsHub.showToast('Please enter a valid email address', 'error');
        return false;
    }
    
    if (!data.rating || data.rating < 1) {
        ArtsHub.showToast('Please provide a rating', 'error');
        return false;
    }
    
    if (!data.message.trim()) {
        ArtsHub.showToast('Please enter your feedback message', 'error');
        return false;
    }
    
    return true;
}

function isValidUrl(string) {
    try {
        new URL(string);
        return true;
    } catch (_) {
        return false;
    }
}

// Local storage functions
function saveContactSubmission(data) {
    const submissions = ArtsHub.getFromLocalStorage('contactSubmissions') || [];
    submissions.push({
        ...data,
        id: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'sent'
    });
    ArtsHub.saveToLocalStorage('contactSubmissions', submissions);
}

function saveArtistApplication(data) {
    const applications = ArtsHub.getFromLocalStorage('artistApplications') || [];
    applications.push({
        ...data,
        id: Date.now(),
        timestamp: new Date().toISOString(),
        status: 'pending'
    });
    ArtsHub.saveToLocalStorage('artistApplications', applications);
}

function saveFeedbackSubmission(data) {
    const feedback = ArtsHub.getFromLocalStorage('feedbackSubmissions') || [];
    feedback.push({
        ...data,
        id: Date.now(),
        timestamp: new Date().toISOString()
    });
    ArtsHub.saveToLocalStorage('feedbackSubmissions', feedback);
}

// Interactive map functionality
function initializeMap() {
    const mapPlaceholder = document.querySelector('.map-placeholder');
    if (!mapPlaceholder) return;

    mapPlaceholder.addEventListener('click', () => {
        // In a real application, this would open Google Maps
        const address = '123 Arts District, Creative City 12345';
        const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
        
        ArtsHub.showToast('Opening in Google Maps...', 'info');
        
        // Simulate opening maps
        setTimeout(() => {
            window.open(mapsUrl, '_blank');
        }, 1000);
    });
}

// Social media feed simulation
function initializeSocialFeed() {
    const instagramFeed = document.querySelector('.instagram-feed .social-content');
    const youtubeFeed = document.querySelector('.youtube-feed .social-content');

    // Simulate real-time updates
    if (instagramFeed) {
        setInterval(() => {
            updateInstagramFeed(instagramFeed);
        }, 30000); // Update every 30 seconds
    }

    if (youtubeFeed) {
        const videoPreview = youtubeFeed.querySelector('.video-preview');
        if (videoPreview) {
            videoPreview.addEventListener('click', () => {
                ArtsHub.showToast('Opening video player...', 'info');
                // In a real app, this would open the video
            });
        }
    }
}

function updateInstagramFeed(feedElement) {
    const timeElement = feedElement.querySelector('small');
    if (timeElement) {
        // Update timestamp
        const randomMinutes = Math.floor(Math.random() * 60) + 1;
        timeElement.textContent = `${randomMinutes} minutes ago`;
    }
}

// File upload preview
function initializeFileUpload() {
    const fileInput = document.getElementById('artworkUpload');
    if (!fileInput) return;

    fileInput.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        // Remove existing preview
        const existingPreview = document.querySelector('.file-preview');
        if (existingPreview) {
            existingPreview.remove();
        }

        // Create preview container
        const previewContainer = document.createElement('div');
        previewContainer.className = 'file-preview mt-3';
        
        const previewGrid = document.createElement('div');
        previewGrid.className = 'row';
        
        files.slice(0, 3).forEach((file, index) => {
            if (file.type.startsWith('image/')) {
                const col = document.createElement('div');
                col.className = 'col-4';
                
                const reader = new FileReader();
                reader.onload = (e) => {
                    col.innerHTML = `
                        <div class="preview-item">
                            <img src="${e.target.result}" alt="Preview" class="img-fluid rounded">
                            <div class="preview-overlay">
                                <small>${file.name}</small>
                            </div>
                        </div>
                    `;
                };
                reader.readAsDataURL(file);
                
                previewGrid.appendChild(col);
            }
        });
        
        if (files.length > 3) {
            const moreCol = document.createElement('div');
            moreCol.className = 'col-12 text-center mt-2';
            moreCol.innerHTML = `<small class="text-muted">+${files.length - 3} more files</small>`;
            previewGrid.appendChild(moreCol);
        }
        
        previewContainer.appendChild(previewGrid);
        fileInput.parentNode.appendChild(previewContainer);
    });
}

// Venue interactions
function initializeVenueInteractions() {
    const venueItems = document.querySelectorAll('.venue-item');
    
    venueItems.forEach(item => {
        item.addEventListener('click', () => {
            const venueName = item.querySelector('h5').textContent;
            ArtsHub.showToast(`More information about ${venueName} coming soon!`, 'info');
        });
    });
}

// Social card interactions
function initializeSocialInteractions() {
    const socialPosts = document.querySelectorAll('.social-post, .video-preview');
    
    socialPosts.forEach(post => {
        post.addEventListener('click', () => {
            const isVideo = post.classList.contains('video-preview');
            const message = isVideo ? 'Opening video...' : 'Opening post...';
            ArtsHub.showToast(message, 'info');
        });
    });
}

// Floating labels enhancement
function enhanceFloatingLabels() {
    const floatingInputs = document.querySelectorAll('.floating-input input, .floating-input textarea, .floating-input select');
    
    floatingInputs.forEach(input => {
        // Check if field has value on page load
        if (input.value && input.value !== '') {
            input.classList.add('has-value');
        }
        
        input.addEventListener('input', () => {
            if (input.value && input.value !== '') {
                input.classList.add('has-value');
            } else {
                input.classList.remove('has-value');
            }
        });
        
        input.addEventListener('focus', () => {
            input.parentNode.classList.add('focused');
        });
        
        input.addEventListener('blur', () => {
            input.parentNode.classList.remove('focused');
        });
    });
}

// Modal animations
function initializeModalAnimations() {
    const modals = document.querySelectorAll('.modal');
    
    modals.forEach(modal => {
        modal.addEventListener('show.bs.modal', () => {
            modal.querySelector('.modal-content').style.animation = 'slideInUp 0.3s ease-out';
        });
        
        modal.addEventListener('hide.bs.modal', () => {
            modal.querySelector('.modal-content').style.animation = 'slideOutDown 0.3s ease-in';
        });
    });
}

// Auto-resize textarea
function initializeAutoResize() {
    const textareas = document.querySelectorAll('textarea');
    
    textareas.forEach(textarea => {
        textarea.addEventListener('input', () => {
            textarea.style.height = 'auto';
            textarea.style.height = textarea.scrollHeight + 'px';
        });
    });
}

// Contact option card interactions
function initializeContactCards() {
    const contactCards = document.querySelectorAll('.contact-card');
    
    contactCards.forEach(card => {
        card.addEventListener('mouseenter', () => {
            // Add subtle scale animation
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize contact page
document.addEventListener('DOMContentLoaded', function() {
    initializeStarRating();
    initializeContactForm();
    initializeArtistForm();
    initializeFeedbackForm();
    initializeMap();
    initializeSocialFeed();
    initializeFileUpload();
    initializeVenueInteractions();
    initializeSocialInteractions();
    enhanceFloatingLabels();
    initializeModalAnimations();
    initializeAutoResize();
    initializeContactCards();
    
    // Password toggle for any password fields
    const passwordToggles = document.querySelectorAll('.password-toggle');
    passwordToggles.forEach(toggle => {
        toggle.addEventListener('click', () => {
            const input = toggle.previousElementSibling;
            const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
            input.setAttribute('type', type);
            
            const icon = toggle.querySelector('i');
            icon.classList.toggle('bi-eye');
            icon.classList.toggle('bi-eye-slash');
        });
    });
    
    console.log('Contact page loaded successfully!');
});

// CSS animations for modals
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translate3d(0, 30px, 0);
        }
        to {
            opacity: 1;
            transform: translate3d(0, 0, 0);
        }
    }
    
    @keyframes slideOutDown {
        from {
            opacity: 1;
            transform: translate3d(0, 0, 0);
        }
        to {
            opacity: 0;
            transform: translate3d(0, 30px, 0);
        }
    }
    
    .floating-input.focused label {
        color: var(--primary-color);
    }
    
    .floating-input input.has-value + label,
    .floating-input textarea.has-value + label,
    .floating-input select.has-value + label {
        transform: translateY(-20px) scale(0.875);
        color: var(--primary-color);
    }
    
    .preview-item {
        position: relative;
        border-radius: 8px;
        overflow: hidden;
        margin-bottom: 1rem;
    }
    
    .preview-overlay {
        position: absolute;
        bottom: 0;
        left: 0;
        right: 0;
        background: linear-gradient(transparent, rgba(0, 0, 0, 0.7));
        color: white;
        padding: 0.5rem;
        font-size: 0.75rem;
    }
`;
document.head.appendChild(style);