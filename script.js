// Hero Carousel Functionality
let currentSlide = 0;
const heroSlides = document.querySelectorAll('.hero-slide');
const heroDots = document.querySelectorAll('.hero-dot');
const heroNext = document.querySelector('.hero-next');
const heroPrev = document.querySelector('.hero-prev');
let heroAutoplay;

function showHeroSlide(index) {
    // Remove active class from all slides and dots
    heroSlides.forEach(slide => slide.classList.remove('active'));
    heroDots.forEach(dot => dot.classList.remove('active'));
    
    // Add active class to current slide and dot
    if (heroSlides[index]) {
        heroSlides[index].classList.add('active');
        heroDots[index].classList.add('active');
        currentSlide = index;
    }
}

function nextHeroSlide() {
    let next = currentSlide + 1;
    if (next >= heroSlides.length) {
        next = 0;
    }
    showHeroSlide(next);
}

function prevHeroSlide() {
    let prev = currentSlide - 1;
    if (prev < 0) {
        prev = heroSlides.length - 1;
    }
    showHeroSlide(prev);
}

function startHeroAutoplay() {
    heroAutoplay = setInterval(nextHeroSlide, 5000);
}

function stopHeroAutoplay() {
    clearInterval(heroAutoplay);
}

// Event listeners for hero carousel
if (heroNext) {
    heroNext.addEventListener('click', () => {
        nextHeroSlide();
        stopHeroAutoplay();
        startHeroAutoplay();
    });
}

if (heroPrev) {
    heroPrev.addEventListener('click', () => {
        prevHeroSlide();
        stopHeroAutoplay();
        startHeroAutoplay();
    });
}

heroDots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        showHeroSlide(index);
        stopHeroAutoplay();
        startHeroAutoplay();
    });
});

// Keyboard navigation for hero carousel
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        prevHeroSlide();
        stopHeroAutoplay();
        startHeroAutoplay();
    } else if (e.key === 'ArrowRight') {
        nextHeroSlide();
        stopHeroAutoplay();
        startHeroAutoplay();
    }
});

// Touch swipe support for hero carousel
let heroTouchStartX = 0;
let heroTouchEndX = 0;

const heroCarousel = document.querySelector('.hero-carousel');
if (heroCarousel) {
    heroCarousel.addEventListener('touchstart', (e) => {
        heroTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    heroCarousel.addEventListener('touchend', (e) => {
        heroTouchEndX = e.changedTouches[0].screenX;
        handleHeroSwipe();
    }, { passive: true });
}

function handleHeroSwipe() {
    const swipeThreshold = 50;
    const diff = heroTouchStartX - heroTouchEndX;

    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            nextHeroSlide();
        } else {
            prevHeroSlide();
        }
        stopHeroAutoplay();
        startHeroAutoplay();
    }
}

// Pause autoplay when hovering over hero
if (heroCarousel) {
    heroCarousel.addEventListener('mouseenter', stopHeroAutoplay);
    heroCarousel.addEventListener('mouseleave', startHeroAutoplay);
}

// Start hero autoplay
startHeroAutoplay();

// Smooth scrolling for navigation links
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

// Navbar background change on scroll
window.addEventListener('scroll', function() {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(255, 255, 255, 0.98)';
        navbar.style.boxShadow = '0 2px 25px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.background = '#FFFFFF';
        navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
    }
});

// Form submission
document.querySelector('.contact-form form').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = this.querySelector('input[type="text"]').value;
    const phone = this.querySelector('input[type="tel"]').value;
    const email = this.querySelector('input[type="email"]').value;
    const message = this.querySelector('textarea').value;
    
    // Create WhatsApp message
    const whatsappMessage = `Hello! I'm interested in your services.%0A%0AName: ${name}%0APhone: ${phone}%0AEmail: ${email}%0AMessage: ${message}`;
    
    // Open WhatsApp with pre-filled message
    window.open(`https://wa.me/919865032766?text=${whatsappMessage}`, '_blank');
    
    // Reset form
    this.reset();
    
    // Show success message
    alert('Thank you! Your message will be sent via WhatsApp.');
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe service cards
document.querySelectorAll('.service-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Observe gallery items
document.querySelectorAll('.gallery-item').forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(item);
});

// Observe info cards
document.querySelectorAll('.info-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateX(-30px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// View More Projects functionality
const viewMoreBtn = document.getElementById('viewMoreBtn');
if (viewMoreBtn) {
    viewMoreBtn.addEventListener('click', function() {
        const hiddenProjects = document.querySelectorAll('.hidden-project');
        hiddenProjects.forEach(project => {
            project.style.display = 'block';
            project.classList.remove('hidden-project');
            // Trigger animation
            setTimeout(() => {
                project.style.opacity = '1';
                project.style.transform = 'translateY(0)';
            }, 10);
        });
        // Hide the button after showing all
        this.classList.add('hide');
    });
}

// 3D Carousel Functionality
document.addEventListener('DOMContentLoaded', function() {
    const carouselItems = document.querySelectorAll('.carousel-item');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const indicators = document.querySelectorAll('.indicator');
    let currentIndex = 0;
    let isAnimating = false;
    const totalItems = carouselItems.length;

    // Function to update carousel position
    function updateCarousel() {
        if (isAnimating) return;
        isAnimating = true;

        carouselItems.forEach((item, index) => {
            // Remove all position classes
            item.classList.remove('active', 'prev', 'next', 'far-prev', 'far-next');
            
            // Calculate relative position
            let position = index - currentIndex;
            
            // Handle wrapping
            if (position < -Math.floor(totalItems / 2)) {
                position += totalItems;
            } else if (position > Math.ceil(totalItems / 2)) {
                position -= totalItems;
            }
            
            // Apply appropriate class based on position
            if (position === 0) {
                item.classList.add('active');
            } else if (position === -1) {
                item.classList.add('prev');
            } else if (position === 1) {
                item.classList.add('next');
            } else if (position === -2) {
                item.classList.add('far-prev');
            } else if (position === 2) {
                item.classList.add('far-next');
            }
        });

        // Update indicators
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle('active', index === currentIndex);
        });

        setTimeout(() => {
            isAnimating = false;
        }, 800);
    }

    // Navigate to specific index
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }

    // Next slide
    function nextSlide() {
        currentIndex = (currentIndex + 1) % totalItems;
        updateCarousel();
    }

    // Previous slide
    function prevSlide() {
        currentIndex = (currentIndex - 1 + totalItems) % totalItems;
        updateCarousel();
    }

    // Event listeners
    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    // Indicator click events
    indicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => goToSlide(index));
    });

    // Keyboard navigation
    document.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowLeft') {
            prevSlide();
        } else if (e.key === 'ArrowRight') {
            nextSlide();
        }
    });

    // Auto-rotate carousel (optional)
    let autoRotate = setInterval(nextSlide, 5000);

    // Pause auto-rotate on hover
    const carouselContainer = document.querySelector('.carousel-container');
    if (carouselContainer) {
        carouselContainer.addEventListener('mouseenter', () => {
            clearInterval(autoRotate);
        });

        carouselContainer.addEventListener('mouseleave', () => {
            autoRotate = setInterval(nextSlide, 5000);
        });
    }

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    if (carouselContainer) {
        carouselContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        carouselContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        const diff = touchStartX - touchEndX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                nextSlide();
            } else {
                prevSlide();
            }
        }
    }

    // Initialize carousel
    updateCarousel();
});
