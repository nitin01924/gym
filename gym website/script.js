// Enhanced JavaScript for GT-Fitness Website with Auto Image Carousel

document.addEventListener('DOMContentLoaded', function() {
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile menu toggle
    const menuToggle = document.querySelector('.menu-toggle');
    const navMenu = document.querySelector('.nav-menu');

    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (!menuToggle.contains(e.target) && !navMenu.contains(e.target)) {
            navMenu.classList.remove('active');
        }
    });

    // AUTO IMAGE CAROUSEL FOR WHY CHOOSE SECTION (scoped to container)
    const imageCarousel = document.querySelector('.image-carousel');
    const carouselImages = imageCarousel ? imageCarousel.querySelectorAll('.carousel-image') : [];
    const carouselDots = imageCarousel ? imageCarousel.querySelectorAll('.dot') : [];
    const prevBtn = imageCarousel ? imageCarousel.querySelector('.prev-btn') : null;
    const nextBtn = imageCarousel ? imageCarousel.querySelector('.next-btn') : null;
    
    let currentImageIndex = 0;
    let autoSlideInterval;

    function showImage(index) {
        // First, remove active class from ALL images and reset their positions
        carouselImages.forEach((img, i) => {
            img.classList.remove('active');
            // Reset all images to bottom position
            img.style.transform = 'translateY(100%)';
            img.style.opacity = '0';
            img.style.zIndex = '1';
        });
        
        // Remove active class from all dots
        carouselDots.forEach(dot => dot.classList.remove('active'));
        
        // After a brief delay, show the new image with animation
        setTimeout(() => {
            const activeImage = carouselImages[index];
            activeImage.style.zIndex = '2';
            activeImage.classList.add('active');
            activeImage.style.transform = 'translateY(0)';
            activeImage.style.opacity = '1';
            
            // Activate corresponding dot
            if (carouselDots[index]) {
                carouselDots[index].classList.add('active');
            }
            
            currentImageIndex = index;
        }, 50); // Small delay to ensure CSS transitions work properly
    }

    function nextImage() {
        const nextIndex = (currentImageIndex + 1) % carouselImages.length;
        showImage(nextIndex);
    }

    function prevImage() {
        const prevIndex = (currentImageIndex - 1 + carouselImages.length) % carouselImages.length;
        showImage(prevIndex);
    }

    function startAutoSlide() {
        autoSlideInterval = setInterval(nextImage, 3000); // Auto transition every 1.5 seconds
    }

    function stopAutoSlide() {
        clearInterval(autoSlideInterval);
    }

    // Event listeners for manual navigation
    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            stopAutoSlide();
            nextImage();
            startAutoSlide(); // Restart auto-slide after manual interaction
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            stopAutoSlide();
            prevImage();
            startAutoSlide(); // Restart auto-slide after manual interaction
        });
    }

    // Dot navigation
    carouselDots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            stopAutoSlide();
            showImage(index);
            startAutoSlide(); // Restart auto-slide after manual interaction
        });
    });

    // Pause auto-slide when hovering over carousel (no-op on touch devices)
    if (imageCarousel) {
        imageCarousel.addEventListener('mouseenter', stopAutoSlide);
        imageCarousel.addEventListener('mouseleave', () => {
            if (carouselImages.length > 1) startAutoSlide();
        });
    }

    // Initialize carousel - show first image immediately (mobile-safe)
    function initializeCarousel() {
        carouselImages.forEach((img, i) => {
            if (i === 0) {
                img.classList.add('active');
                img.style.opacity = '1';
                img.style.transform = 'translateY(0)';
                img.style.zIndex = '2';
            } else {
                img.classList.remove('active');
                img.style.opacity = '0';
                img.style.transform = 'translateY(100%)';
                img.style.zIndex = '1';
            }
        });
        
        carouselDots.forEach((dot, i) => {
            if (i === 0) dot.classList.add('active'); else dot.classList.remove('active');
        });
        
        currentImageIndex = 0;
    }

    // Initialize the carousel when page loads
    if (carouselImages.length > 0) {
        initializeCarousel();
        if (carouselImages.length > 1) {
            startAutoSlide();
        }
    }

    // TESTIMONIAL CAROUSEL
    let currentTestimonial = 0;
    const testimonialTrack = document.querySelector('.testimonial-track');
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    const testimonialIndicators = document.querySelectorAll('.testimonial-indicators .indicator');
    const testimonialPrev = document.querySelector('.testimonial-nav .prev-btn');
    const testimonialNext = document.querySelector('.testimonial-nav .next-btn');
    let testimonialInterval;

    function showTestimonial(index) {
        // Calculate the transform value to slide the track
        const slideAmount = -(index * 33.333); // Each card is 33.333% width
        testimonialTrack.style.transform = `translateX(${slideAmount}%)`;

        // Update indicators
        testimonialIndicators.forEach((indicator, i) => {
            indicator.classList.remove('active');
            if (i === index) {
                indicator.classList.add('active');
            }
        });

        currentTestimonial = index;
    }

    function nextTestimonial() {
        const next = (currentTestimonial + 1) % testimonialCards.length;
        showTestimonial(next);
    }

    function prevTestimonial() {
        const prev = (currentTestimonial - 1 + testimonialCards.length) % testimonialCards.length;
        showTestimonial(prev);
    }

    function startTestimonialAutoSlide() {
        testimonialInterval = setInterval(nextTestimonial, 2000); // Auto slide every 2 seconds
    }

    function stopTestimonialAutoSlide() {
        clearInterval(testimonialInterval);
    }

    // Testimonial navigation event listeners
    if (testimonialNext) {
        testimonialNext.addEventListener('click', () => {
            stopTestimonialAutoSlide();
            nextTestimonial();
            startTestimonialAutoSlide(); // Restart auto-slide after manual interaction
        });
    }

    if (testimonialPrev) {
        testimonialPrev.addEventListener('click', () => {
            stopTestimonialAutoSlide();
            prevTestimonial();
            startTestimonialAutoSlide(); // Restart auto-slide after manual interaction
        });
    }

    // Testimonial indicator clicks
    testimonialIndicators.forEach((indicator, index) => {
        indicator.addEventListener('click', () => {
            stopTestimonialAutoSlide();
            showTestimonial(index);
            startTestimonialAutoSlide(); // Restart auto-slide after manual interaction
        });
    });

    // Pause auto-slide when hovering over carousel
    const testimonialCarousel = document.querySelector('.testimonial-carousel');
    if (testimonialCarousel) {
        testimonialCarousel.addEventListener('mouseenter', stopTestimonialAutoSlide);
        testimonialCarousel.addEventListener('mouseleave', startTestimonialAutoSlide);
    }

    // Initialize testimonial carousel
    if (testimonialCards.length > 0) {
        showTestimonial(0); // Show first testimonial
        if (testimonialCards.length > 1) {
            startTestimonialAutoSlide(); // Start auto-sliding
        }
    }

    // CONTACT FORM
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const data = Object.fromEntries(formData);
            
            // Show success notification
            showNotification('Message sent successfully! We\'ll get back to you soon.', 'success');
            
            // Reset form
            this.reset();
        });
    }

    // VIDEO MODAL
    const videoBtn = document.querySelector('.video-btn');
    if (videoBtn) {
        videoBtn.addEventListener('click', function(e) {
            e.preventDefault();
            showVideoModal();
        });
    }

    function showVideoModal() {
        const modal = document.createElement('div');
        modal.className = 'video-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <div class="video-placeholder">
                    <div class="video-icon">▶</div>
                    <h3>Workout Video</h3>
                    <p>Experience the energy and motivation of our gym community</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal functionality
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => {
            modal.remove();
        });
        
        // Close on outside click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });
    }

    // NOTIFICATION SYSTEM
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Hide and remove notification
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 3000);
    }

    // SCROLL TO TOP BUTTON
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.innerHTML = '↑';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    document.body.appendChild(scrollTopBtn);

    // Show/hide scroll to top button
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }
    });

    // Scroll to top functionality
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // SMOOTH SCROLLING FOR ANCHOR LINKS
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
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

    // IMAGE LOADING ANIMATION
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        if (img.complete) {
            img.classList.add('loaded');
        } else {
            img.addEventListener('load', () => {
                img.classList.add('loaded');
            });
        }
    });

    // ANIMATE ELEMENTS ON SCROLL
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.habits-content, .why-feature, .transformation-card, .pricing-card');
    animateElements.forEach(el => {
        observer.observe(el);
    });
});