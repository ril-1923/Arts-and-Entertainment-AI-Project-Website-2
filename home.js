// Home Page Specific JavaScript

// Sample data
const sampleEvents = [
    {
        id: 1,
        title: "Shakespeare in the Park",
        date: "2025-02-15",
        category: "theatre",
        image: "https://images.pexels.com/photos/109669/pexels-photo-109669.jpeg",
        description: "A magical outdoor performance of A Midsummer Night's Dream under the stars.",
        venue: "Central Park Amphitheater",
        price: 25,
        featured: true
    },
    {
        id: 2,
        title: "Jazz Fusion Night",
        date: "2025-02-18",
        category: "music",
        image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
        description: "An evening of contemporary jazz with local and international artists.",
        venue: "Blue Note Cafe",
        price: 35,
        featured: true
    },
    {
        id: 3,
        title: "Modern Art Showcase",
        date: "2025-02-20",
        category: "art",
        image: "https://images.pexels.com/photos/1263986/pexels-photo-1263986.jpeg",
        description: "Discover the latest works from emerging contemporary artists.",
        venue: "City Gallery",
        price: 15,
        featured: true
    },
    {
        id: 4,
        title: "Ballet Performance",
        date: "2025-02-22",
        category: "dance",
        image: "https://images.pexels.com/photos/1263986/pexels-photo-1263986.jpeg",
        description: "Classical ballet performance featuring Swan Lake.",
        venue: "Grand Theater",
        price: 50,
        featured: true
    }
];

const sampleArtists = [
    {
        id: 1,
        name: "Elena Rodriguez",
        specialty: "Contemporary Dance",
        image: "https://images.pexels.com/photos/1263986/pexels-photo-1263986.jpeg",
        bio: "Elena is a renowned contemporary dancer who has performed with major dance companies worldwide. Her innovative choreography blends traditional and modern techniques."
    },
    {
        id: 2,
        name: "Marcus Johnson",
        specialty: "Jazz Musician",
        image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
        bio: "Marcus is a saxophonist and composer known for his unique fusion of jazz, blues, and world music. He has released five critically acclaimed albums."
    },
    {
        id: 3,
        name: "Sarah Chen",
        specialty: "Visual Artist",
        image: "https://images.pexels.com/photos/1263986/pexels-photo-1263986.jpeg",
        bio: "Sarah's paintings explore themes of identity and urban life. Her work has been featured in galleries across the country and won numerous awards."
    },
    {
        id: 4,
        name: "David Thompson",
        specialty: "Theater Director",
        image: "https://images.pexels.com/photos/109669/pexels-photo-109669.jpeg",
        bio: "David has directed over 50 theatrical productions, from Shakespeare to contemporary dramas. His innovative staging brings classic stories to modern audiences."
    }
];

// Load upcoming events
function loadUpcomingEvents() {
    const eventsContainer = document.getElementById('upcomingEvents');
    if (!eventsContainer) return;

    eventsContainer.innerHTML = '';

    const featuredEvents = sampleEvents.filter(event => event.featured).slice(0, 4);

    featuredEvents.forEach((event, index) => {
        const eventCard = createEventCard(event);
        eventCard.classList.add('fade-in-up');
        eventCard.style.animationDelay = `${index * 0.2}s`;
        eventsContainer.appendChild(eventCard);
    });
}

