// Contact Form Submission
document.getElementById('contactForm').addEventListener('submit', function(e){
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const message = e.target.message.value;

    // Simple validation
    if(name && email && message){
        document.getElementById('formMessage').textContent = "Thank you, " + name + "! Your message has been sent.";
        e.target.reset();
    } else {
        document.getElementById('formMessage').textContent = "Please fill in all fields.";
    }
});

// Smooth Scroll for Navigation
document.querySelectorAll('nav#navbar a').forEach(anchor => {
    anchor.addEventListener('click', function(e){
        e.preventDefault();
        const targetId = this.getAttribute('href').slice(1);
        const targetSection = document.getElementById(targetId);
        window.scrollTo({
            top: targetSection.offsetTop - 60, // Adjust offset for sticky nav
            behavior: 'smooth'
        });
    });
});

// Sections & Nav Links
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('nav#navbar a');

// Highlight Active Menu Item
function updateActiveMenu() {
    const scrollPosition = window.scrollY + 100; // offset for sticky nav
    let currentSectionId = sections[0].id; // default to first section

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        // Last section that scrollPosition has passed wins
        if (scrollPosition >= sectionTop) {
            currentSectionId = section.id;
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + currentSectionId) {
            link.classList.add('active');
        }
    });
}

// Run on scroll and load
window.addEventListener('scroll', updateActiveMenu);
window.addEventListener('load', updateActiveMenu);

// Reveal elements on scroll
const revealElements = document.querySelectorAll('.reveal');

function revealOnScroll() {
    const windowHeight = window.innerHeight;
    revealElements.forEach(el => {
        const elementTop = el.getBoundingClientRect().top;
        if (elementTop < windowHeight - 100) {
            el.classList.add('active-reveal');
        }
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
