const menuIcon = document.querySelector('#menu-icon');
const navLinks = document.querySelector('.nav-links');
const reveals = document.querySelectorAll('.reveal');
const header = document.querySelector('header');

// Dark Mode
const toggle = document.getElementById('theme-toggle');

if (localStorage.getItem('theme') === 'dark') {
    document.body.classList.add('dark-mode');
    toggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
} else {
    toggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
}

toggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        toggle.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        localStorage.setItem('theme', 'light');
        toggle.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
});

let lastScrollTop = 0;

menuIcon.onclick = () => {
    navLinks.classList.toggle('active');
    document.querySelector('header').classList.toggle('menu-open');

    if (navLinks.classList.contains('active')) {
        menuIcon.classList.remove('bx-menu');
        menuIcon.classList.add('bx-x');
    } else {
        menuIcon.classList.remove('bx-x');
        menuIcon.classList.add('bx-menu');
    }
};

// Reveal elements on scroll
window.addEventListener('scroll', () => {

    let currentScroll =
        window.pageYOffset ||
        document.documentElement.scrollTop;

    if (currentScroll > lastScrollTop && currentScroll > 100) {
        header.classList.add('hide');
    } else {
        header.classList.remove('hide');

        navLinks.classList.remove('active');
        menuIcon.classList.remove('active');
        menuIcon.classList.remove('bx-x');
        menuIcon.classList.add('bx-menu');
    }

    lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;

    reveals.forEach(reveal => {
        const revealPosition =
            reveal.getBoundingClientRect().top;

        const screenPosition =
            window.innerHeight / 1.3;

        if (revealPosition < screenPosition) {
            reveal.classList.add('active');
        }
    });
});
