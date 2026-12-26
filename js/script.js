// ===================================
// ANIMACIÓN DE ESCRITURA DEL NOMBRE
// ===================================
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const typeHeroName = () => {
    const heading = document.querySelector('.hero-name');
    if (!heading) return;

    const lines = [...heading.querySelectorAll('.hero-name-line')];
    const name = lines.map((line) => line.textContent.trim()).join(' ');
    if (!name) return;

    heading.setAttribute('aria-label', name);
    const letters = [];
    for (const line of lines) {
        const words = line.textContent.trim().split(' ');
        line.replaceChildren();
        line.setAttribute('aria-hidden', 'true');

        for (const [index, word] of words.entries()) {
            if (index) line.append(' ');
            const wordElement = document.createElement('span');
            wordElement.className = 'hero-name-word';
            for (const character of word) {
                const letter = document.createElement('span');
                letter.className = 'hero-name-letter';
                letter.textContent = character;
                wordElement.append(letter);
                letters.push(letter);
            }
            line.append(wordElement);
        }
    }

    const interval = 95;
    let index = 0;

    const revealLetter = () => {
        if (document.hidden) {
            const resume = () => {
                if (document.hidden) return;
                document.removeEventListener('visibilitychange', resume);
                revealLetter();
            };
            document.addEventListener('visibilitychange', resume);
            return;
        }

        letters[index - 1]?.classList.remove('is-current');
        const letter = letters[index++];
        letter.classList.add('is-visible', 'is-current');

        if (index === letters.length) {
            letter.classList.add('is-finished');
            return;
        }
        window.setTimeout(revealLetter, interval);
    };

    if (!('IntersectionObserver' in window)) {
        window.setTimeout(revealLetter, interval);
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        window.setTimeout(revealLetter, interval);
    });
    observer.observe(heading);
};

typeHeroName();

// ===================================
// FUNCIONALIDAD DEL MENÚ HAMBURGUESA
// ===================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

const setMenuOpen = (open) => {
    hamburger.classList.toggle('active', open);
    navMenu.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
};

hamburger.addEventListener('click', () => {
    setMenuOpen(hamburger.getAttribute('aria-expanded') === 'false');
});

document.querySelectorAll('.nav-container a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
});

document.querySelector('.navbar').addEventListener('keydown', (event) => {
    if (event.key !== 'Escape' || hamburger.getAttribute('aria-expanded') !== 'true') return;
    setMenuOpen(false);
    hamburger.focus();
});

window.matchMedia('(max-width: 56rem)').addEventListener('change', () => setMenuOpen(false));

const profileVideo = document.querySelector('.perfil-video');
if (profileVideo) {
    let inView = false;

    const updateVideoPlayback = () => {
        if (inView && !document.hidden && !reduceMotion.matches) {
            if (profileVideo.paused) profileVideo.play().catch(() => {});
        } else {
            profileVideo.pause();
        }
    };

    document.addEventListener('visibilitychange', updateVideoPlayback);
    reduceMotion.addEventListener('change', updateVideoPlayback);

    new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        updateVideoPlayback();
    }).observe(profileVideo);
}

