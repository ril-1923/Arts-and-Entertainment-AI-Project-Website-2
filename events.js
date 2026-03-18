// Events Page Specific JavaScript

// Extended sample events data
const allEvents = [
    {
        id: 1,
        title: "Shakespeare in the Park",
        date: "2025-02-15",
        time: "7:30 PM",
        category: "theatre",
        image: "https://images.pexels.com/photos/109669/pexels-photo-109669.jpeg",
        description: "A magical outdoor performance of A Midsummer Night's Dream under the stars. Join us for an unforgettable evening of classic theater in a beautiful natural setting.",
        venue: "Central Park Amphitheater",
        location: "downtown",
        price: 25,
        priceRange: "low",
        duration: "2 hours 30 minutes",
        artistLineup: ["Director: David Thompson", "Lead: Sarah Williams", "Supporting: Mike Chen"],
        priceTiers: [
            { type: "General Admission", price: 25 },
            { type: "Premium Seating", price: 45 },
            { type: "VIP Experience", price: 75 }
        ]
    },
    {
        id: 2,
        title: "Jazz Fusion Night",
        date: "2025-02-18",
        time: "8:00 PM",
        category: "music",
        image: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
        description: "An evening of contemporary jazz with local and international artists. Experience the magic of improvisation and musical storytelling.",
        venue: "Blue Note Cafe",
        location: "concert-hall",
        price: 35,
        priceRange: "medium",
        duration: "3 hours",
        artistLineup: ["Marcus Johnson - Saxophone", "Lisa Park - Piano", "Carlos Santos - Bass"],
        priceTiers: [
            { type: "Standing Room", price: 25 },
            { type: "Table Seating", price: 35 },
            { type: "Front Row", price: 55 }
        ]
    },
    {
        id: 3,
        title: "Modern Art Showcase",
        date: "2025-02-20",
        time: "6:00 PM",
        category: "art",
        image: "https://images.pexels.com/photos/1263986/pexels-photo-1263986.jpeg",
        description: "Discover the latest works from emerging contemporary artists. Opening reception with artist talks and wine tasting.",
        venue: "City Gallery",
        location: "gallery",
        price: 15,
        priceRange: "low",
        duration: "All day exhibition",
        artistLineup: ["Sarah Chen", "Roberto Martinez", "Kim Nakamura"],
        priceTiers: [
            { type: "General Admission", price: 15 },
            { type: "Student/Senior", price: 10 },
            { type: "Opening Reception", price: 25 }
        ]
    },
    {
        id: 4,
        title: "Ballet Performance",
        date: "2025-02-22",
        time: "7:00 PM",
        category: "dance",
        image: "https://images.pexels.com/photos/1263986/pexels-photo-1263986.jpeg",
        description: "Classical ballet performance featuring Swan Lake. A timeless story of love, betrayal, and redemption brought to life by our talented dancers.",
        venue: "Grand Theater",
        location: "downtown",
        price: 50,
        priceRange: "medium",
        duration: "2 hours 45 minutes",
        artistLineup: ["Elena Rodriguez - Principal", "Anthony White - Principal", "Ballet Company"],
        priceTiers: [
            { type: "Balcony", price: 35 },
            { type: "Orchestra", price: 50 },
            { type: "Box Seats", price: 85 }
        ]
    },
    {
        id: 5,
        title: "Film Festival Opening",
        date: "2025-02-25",
        time: "6:30 PM",
        category: "film",
        image: "https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg",
        description: "Opening night of the annual Independent Film Festival featuring award-winning documentaries and short films.",
        venue: "Indie Cinema",
        location: "downtown",
        price: 20,
        priceRange: "low",
        duration: "4 hours",
        artistLineup: ["Various Directors", "Q&A Sessions", "Networking Reception"],
        priceTiers: [
            { type: "Film Pass", price: 20 },
            { type: "Festival Pass (3 days)", price: 45 },
            { type: "VIP Pass + Reception", price: 65 }
        ]
    },
    {
        id: 6,
        title: "Orchestra Concert",
        date: "2025-02-28",
        time: "7:30 PM",
        category: "music",
        image: "https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg",
        description: "The city orchestra performs Beethoven's Symphony No. 9 with a full choir. A powerful and moving musical experience.",
        venue: "Symphony Hall",
        location: "concert-hall",
        price: 45,
        priceRange: "medium",
        duration: "2 hours 15 minutes",
        artistLineup: ["Conductor: Maria Gonzalez", "Soprano: Jennifer Liu", "City Orchestra"],
        priceTiers: [
            { type: "Upper Balcony", price: 30 },
            { type: "Main Floor", price: 45 },
            { type: "Premium Seating", price: 70 }
        ]
    }
];

