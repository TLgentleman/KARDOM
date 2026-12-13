// Menu mobilne: otwieranie/zamykanie i zamknięcie po kliknięciu w link
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

function toggleMenu(open) {
    hamburger.classList.toggle('active', open);
    navLinks.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
    hamburger.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu');
}

hamburger.addEventListener('click', () => toggleMenu(!navLinks.classList.contains('active')));
navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => toggleMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape') toggleMenu(false); });

// Pasek „Zadzwoń” na telefonie pojawia się dopiero, gdy przyciski z góry strony znikną z ekranu
const callBar = document.querySelector('.call-bar');
new IntersectionObserver(([e]) => callBar.classList.toggle('hidden', e.isIntersecting))
    .observe(document.querySelector('#hero .actions'));
