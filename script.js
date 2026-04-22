// Hamburger Menu
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    document.querySelectorAll('.nav-menu a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
        });
    });
}

// Smooth Scroll
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offset = 80;
            const targetPosition = target.offsetTop - offset;
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Booking Form Handler
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const name = bookingForm.querySelector('input[name="name"]').value;
        const phone = bookingForm.querySelector('input[name="phone"]').value;
        const service = bookingForm.querySelector('select[name="service"]').value;
        const details = bookingForm.querySelector('textarea[name="details"]').value;
        
        const whatsappMessage = `Hi P.M GROUP!%0A%0A` +
            `Name: ${encodeURIComponent(name)}%0A` +
            `Phone: ${encodeURIComponent(phone)}%0A` +
            `Service: ${encodeURIComponent(service)}%0A` +
            `Details: ${encodeURIComponent(details || 'None')}`;
        
        window.open(`https://wa.me/27786119133?text=${whatsappMessage}`, '_blank');
        bookingForm.reset();
        alert('Opening WhatsApp...');
    });
}

// Scroll Animations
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

document.querySelectorAll('.car-card, .service-card, .feature').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    observer.observe(el);
});

// Video Background Control
const videoBg = document.getElementById('videoBg');
if (videoBg) {
    // Pause video on mobile to save bandwidth
    if (window.innerWidth < 768) {
        videoBg.pause();
    }
}

console.log('🚗 P.M GROUP - Efficient. Safe. Reliable. 💎');