const galleryImages = [
    {
        src: "https://images.pexels.com/photos/1047442/pexels-photo-1047442.jpeg",
        alt: "Orchestra performance",
        event: "Symphony Under Stars"
    },
    {
        src: "https://images.pexels.com/photos/1263986/pexels-photo-1263986.jpeg",
        alt: "Art exhibition",
        event: "Modern Art Showcase"
    },
    {
        src: "https://images.pexels.com/photos/1105666/pexels-photo-1105666.jpeg",
        alt: "Jazz performance",
        event: "Jazz Night"
    },
    {
        src: "https://images.pexels.com/photos/109669/pexels-photo-109669.jpeg",
        alt: "Theater performance",
        event: "Shakespeare in the Park"
    },
    {
        src: "https://images.pexels.com/photos/1040160/pexels-photo-1040160.jpeg",
        alt: "Film screening",
        event: "Film Festival"
    },
    {
        src: "https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg",
        alt: "Dance performance",
        event: "Ballet Gala"
    }
];

let filteredEvents = [...allEvents];
let currentPage = 1;
const eventsPerPage = 6;

// Load and display events
function loadEvents() {
    const eventsContainer = document.getElementById('eventsList');
    if (!eventsContainer) return;

    eventsContainer.innerHTML = '';

    const startIndex = 0;
    const endIndex = currentPage * eventsPerPage;
    const eventsToShow = filteredEvents.slice(startIndex, endIndex);

    if (eventsToShow.length === 0) {
        eventsContainer.innerHTML = `
            <div class="col-12 text-center py-5">
                <i class="bi bi-calendar-x" style="font-size: 4rem; color: #6B7280;"></i>
                <h3 class="mt-3 text-muted">No events found</h3>
                <p class="text-muted">Try adjusting your filters or check back later for new events.</p>
            </div>
        `;
        return;
    }

    eventsToShow.forEach((event, index) => {
        const eventCard = createEventCard(event);
        eventCard.classList.add('fade-in-up');
        eventCard.style.animationDelay = `${index * 0.1}s`;
        eventsContainer.appendChild(eventCard);
    });

    // Update load more button
    updateLoadMoreButton();
}

