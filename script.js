// Mobile Navigation Toggle
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navbar = document.getElementById('navbar');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth Scroll with Offset for Fixed Navbar
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const navbarHeight = navbar.offsetHeight;
            const targetPosition = targetElement.offsetTop - navbarHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Intersection Observer for Fade-in Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all cards and sections
const animateElements = document.querySelectorAll('.branch-card, .menu-card, .dish-card, .culture-card, .feature-card, .contact-card');
animateElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Party Hall Booking Form Submission
const bookingForm = document.getElementById('bookingForm');

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(bookingForm);
    const data = {};
    formData.forEach((value, key) => {
        data[key] = value;
    });
    
    // Create WhatsApp message
    const message = `
🎉 *New Party Hall Booking Request* 🎉

👤 *Name:* ${data.fullName}
📱 *Phone:* ${data.phone}
💬 *WhatsApp:* ${data.whatsapp}
📅 *Date:* ${data.eventDate}
⏰ *Time:* ${data.eventTime}
👥 *Guests:* ${data.guests}
🎊 *Occasion:* ${data.occasion}
📍 *Branch:* ${data.branch}
${data.requirements ? `\n📝 *Special Requirements:*\n${data.requirements}` : ''}

Please confirm availability. Thank you!
    `.trim();
    
    // Get the phone number based on selected branch
    let whatsappNumber = '917060481725'; // Default to Ara Ghar
    if (data.branch === 'dharampur') {
        whatsappNumber = '918445566466';
    } else if (data.branch === 'patel-nagar') {
        whatsappNumber = '918791096125';
    }
    
    // Create WhatsApp URL
    const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    
    // Open WhatsApp
    window.open(whatsappURL, '_blank');
    
    // Show success message
    alert('Redirecting to WhatsApp... Your booking request will be sent!');
    
    // Optional: Reset form
    bookingForm.reset();
});

// Add animation to numbers (counting effect) - Optional Enhancement
const animateValue = (element, start, end, duration) => {
    let startTimestamp = null;
    const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        element.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    };
    window.requestAnimationFrame(step);
};

// Preload images for better performance
const preloadImages = () => {
    const images = document.querySelectorAll('img[data-src]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
};

// Initialize on load
window.addEventListener('load', () => {
    preloadImages();
    
    // Add loading animation complete class
    document.body.classList.add('loaded');
});

// Add parallax effect to hero section (optional)
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.style.transform = `translateY(${scrolled * 0.5}px)`;
    }
});

// Branch button highlight on menu section
const branchButtons = document.querySelectorAll('.branch-btn');
const menuCards = document.querySelectorAll('.menu-card');

branchButtons.forEach((btn, index) => {
    btn.addEventListener('click', (e) => {
        // Remove active class from all buttons
        branchButtons.forEach(b => b.classList.remove('active'));
        // Add active class to clicked button
        btn.classList.add('active');
        
        // Highlight corresponding menu card
        menuCards.forEach(card => card.classList.remove('highlight'));
        if (menuCards[index]) {
            menuCards[index].classList.add('highlight');
            setTimeout(() => {
                menuCards[index].classList.remove('highlight');
            }, 2000);
        }
    });
});

// Add current date as minimum for date picker
const eventDateInput = document.getElementById('eventDate');
if (eventDateInput) {
    const today = new Date().toISOString().split('T')[0];
    eventDateInput.setAttribute('min', today);
}

// Guest number validation
const guestsInput = document.getElementById('guests');
if (guestsInput) {
    guestsInput.addEventListener('input', (e) => {
        const value = parseInt(e.target.value);
        if (value < 20) {
            e.target.value = 20;
        } else if (value > 120) {
            e.target.value = 120;
        }
    });
}

// Add loading state to form submit button
const formSubmitBtn = bookingForm.querySelector('button[type="submit"]');
if (formSubmitBtn) {
    bookingForm.addEventListener('submit', () => {
        formSubmitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        formSubmitBtn.disabled = true;
        
        setTimeout(() => {
            formSubmitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Booking Request';
            formSubmitBtn.disabled = false;
        }, 2000);
    });
}

// Console welcome message
console.log('%c🌶️ Welcome to Chilliz Restaurant! ', 'background: linear-gradient(135deg, #ff4757 0%, #ffa502 100%); color: white; font-size: 20px; padding: 10px; border-radius: 5px;');
console.log('%cTaste That Hits Different 🔥', 'color: #00d9ff; font-size: 16px; font-weight: bold;');
