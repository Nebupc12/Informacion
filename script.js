// ==================== CONTACT MODAL ==================== 
const whatsappFormBtn = document.getElementById('whatsappFormBtn');
const emailFormBtn = document.getElementById('emailFormBtn');
const phoneFormBtn = document.getElementById('phoneFormBtn');
const contactModal = document.getElementById('contactModal');
const phoneModal = document.getElementById('phoneModal');
const emailModal = document.getElementById('emailModal');
const modalClose = document.getElementById('modalClose');
const phoneModalClose = document.getElementById('phoneModalClose');
const emailModalClose = document.getElementById('emailModalClose');
const contactForm = document.getElementById('contactForm');
const modalTitle = document.getElementById('modalTitle');
const modalSubtitle = document.getElementById('modalSubtitle');
const submitBtn = document.getElementById('submitBtn');
const copyPhoneBtn = document.getElementById('copyPhoneBtn');
const copyEmailBtn = document.getElementById('copyEmailBtn');

let contactType = ''; // 'whatsapp' o 'email'

// Abrir modal para WhatsApp
if (whatsappFormBtn) {
    whatsappFormBtn.addEventListener('click', (e) => {
        e.preventDefault();
        contactType = 'whatsapp';
        modalTitle.textContent = 'Escríbenos por WhatsApp';
        modalSubtitle.textContent = 'Dinos qué necesitas que hagamos';
        submitBtn.textContent = 'Abrir WhatsApp';
        contactModal.classList.remove('hidden');
    });
}

// Abrir modal para Email
if (emailFormBtn) {
    emailFormBtn.addEventListener('click', (e) => {
        e.preventDefault();
        emailModal.classList.remove('hidden');
    });
}

// Abrir modal para Teléfono
if (phoneFormBtn) {
    phoneFormBtn.addEventListener('click', (e) => {
        e.preventDefault();
        phoneModal.classList.remove('hidden');
    });
}

// Cerrar modales
if (modalClose) {
    modalClose.addEventListener('click', () => {
        contactModal.classList.add('hidden');
    });
}

if (phoneModalClose) {
    phoneModalClose.addEventListener('click', () => {
        phoneModal.classList.add('hidden');
    });
}

if (emailModalClose) {
    emailModalClose.addEventListener('click', () => {
        emailModal.classList.add('hidden');
    });
}

// Cerrar modal al hacer clic fuera
contactModal.addEventListener('click', (e) => {
    if (e.target === contactModal) {
        contactModal.classList.add('hidden');
    }
});

phoneModal.addEventListener('click', (e) => {
    if (e.target === phoneModal) {
        phoneModal.classList.add('hidden');
    }
});

emailModal.addEventListener('click', (e) => {
    if (e.target === emailModal) {
        emailModal.classList.add('hidden');
    }
});

// Copiar número de teléfono
if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => {
        const phoneNumber = '+56997962259';
        navigator.clipboard.writeText(phoneNumber).then(() => {
            copyPhoneBtn.textContent = 'Copiado!';
            setTimeout(() => {
                copyPhoneBtn.textContent = 'Copiar';
            }, 2000);
        });
    });
}

// Copiar email
if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => {
        const email = 'nebupc1@gmail.com';
        navigator.clipboard.writeText(email).then(() => {
            copyEmailBtn.textContent = 'Copiado!';
            setTimeout(() => {
                copyEmailBtn.textContent = 'Copiar';
            }, 2000);
        });
    });
}

// Enviar por WhatsApp
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('modalNombre').value.trim();
        const motivo = document.getElementById('modalMotivo').value.trim();

        if (!nombre || !motivo) {
            showNotification('Por favor completa todos los campos', 'error');
            return;
        }

        // Enviar por WhatsApp
        const mensajeWhatsApp = `Hola Nebu PC!

Soy ${nombre}.

Necesito ayuda con:
${motivo}

Espero tu respuesta con la cotización.`;
        const mensajeEncodificado = encodeURIComponent(mensajeWhatsApp);
        window.open(`https://wa.me/56997962259?text=${mensajeEncodificado}`, '_blank');
        showNotification('Se abrió WhatsApp. Envía tu mensaje.', 'success');

        contactForm.reset();
        contactModal.classList.add('hidden');
    });
}

// ==================== CAROUSEL FUNCTIONALITY ==================== 
let currentSlide = 0;
const slides = document.querySelectorAll('.service-card');
const totalSlides = slides.length;

function showSlide(index) {
    const carousel = document.querySelector('.carousel');
    currentSlide = (index + totalSlides) % totalSlides;
    carousel.style.transform = `translateX(-${currentSlide * 100}%)`;
    updateDots();
}

function nextSlide() {
    showSlide(currentSlide + 1);
}

function prevSlide() {
    showSlide(currentSlide - 1);
}

function updateDots() {
    const dotsContainer = document.getElementById('dots');
    const dots = dotsContainer.querySelectorAll('.dot');
    dots.forEach((dot, index) => {
        dot.classList.toggle('active', index === currentSlide);
    });
    
    // Actualizar clase active en los service-cards
    slides.forEach((slide, index) => {
        slide.classList.toggle('active', index === currentSlide);
    });
}

// Crear puntos del carrusel
function createDots() {
    const dotsContainer = document.getElementById('dots');
    for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('div');
        dot.className = `dot ${i === 0 ? 'active' : ''}`;
        dot.onclick = () => showSlide(i);
        dotsContainer.appendChild(dot);
    }
}

// Auto-advance carousel
let autoSlideTimer;
function startAutoSlide() {
    autoSlideTimer = setInterval(nextSlide, 5000);
}

function resetAutoSlide() {
    clearInterval(autoSlideTimer);
    startAutoSlide();
}

// ==================== MOBILE MENU TOGGLE ==================== 
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', function() {
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
    });
}

// Cerrar menú al hacer clic en un enlace
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// ==================== SMOOTH SCROLLING ==================== 
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            const offset = 60;
            const targetPosition = target.offsetTop - offset;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ==================== HELPER FUNCTIONS ==================== 
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 1rem 1.5rem;
        background: ${type === 'success' ? '#00D98E' : '#FF006E'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
        z-index: 9999;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
        font-weight: 500;
    `;

    document.body.appendChild(notification);

    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ==================== ADD ANIMATION KEYFRAMES ==================== 
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    @keyframes slideInRight {
        from {
            opacity: 0;
            transform: translateX(100px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideOutRight {
        from {
            opacity: 1;
            transform: translateX(0);
        }
        to {
            opacity: 0;
            transform: translateX(100px);
        }
    }

    .hamburger.active span:nth-child(1) {
        transform: rotate(45deg) translate(8px, 8px);
    }

    .hamburger.active span:nth-child(2) {
        opacity: 0;
    }

    .hamburger.active span:nth-child(3) {
        transform: rotate(-45deg) translate(7px, -7px);
    }
`;
document.head.appendChild(style);

// ==================== INIT ==================== 
document.addEventListener('DOMContentLoaded', function() {
    createDots();
    startAutoSlide();
    
    // Pausar auto-slide al interactuar
    document.querySelector('.carousel-wrapper').addEventListener('mouseenter', () => {
        clearInterval(autoSlideTimer);
    });
    
    document.querySelector('.carousel-wrapper').addEventListener('mouseleave', () => {
        resetAutoSlide();
    });
});

console.log('🎮 Formateo PC Gaming - Carrusel activo');