function createEventCard(event) {
    const col = document.createElement('div');
    col.className = 'col-lg-4 col-md-6 mb-4';

    const formatDate = (dateString) => {
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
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

    const getCategoryClass = (category) => {
        return `category-${category}`;
    };

    col.innerHTML = `
        <div class="event-card" onclick="showEventDetails(${event.id})">
            <div class="event-image" style="background-image: url('${event.image}')">
                <div class="event-date">${formatDate(event.date)}</div>
                <div class="event-category ${getCategoryClass(event.category)}">${getCategoryIcon(event.category)} ${event.category.charAt(0).toUpperCase() + event.category.slice(1)}</div>
            </div>
            <div class="event-info">
                <h5 class="event-title">${event.title}</h5>
                <div class="event-venue">
                    <i class="bi bi-geo-alt"></i>
                    ${event.venue}
                </div>
                <p class="event-description">${event.description}</p>
            </div>
            <div class="event-footer">
                <div class="event-price">
                    ${event.price === 0 ? 'Free' : `$${event.price}`}
                    <div class="price-label">per ticket</div>
                </div>
                <button class="btn btn-primary btn-sm" onclick="event.stopPropagation(); bookEvent(${event.id})">
                    <i class="bi bi-ticket-perforated me-1"></i>Book Now
                </button>
            </div>
        </div>
    `;

    return col;
}

// Show event details in modal
function showEventDetails(eventId) {
    const event = allEvents.find(e => e.id === eventId);
    if (!event) return;

    const modal = document.getElementById('eventModal');
    const modalTitle = document.getElementById('eventModalTitle');
    const modalBody = document.getElementById('eventModalBody');
    const bookNowBtn = document.getElementById('bookNowBtn');

    modalTitle.textContent = event.title;
    
    const formatDate = (dateString) => {
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return new Date(dateString).toLocaleDateString('en-US', options);
    };

    modalBody.innerHTML = `
        <div class="event-details">
            <img src="${event.image}" alt="${event.title}" class="event-details-image">
            
            <div class="detail-section">
                <div class="detail-label">
                    <i class="bi bi-calendar"></i>
                    Date & Time
                </div>
                <div class="detail-content">
                    ${formatDate(event.date)} at ${event.time}
                </div>
            </div>
            
            <div class="detail-section">
                <div class="detail-label">
                    <i class="bi bi-geo-alt"></i>
                    Venue
                </div>
                <div class="detail-content">${event.venue}</div>
            </div>
            
            <div class="detail-section">
                <div class="detail-label">
                    <i class="bi bi-clock"></i>
                    Duration
                </div>
                <div class="detail-content">${event.duration}</div>
            </div>
            
            <div class="detail-section">
                <div class="detail-label">
                    <i class="bi bi-info-circle"></i>
                    Description
                </div>
                <div class="detail-content">${event.description}</div>
            </div>
            
            <div class="detail-section">
                <div class="detail-label">
                    <i class="bi bi-people"></i>
                    Featured Artists
                </div>
                <div class="detail-content">
                    <ul class="list-unstyled">
                        ${event.artistLineup.map(artist => `<li>• ${artist}</li>`).join('')}
                    </ul>
                </div>
            </div>
            
            <div class="price-info">
                <div class="detail-label">
                    <i class="bi bi-ticket"></i>
                    Pricing Options
                </div>
                <ul class="price-tiers">
                    ${event.priceTiers.map(tier => `
                        <li>
                            <span>${tier.type}</span>
                            <strong>$${tier.price}</strong>
                        </li>
                    `).join('')}
                </ul>
            </div>
        </div>
    `;

    // Set up book now button
    bookNowBtn.onclick = () => {
        bootstrap.Modal.getInstance(modal).hide();
        bookEvent(eventId);
    };

    // Show modal
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();
}

// Filter functionality
function initializeFilters() {
    const genreFilter = document.getElementById('genreFilter');
    const locationFilter = document.getElementById('locationFilter');
    const dateFilter = document.getElementById('dateFilter');
    const priceFilter = document.getElementById('priceFilter');

    const filters = [genreFilter, locationFilter, dateFilter, priceFilter];
    
    filters.forEach(filter => {
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });

    // Set default date to today
    if (dateFilter) {
        dateFilter.value = new Date().toISOString().split('T')[0];
    }
}

function applyFilters() {
    const genre = document.getElementById('genreFilter')?.value || '';
    const location = document.getElementById('locationFilter')?.value || '';
    const date = document.getElementById('dateFilter')?.value || '';
    const price = document.getElementById('priceFilter')?.value || '';

    filteredEvents = allEvents.filter(event => {
        const genreMatch = !genre || event.category === genre;
        const locationMatch = !location || event.location === location;
        const dateMatch = !date || event.date >= date;
        const priceMatch = !price || event.priceRange === price || (price === 'free' && event.price === 0);

        return genreMatch && locationMatch && dateMatch && priceMatch;
    });

    currentPage = 1;
    loadEvents();
    
    // Show filter results count
    showFilterResults();
}

function showFilterResults() {
    const existingResult = document.querySelector('.filter-results');
    if (existingResult) {
        existingResult.remove();
    }

    const filterSection = document.querySelector('.filter-section .container');
    const resultDiv = document.createElement('div');
    resultDiv.className = 'filter-results text-center mt-3';
    resultDiv.innerHTML = `
        <small class="text-muted">
            ${filteredEvents.length} event${filteredEvents.length !== 1 ? 's' : ''} found
            ${filteredEvents.length !== allEvents.length ? 
                `<button class="btn btn-link btn-sm p-0 ms-2" onclick="clearFilters()">
                    <i class="bi bi-x-circle"></i> Clear filters
                </button>` : ''
            }
        </small>
    `;
    
    filterSection.appendChild(resultDiv);
}

function clearFilters() {
    document.getElementById('genreFilter').value = '';
    document.getElementById('locationFilter').value = '';
    document.getElementById('dateFilter').value = '';
    document.getElementById('priceFilter').value = '';
    
    filteredEvents = [...allEvents];
    currentPage = 1;
    loadEvents();
    
    const filterResults = document.querySelector('.filter-results');
    if (filterResults) {
        filterResults.remove();
    }
}

// Load more functionality
function updateLoadMoreButton() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return;

    const totalEvents = filteredEvents.length;
    const showingEvents = currentPage * eventsPerPage;

    if (showingEvents >= totalEvents) {
        loadMoreBtn.style.display = 'none';
    } else {
        loadMoreBtn.style.display = 'inline-flex';
        loadMoreBtn.innerHTML = `
            <i class="bi bi-arrow-down-circle me-2"></i>
            Load More (${Math.min(eventsPerPage, totalEvents - showingEvents)} more)
        `;
    }
}

function loadMoreEvents() {
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (!loadMoreBtn) return;

    const originalText = ArtsHub.showLoading(loadMoreBtn);
    
    setTimeout(() => {
        currentPage++;
        loadEvents();
        ArtsHub.hideLoading(loadMoreBtn, originalText);
        
        // Scroll to new content
        setTimeout(() => {
            const newEvents = document.querySelectorAll('#eventsList .col-lg-4');
            if (newEvents.length > 0) {
                const lastOldEvent = newEvents[Math.min((currentPage - 1) * eventsPerPage - 1, newEvents.length - 1)];
                if (lastOldEvent) {
                    lastOldEvent.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
                }
            }
        }, 100);
    }, 800);
}

