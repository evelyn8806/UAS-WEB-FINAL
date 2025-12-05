// Popup Success
function showSuccess() {
    const popup = document.getElementById('successPopup');
    popup.style.display = 'flex';
    setTimeout(() => { popup.classList.add('show'); }, 10);
}

function closeSuccess() {
    const popup = document.getElementById('successPopup');
    const form = document.getElementById('contactForm');
    popup.classList.remove('show');
    setTimeout(() => { popup.style.display = 'none'; }, 300);
    if(form) form.reset();
}

// Menu Mobile Auto Close
document.addEventListener("DOMContentLoaded", function () {
    const navLinks = document.querySelectorAll('.nav-link');
    const menuToggle = document.getElementById('navbarNav');
    const bsCollapse = new bootstrap.Collapse(menuToggle, {toggle: false});
    navLinks.forEach((l) => {
        l.addEventListener('click', () => {
            if (menuToggle.classList.contains('show')) { bsCollapse.toggle(); }
        });
    });
});