const softSkillsCarousel = document.querySelector('.soft-skills-carousel');
if (softSkillsCarousel) {
    const track = softSkillsCarousel.querySelector('.soft-skills-track');
    const cards = [...track.children];

    const copyCards = () => cards.map((card) => {
        const copy = card.cloneNode(true);
        copy.setAttribute('aria-hidden', 'true');
        return copy;
    });
    track.prepend(...copyCards());
    track.append(...copyCards(), ...copyCards());
    const slides = [...track.children];
    const slideOffset = (card) => card.offsetLeft - slides[0].offsetLeft;
    const toggles = cards.map((card) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'soft-skill-select';
        button.setAttribute('aria-label', card.querySelector('h4').textContent);
        button.setAttribute('aria-pressed', 'false');
        card.append(button);
        return button;
    });

    const movementPerSecond = 18;
    let cycle = 0;
    let selected = null;
    let inView = false;
    let pointer = null;
    let resumeAt = 0;
    let frame = 0;
    let lastFrame = 0;
    let remaining = 0;

    const playAllowed = () => !reduceMotion.matches && !selected && inView && !document.hidden;
    const cycleOffset = (left) => ((left % cycle) + cycle) % cycle;
    const loopPosition = (left) => cycle + cycleOffset(left);
    const normalizePosition = () => {
        if (cycle && (track.scrollLeft < cycle || track.scrollLeft >= 2 * cycle)) {
            track.scrollLeft = loopPosition(track.scrollLeft);
        }
    };

    const tick = (now) => {
        frame = 0;
        if (!playAllowed()) return;
        if (lastFrame && pointer === null && now >= resumeAt) {
            remaining += movementPerSecond * Math.min(now - lastFrame, 64) / 1000;
            const step = Math.floor(remaining);
            if (step) {
                // Ajusta el cruce al siguiente ciclo antes de pintar la posición.
                track.scrollLeft = loopPosition(track.scrollLeft + step);
                remaining -= step;
            }
        }
        lastFrame = now;
        frame = window.requestAnimationFrame(tick);
    };

    const updatePlayback = () => {
        if (playAllowed()) {
            if (!frame) frame = window.requestAnimationFrame(tick);
        } else {
            window.cancelAnimationFrame(frame);
            frame = lastFrame = remaining = 0;
        }
    };

    const fitSelected = (card) => {
        const viewport = track.getBoundingClientRect();
        const bounds = card.getBoundingClientRect();
        const scale = Number(getComputedStyle(card).getPropertyValue('--selected-card-scale'));
        const halfWidth = card.offsetWidth * scale / 2;
        const inset = Math.max(0, Math.min(16, viewport.width / 2 - halfWidth));
        const center = bounds.left + bounds.width / 2;
        const firstCenter = viewport.left + inset + halfWidth;
        const lastCenter = viewport.right - inset - halfWidth;
        const visibleCenter = Math.max(firstCenter, Math.min(center, lastCenter));
        track.scrollLeft += center - visibleCenter;
    };

    const selectCard = (card) => {
        if (selected) {
            selected.classList.remove('is-selected');
            toggles[slides.indexOf(selected) % cards.length].setAttribute('aria-pressed', 'false');
        }
        selected = card;
        if (selected) {
            fitSelected(selected);
            selected.classList.add('is-selected');
            toggles[slides.indexOf(selected) % cards.length].setAttribute('aria-pressed', 'true');
        }
        resumeAt = 0;
        updatePlayback();
    };

    const measure = () => {
        const phase = cycle ? cycleOffset(track.scrollLeft) / cycle : 0;
        const cardWidth = parseFloat(getComputedStyle(cards[0]).width);
        const gap = parseFloat(getComputedStyle(track).columnGap);
        cycle = (cardWidth + gap) * cards.length;
        if (selected) fitSelected(selected);
        else track.scrollLeft = cycle * (1 + phase);
    };

    const holdMovement = () => { resumeAt = performance.now() + 4000; };
    const navigate = (target) => {
        selectCard(null);
        normalizePosition();
        holdMovement();
        track.scrollTo({ left: target(), behavior: reduceMotion.matches ? 'instant' : 'smooth' });
    };

    const move = (direction) => navigate(() => {
        const current = track.scrollLeft;
        const positions = slides.map(slideOffset);
        return direction > 0
            ? positions.find((left) => left > current + 2)
            : positions.findLast((left) => left < current - 2);
    });

    track.addEventListener('scroll', () => {
        if (!cycle || selected) return;
        const buffer = Math.min(cycle, track.clientWidth) / 4;
        const left = track.scrollLeft;
        if (left < buffer || left + track.clientWidth > track.scrollWidth - buffer) {
            normalizePosition();
        }
    }, { passive: true });
    track.addEventListener('click', (event) => {
        const card = event.target.closest('.soft-skill-card');
        selectCard(card === selected ? null : card);
    });
    document.addEventListener('click', (event) => {
        if (selected && !track.contains(event.target)) selectCard(null);
    });

    track.addEventListener('pointerdown', (event) => { pointer = event.pointerId; });
    const releasePointer = (event) => {
        if (event.pointerId !== pointer) return;
        pointer = null;
        holdMovement();
    };
    window.addEventListener('pointerup', releasePointer);
    window.addEventListener('pointercancel', releasePointer);
    track.addEventListener('wheel', (event) => {
        if (event.deltaX || event.shiftKey) holdMovement();
    }, { passive: true });
    softSkillsCarousel.addEventListener('focusin', (event) => {
        if (event.target.matches(':focus-visible')) holdMovement();
    });

    softSkillsCarousel.addEventListener('keydown', (event) => {
        if (event.altKey || event.ctrlKey || event.metaKey) return;
        switch (event.key) {
            case 'ArrowLeft': move(-1); break;
            case 'ArrowRight': move(1); break;
            case 'Home': navigate(() => slideOffset(cards[0])); break;
            case 'End': navigate(() => slideOffset(cards.at(-1))); break;
            case 'Escape':
                if (!selected) return;
                selectCard(null);
                break;
            default: return;
        }
        event.preventDefault();
    });

    window.addEventListener('resize', measure);
    document.addEventListener('visibilitychange', updatePlayback);
    reduceMotion.addEventListener('change', updatePlayback);
    softSkillsCarousel.classList.add('is-ready');
    measure();
    new IntersectionObserver(([entry]) => {
        inView = entry.isIntersecting;
        updatePlayback();
    }).observe(track);
}

// ===================================
// ANIMACIÓN DE SCROLL REVEAL
// ===================================
const revealElements = () => {
    const elements = document.querySelectorAll('.skill-category, .redes-card, .experiencia-item');
    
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
                behavior: reduceMotion.matches ? 'instant' : 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// VALIDACIÓN DE FORMULARIO Y CONTACTO
// ===================================
// Aquí se pueden agregar funciones adicionales de contacto si es necesario

// ===================================
// ANIMACIÓN DE ELEMENTOS AL CARGAR
// ===================================
window.addEventListener('load', () => {
    // Animación de aparición de tarjetas
    const cards = document.querySelectorAll('.skill-category, .redes-card');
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
document.querySelectorAll('.skill-tag, .btn, .redes-card').forEach(element => {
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
        const reveals = document.querySelectorAll('.skill-category, .redes-card, .experiencia-item');
        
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
        background: ${type === 'success' ? 'var(--brand-green)' : 'var(--brand-red)'};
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
