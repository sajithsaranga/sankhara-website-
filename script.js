document.addEventListener('DOMContentLoaded', () => {
    // Mobile Menu Toggle
    const btn = document.getElementById('mobile-menu-btn');
    const menu = document.getElementById('mobile-menu');

    btn.addEventListener('click', () => {
        menu.classList.toggle('hidden');
    });

    // Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('bg-deep-space/95', 'shadow-lg');
            navbar.classList.remove('bg-deep-space/80');
        } else {
            navbar.classList.add('bg-deep-space/80');
            navbar.classList.remove('bg-deep-space/95', 'shadow-lg');
        }
    });
});
