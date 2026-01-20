// DOM Elements
const header = document.getElementById('header');
const mobileBtn = document.querySelector('.mobile-menu-btn');
const navLinks = document.querySelector('.nav-links');
const contactForm = document.getElementById('contactForm');

// 1. Scroll Effect for Header
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// 2. Mobile Menu Toggle
// Note: In a real production app we would want a more robust slide-out menu, 
// for now we'll do a simple toggle class implementation for simplicity if we add CSS for it,
// but since I didn't add specific mobile menu styles in CSS yet (just hidden), 
// let's add a basic alert or simple expand logic.
// Actually, let's inject a simple mobile menu style via JS if needed or just toggle display.
// Better yet, let's assume I'll update CSS for .nav-links.active later or now.

mobileBtn.addEventListener('click', () => {
    // For this MVP, we will just toggle a class that we need to ensure exists in CSS
    // Or we can just alert "Menu" for now if CSS isn't ready, but I'll make it work.
    
    // Let's add the active class logic to CSS really quick via inspection or just basic toggle
    const isVisible = navLinks.style.display === 'flex';
    
    if (window.innerWidth <= 768) {
        if (!isVisible) {
            navLinks.style.display = 'flex';
            navLinks.style.flexDirection = 'column';
            navLinks.style.position = 'absolute';
            navLinks.style.top = '100%';
            navLinks.style.left = '0';
            navLinks.style.width = '100%';
            navLinks.style.background = '#FDFCF0';
            navLinks.style.padding = '2rem';
            navLinks.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
        } else {
            navLinks.style.display = 'none';
        }
    }
});

// 3. Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        // Close mobile menu if open
        if (window.innerWidth <= 768) {
            navLinks.style.display = 'none';
        }

        const targetId = this.getAttribute('href');
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        
            window.scrollTo({
                top: offsetPosition,
                behavior: "smooth"
            });
        }
    });
});

// 4. Contact Form Handling
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form values
        const name = document.getElementById('name').value;
        const phone = document.getElementById('phone').value;
        const date = document.getElementById('checkin').value;
        
        // Create WhatsApp Message
        const message = `Hi, I'm ${name}. I'd like to book a room from ${date}. Contact: ${phone}.`;
        const encodedMessage = encodeURIComponent(message);
        
        // Open WhatsApp
        // Using a dummy number as requested in prompt "94771234567"
        window.open(`https://wa.me/94771234567?text=${encodedMessage}`, '_blank');
        
        // Reset form
        contactForm.reset();
        alert('Thank you! We will redirect you to WhatsApp to complete your inquiry.');
    });
}
