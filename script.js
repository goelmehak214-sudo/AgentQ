// Smooth scrolling helper
function scrollToSection(id) {
    const el = document.getElementById(id);
    if (!el) return;

    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// Highlight active nav link while scrolling
const navLinks = document.querySelectorAll('.site-nav a');
const sections = Array.from(navLinks).map(link => document.getElementById(link.getAttribute('href').slice(1)));

function onScroll() {
    const scrollY = window.scrollY + 120;
    let current = sections[0];

    for (const section of sections) {
        if (section.offsetTop <= scrollY) {
            current = section;
        }
    }

    navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${current.id}`);
    });
}

window.addEventListener('scroll', onScroll);
window.addEventListener('load', onScroll);

// Role selection popup
function showRolePopup() {
    const popup = document.getElementById('rolePopup');
    if (!popup) return;
    popup.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function selectRole(role) {
    if (role === 'freelancer') {
        window.location.href = 'freelancer-dashboard.html';
    } else {
        alert(`You selected: ${role}. Client dashboard coming soon!`);
        const popup = document.getElementById('rolePopup');
        popup.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
}

// Close popup on outside click
window.addEventListener('click', (event) => {
    const popup = document.getElementById('rolePopup');
    if (!popup || popup.getAttribute('aria-hidden') === 'true') return;

    if (event.target === popup) {
        popup.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }
});

function logout() {
    window.location.href = 'index.html';
}