// Gallery functionality
function loadGallery() {
    const galleryContainer = document.getElementById('galleryGrid');
    if (!galleryContainer) return;

    galleryContainer.innerHTML = '';

    galleryImages.forEach((image, index) => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item fade-in-up';
        galleryItem.style.animationDelay = `${index * 0.1}s`;
        
        galleryItem.innerHTML = `
            <img src="${image.src}" alt="${image.alt}" class="gallery-image">
            <div class="gallery-overlay">
                <i class="bi bi-zoom-in"></i>
            </div>
        `;

        galleryItem.addEventListener('click', () => {
            showImageModal(image);
        });

        galleryContainer.appendChild(galleryItem);
    });
}

function showImageModal(image) {
    // Create and show image modal
    const modal = document.createElement('div');
    modal.className = 'modal fade';
    modal.innerHTML = `
        <div class="modal-dialog modal-lg modal-dialog-centered">
            <div class="modal-content">
                <div class="modal-header">
                    <h5 class="modal-title">${image.event}</h5>
                    <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                </div>
                <div class="modal-body text-center">
                    <img src="${image.src}" alt="${image.alt}" class="img-fluid rounded">
                </div>
            </div>
        </div>
    `;

    document.body.appendChild(modal);
    const bsModal = new bootstrap.Modal(modal);
    bsModal.show();

    modal.addEventListener('hidden.bs.modal', () => {
        modal.remove();
    });
}

// Book event function
async function bookEvent(eventId) {
    const event = allEvents.find(e => e.id === eventId);
    if (!event) return;

    if (!ArtsHub.currentUser()) {
        ArtsHub.showToast('Please log in to book tickets', 'error');
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
        return;
    }

    // Simulate booking process
    ArtsHub.showToast(`Booking "${event.title}" for ${ArtsHub.currentUser().firstName}...`);
    
    // Save booking to localStorage
    const bookings = ArtsHub.getFromLocalStorage('userBookings') || [];
    const newBooking = {
        id: Date.now(),
        eventId: event.id,
        userId: ArtsHub.currentUser().id,
        bookingDate: new Date().toISOString(),
        status: 'confirmed'
    };
    
    bookings.push(newBooking);
    ArtsHub.saveToLocalStorage('userBookings', bookings);
    
    setTimeout(() => {
        ArtsHub.showToast('Booking confirmed! Check your email for details.', 'success');
    }, 1500);
}

// Initialize events page
document.addEventListener('DOMContentLoaded', function() {
    loadEvents();
    loadGallery();
    initializeFilters();
    
    // Load more button event
    const loadMoreBtn = document.getElementById('loadMoreBtn');
    if (loadMoreBtn) {
        loadMoreBtn.addEventListener('click', loadMoreEvents);
    }
    
    // URL parameter handling
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('category');
    if (category) {
        const genreFilter = document.getElementById('genreFilter');
        if (genreFilter) {
            genreFilter.value = category;
            applyFilters();
        }
    }
    
    console.log('Events page loaded successfully!');
});

// Search functionality (bonus feature)
function initializeSearch() {
    const searchInput = document.createElement('input');
    searchInput.type = 'text';
    searchInput.className = 'form-control';
    searchInput.placeholder = 'Search events...';
    searchInput.addEventListener('input', handleSearch);
    
    // Add search to filter bar if it exists
    const filterBar = document.querySelector('.filter-bar .row');
    if (filterBar) {
        const searchCol = document.createElement('div');
        searchCol.className = 'col-lg-12 mb-3';
        searchCol.appendChild(searchInput);
        filterBar.insertBefore(searchCol, filterBar.firstChild);
    }
}

function handleSearch(e) {
    const searchTerm = e.target.value.toLowerCase().trim();
    
    if (!searchTerm) {
        applyFilters();
        return;
    }
    
    filteredEvents = allEvents.filter(event => {
        return event.title.toLowerCase().includes(searchTerm) ||
               event.description.toLowerCase().includes(searchTerm) ||
               event.venue.toLowerCase().includes(searchTerm) ||
               event.category.toLowerCase().includes(searchTerm);
    });
    
    currentPage = 1;
    loadEvents();
    showFilterResults();
}

// Export functions for global use
window.showEventDetails = showEventDetails;
window.bookEvent = bookEvent;
window.clearFilters = clearFilters;
window.loadMoreEvents = loadMoreEvents;