function createEventCard(event) {
    const col = document.createElement('div');
    col.className = 'col-lg-3 col-md-6 mb-4';

    const formatDate = (dateString) => {
        const options = { month: 'short', day: 'numeric' };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    const getCategoryIcon = (category) => {
        const icons = {
            theatre: '🎭',
            music: '🎵',
            art: '🎨',
            dance: '💃',
            film: '🎬'
        };
        return icons[category] || '🎪';
    };

    col.innerHTML = `
        <div class="event-card">
            <div class="event-image" style="background-image: url('${event.image}')">
                <div class="event-date">${formatDate(event.date)}</div>
                <div class="event-category">${getCategoryIcon(event.category)} ${event.category.charAt(0).toUpperCase() + event.category.slice(1)}</div>
            </div>
            <div class="event-info">
                <h5 class="event-title">${event.title}</h5>
                <p class="event-description">${event.description}</p>
            </div>
            <div class="event-footer">
                <div class="event-price">
                    ${event.price === 0 ? 'Free' : `$${event.price}`}
                    <div class="price-label">per ticket</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="bookEvent(${event.id})">
                    <i class="bi bi-ticket-perforated me-1"></i>Book Now
                </button>
            </div>
        </div>
    `;

    return col;
}

// Load featured artists
function loadFeaturedArtists() {
    const artistsContainer = document.getElementById('featuredArtists');
    if (!artistsContainer) return;

    artistsContainer.innerHTML = '';

    sampleArtists.forEach((artist, index) => {
        const artistCard = createArtistCard(artist);
        artistCard.classList.add('fade-in-up');
        artistCard.style.animationDelay = `${index * 0.2}s`;
        artistsContainer.appendChild(artistCard);
    });
}

function createArtistCard(artist) {
    const col = document.createElement('div');
    col.className = 'col-lg-3 col-md-6 mb-4';

    col.innerHTML = `
        <div class="artist-card">
            <img src="${artist.image}" alt="${artist.name}" class="artist-image">
            <div class="artist-overlay">
                <div class="artist-name">${artist.name}</div>
                <div class="artist-specialty">${artist.specialty}</div>
                <div class="artist-bio">${artist.bio}</div>
            </div>
        </div>
    `;

    return col;
}

// Newsletter subscription
function initializeNewsletter() {
    const newsletterForm = document.getElementById('newsletterForm');
    if (!newsletterForm) return;

    newsletterForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const emailInput = newsletterForm.querySelector('input[type="email"]');
        const submitBtn = newsletterForm.querySelector('button[type="submit"]');
        const email = emailInput.value.trim();

        if (!validateEmail(email)) {
            showToast('Please enter a valid email address', 'error');
            return;
        }

        try {
            const originalText = showLoading(submitBtn);
            
            const response = await ArtsHub.apiCall('/api/newsletter', 'POST', { email });
            
            if (response.success) {
                showToast(response.message);
                emailInput.value = '';
                
                // Save subscription to localStorage
                const subscriptions = ArtsHub.getFromLocalStorage('newsletterSubscriptions') || [];
                subscriptions.push({ email, date: new Date().toISOString() });
                ArtsHub.saveToLocalStorage('newsletterSubscriptions', subscriptions);
            }
        } catch (error) {
            showToast('Failed to subscribe. Please try again.', 'error');
        } finally {
            hideLoading(submitBtn);
        }
    });
}

// Book event function
async function bookEvent(eventId) {
    const event = sampleEvents.find(e => e.id === eventId);
    if (!event) return;

    if (!ArtsHub.currentUser()) {
        showToast('Please log in to book tickets', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }

    // Simulate booking process
    showToast(`Redirecting to booking for "${event.title}"...`);
    
    // In a real application, this would redirect to a booking system
    setTimeout(() => {
        showToast('Booking system integration coming soon!', 'info');
    }, 2000);
}

// Parallax effect for hero section
function initializeParallax() {
    const heroImage = document.querySelector('.hero-image');
    if (!heroImage) return;

    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        const parallaxSpeed = 0.5;
        heroImage.style.transform = `translateY(${scrolled * parallaxSpeed}px)`;
    });
}

// Auto-play carousel with pause on hover
function initializeCarousel() {
    const carousel = document.getElementById('highlightsCarousel');
    if (!carousel) return;

    const carouselInstance = new bootstrap.Carousel(carousel, {
        interval: 5000,
        ride: 'carousel'
    });

    // Pause on hover
    carousel.addEventListener('mouseenter', () => {
        carouselInstance.pause();
    });

    carousel.addEventListener('mouseleave', () => {
        carouselInstance.cycle();
    });
}

// Initialize home page
document.addEventListener('DOMContentLoaded', function() {
    loadUpcomingEvents();
    loadFeaturedArtists();
    initializeNewsletter();
    initializeParallax();
    initializeCarousel();
    
    // Add stagger animation to sections
    const sections = document.querySelectorAll('section');
    sections.forEach((section, index) => {
        section.style.animationDelay = `${index * 0.1}s`;
    });
    
    console.log('Home page loaded successfully!');
});

// Smooth reveal animation on scroll
function revealOnScroll() {
    const reveals = document.querySelectorAll('.fade-in-up, .fade-in, .slide-in-left, .slide-in-right');
    
    reveals.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('reveal');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);

// Initialize reveal on load
document.addEventListener('DOMContentLoaded', revealOnScroll);

// Export functions for global use
window.bookEvent = bookEvent;