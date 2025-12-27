// ===================================
// FUNCIONALIDAD DEL MENÚ HAMBURGUESA
// ===================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-menu a');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// ===================================
// ANIMACIÓN DE SCROLL REVEAL
// ===================================
const revealElements = () => {
    const elements = document.querySelectorAll('.skill-category, .highlight-card, .redes-card, .soft-skill-card, .timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                entry.target.style.opacity = '1';
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    });

    elements.forEach(element => {
        observer.observe(element);
    });
};

document.addEventListener('DOMContentLoaded', revealElements);

// ===================================
// NAVBAR STICKY - EFECTO SOMBRA
// ===================================
const navbar = document.querySelector('.navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 10) {
        navbar.style.boxShadow = '0 6px 20px rgba(0, 0, 0, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 6px rgba(0, 0, 0, 0.1)';
    }
});

// ===================================
// CONTADOR ANIMADO (Opcional para stats)
// ===================================
const animateCounters = () => {
    const counters = document.querySelectorAll('.counter');
    
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const increment = target / 100;
        
        const updateCount = () => {
            const count = +counter.innerText;
            
            if (count < target) {
                counter.innerText = Math.ceil(count + increment);
                setTimeout(updateCount, 30);
            } else {
                counter.innerText = target;
            }
        };
        
        updateCount();
    });
};

// ===================================
// SMOOTH SCROLL PARA NAVEGACIÓN
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// EFECTO PARALLAX EN HERO
// ===================================
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrollPosition = window.scrollY;
    
    if (scrollPosition < 800) {
        hero.style.backgroundPosition = `center ${scrollPosition * 0.5}px`;
    }
});

// ===================================
// VALIDACIÓN DE FORMULARIO Y CONTACTO
// ===================================
// Aquí se pueden agregar funciones adicionales de contacto si es necesario

// ===================================
// ANIMACIÓN DE ELEMENTOS AL CARGAR
// ===================================
window.addEventListener('load', () => {
    // Animar elementos del hero
    const heroElements = document.querySelectorAll('.fade-in, .fade-in-delay-1, .fade-in-delay-2, .fade-in-delay-3, .fade-in-delay-4');
    heroElements.forEach((element, index) => {
        element.style.animationDelay = `${index * 0.2}s`;
    });

    // Animación de aparición de tarjetas
    const cards = document.querySelectorAll('.skill-category, .highlight-card, .redes-card, .soft-skill-card');
    cards.forEach((card, index) => {
        const delay = (index % 3) * 0.1;
        card.style.animationDelay = `${delay}s`;
    });
});

// ===================================
// DETECCIÓN DE DISPOSITIVO MÓVIL
// ===================================
const isMobileDevice = () => {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
};

// Si es móvil, deshabilitar algunas animaciones complejas para mejor rendimiento
if (isMobileDevice()) {
    document.querySelectorAll('.floating-card').forEach(card => {
        card.style.animation = 'none';
    });
}

// ===================================
// FUNCIÓN DE SCROLL SUAVE PERSONALIZADA
// ===================================
const smoothScroll = (target) => {
    const element = document.querySelector(target);
    if (element) {
        const elementPosition = element.getBoundingClientRect().top + window.scrollY;
        const startPosition = window.scrollY;
        const distance = elementPosition - startPosition;
        const duration = 1000;
        let start = null;

        window.requestAnimationFrame(function step(timestamp) {
            if (!start) start = timestamp;
            const progress = timestamp - start;
            const scrollAmount = (progress / duration) * distance;
            window.scrollBy(0, scrollAmount);

            if (progress < duration) {
                window.requestAnimationFrame(step);
            }
        });
    }
};

// ===================================
// EFECTO HOVER EN ELEMENTOS INTERACTIVOS
// ===================================
document.querySelectorAll('.skill-tag, .btn, .redes-card, .highlight-card').forEach(element => {
    element.addEventListener('mouseenter', function() {
        if (!isMobileDevice()) {
            this.style.transition = 'all 0.3s ease';
        }
    });
});

// ===================================
// LAZY LOADING DE IMÁGENES (si las hubiera)
// ===================================
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.add('loaded');
                observer.unobserve(img);
            }
        });
    });

    document.querySelectorAll('img[data-src]').forEach(img => {
        imageObserver.observe(img);
    });
}

// ===================================
// INICIALIZACIÓN AL CARGAR LA PÁGINA
// ===================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('CV Web de Víctor Hassiel cargado correctamente');
    
    // Agregar clase active a elementos visibles en el viewport
    const revealOnScroll = () => {
        const reveals = document.querySelectorAll('.skill-category, .highlight-card, .redes-card, .soft-skill-card, .timeline-item');
        
        reveals.forEach(element => {
            const windowHeight = window.innerHeight;
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < windowHeight - elementVisible) {
                element.classList.add('active');
                element.style.opacity = '1';
            }
        });
    };

    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll(); // Ejecutar al cargar
});

// ===================================
// NOTIFICACIÓN VISUAL DE CONTACTO
// ===================================
const createNotification = (message, type = 'success') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4caf50' : '#f44336'};
        color: white;
        border-radius: 5px;
        z-index: 1000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
};

// ===================================
// ESTADÍSTICAS Y METRICAS
// ===================================
const trackEvent = (eventName, eventData = {}) => {
    console.log(`Evento: ${eventName}`, eventData);
    // Aquí se podría integrar con Google Analytics o similar
};

// Rastrear clics en botones de contacto
document.querySelectorAll('.cta-buttons a, .hero-buttons a').forEach(button => {
    button.addEventListener('click', () => {
        trackEvent('ContactClick', { 
            button: button.textContent,
            href: button.href 
        });
    });
});
