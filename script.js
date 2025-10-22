// Get modal elements
const contactModal = document.getElementById('contactModal');
const contactForm = document.getElementById('contactForm');
const closeBtn = document.querySelector('.close');
const ctaButtons = document.querySelectorAll('.cta-button, .cta-button-large');

// Contact information
const contactInfo = {
    phone: '3464311027',
    whatsapp: '3464311027',
    email: 'multiservizi.privati.aziende@gmail.com'
};

// Open modal when CTA buttons are clicked
ctaButtons.forEach(button => {
    button.addEventListener('click', () => {
        contactModal.style.display = 'block';
    });
});

// Close modal when close button is clicked
closeBtn.addEventListener('click', () => {
    contactModal.style.display = 'none';
});

// Close modal when clicking outside of it
window.addEventListener('click', (event) => {
    if (event.target === contactModal) {
        contactModal.style.display = 'none';
    }
});

// Handle form submission
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const service = document.getElementById('service').value;
    const message = document.getElementById('message').value;
    
    // Create WhatsApp message
    const whatsappMessage = `Ciao, mi chiamo ${name}. Sono interessato al servizio di ${service}. ${message}. Puoi contattarmi al ${phone} o via email a ${email}.`;
    const whatsappUrl = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(whatsappMessage)}`;
    
    // Create email subject and body
    const emailSubject = `Richiesta Preventivo - ${service}`;
    const emailBody = `Nome: ${name}%0AEmail: ${email}%0ATelefono: ${phone}%0AServizio: ${service}%0A%0ADescrizione:%0A${message}`;
    const emailUrl = `mailto:${contactInfo.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
    
    // Show confirmation and offer contact options
    const userChoice = confirm(`Grazie ${name}! Come preferisci contattarci?\n\n- OK: Apri WhatsApp\n- Annulla: Apri Email`);
    
    if (userChoice) {
        // Open WhatsApp
        window.open(whatsappUrl, '_blank');
    } else {
        // Open Email
        window.location.href = emailUrl;
    }
    
    // Reset form
    contactForm.reset();
    contactModal.style.display = 'none';
});

// Add smooth scroll behavior for navigation
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Add animation on scroll for service cards
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.service-card, .benefit-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
});

// Add click handlers for contact items
document.querySelectorAll('.contact-item').forEach(item => {
    item.style.cursor = 'pointer';
    item.addEventListener('click', function() {
        const text = this.textContent.toLowerCase();
        if (text.includes('whatsapp')) {
            window.open(`https://wa.me/${contactInfo.whatsapp}`, '_blank');
        } else if (text.includes('email')) {
            window.location.href = `mailto:${contactInfo.email}`;
        } else if (text.includes('3464311027')) {
            window.location.href = `tel:${contactInfo.phone}`;
        }
    });
});

// Log contact info to console for reference
console.log('Multi Servizi Milia Cristian - Contatti:', contactInfo);

