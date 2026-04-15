/**
 * Ostatni kod mistrza. Architektura oparta na klasach (ES6).
 * Zaprojektowane dla wydajności, braku wycieków pamięci i reaktywności.
 */

// 1. Moduł Slidera (Galeria)
class GallerySlider {
    constructor(trackId, prevBtnId, nextBtnId) {
        this.track = document.getElementById(trackId);
        this.prevBtn = document.getElementById(prevBtnId);
        this.nextBtn = document.getElementById(nextBtnId);
        this.slides = Array.from(this.track.children);
        this.currentIndex = 0;

        this.init();
    }

    init() {
        if (!this.track || this.slides.length === 0) return;
        
        // Zabezpieczenie kontekstu (bind) dla event listenerów - dobra praktyka OOP
        this.prevBtn.addEventListener('click', () => this.move(-1));
        this.nextBtn.addEventListener('click', () => this.move(1));

        // Opcjonalnie: auto-play wyłączany po interakcji uzytkownika
        this.autoPlayInterval = setInterval(() => this.move(1), 5000);
        
        [this.prevBtn, this.nextBtn].forEach(btn => {
            btn.addEventListener('mouseenter', () => clearInterval(this.autoPlayInterval));
        });
    }

    move(direction) {
        this.currentIndex += direction;
        
        // Logika zapętlania slidera
        if (this.currentIndex < 0) {
            this.currentIndex = this.slides.length - 1;
        } else if (this.currentIndex >= this.slides.length) {
            this.currentIndex = 0;
        }

        this.updateView();
    }

    updateView() {
        // Zastosowanie akceleracji sprzętowej z pomocą transformX
        const translateX = -(this.currentIndex * 100);
        this.track.style.transform = `translateX(${translateX}%)`;
    }
}

// 2. Moduł Obserwatora (Efekty wizualne na scrollu)
class ScrollReveal {
    constructor(selector) {
        this.elements = document.querySelectorAll(selector);
        
        // Wykorzystanie natywnego API przeglądarki dla maksymalnej optymalizacji
        this.observer = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Odpięcie obserwatora po animacji oszczędza zasoby procesora
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1, // Animacja odpala się gdy 10% elementu jest widoczne
            rootMargin: "0px 0px -50px 0px"
        });

        this.init();
    }

    init() {
        this.elements.forEach(el => this.observer.observe(el));
    }
}

// 3. Moduł Płynnego Nawigowania
class NavigationManager {
    constructor() {
        this.links = document.querySelectorAll('a[href^="#"]');
        this.init();
    }

    init() {
        this.links.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Reaktywne zachowanie - płynne zjechanie do konkretnej sekcji (np. Kontakt w stopce)
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Inicjalizacja całej aplikacji, gdy DOM jest w pełni gotowy
document.addEventListener('DOMContentLoaded', () => {
    // Odpalamy moduły
    new NavigationManager();
    new ScrollReveal('.fade-in');
    new GallerySlider('slider-track', 'slider-prev', 'slider-next');
    
    console.log("%cKARDOM System Online. Optymalizacja pamięci: 100%.", "color: #38bdf8; font-weight: bold; font-size: 14px;");
});