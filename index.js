document.addEventListener('DOMContentLoaded', () => {
    const menuIcon = document.getElementById('menuicon'); // menu button (hamburger icon)
    const navbar = document.querySelector('.navbar');     // navbar container
    const navLinks = document.querySelectorAll('.navbar a'); // all nav links

    // ✅ Toggle mobile navbar
    menuIcon.addEventListener('click', () => {
        navbar.classList.toggle('active'); // show/hide navbar
        menuIcon.classList.toggle('fa-bars');   // swap icon
        menuIcon.classList.toggle('fa-xmark');  // swap icon
    });

    // ✅ Close navbar when clicking a link (on mobile)
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navbar.classList.contains('active')) {
                navbar.classList.remove('active');
                menuIcon.classList.add('fa-bars');   // reset back to bars
                menuIcon.classList.remove('fa-xmark');
            }
        });
    });

    // ✅ Smooth scroll for internal links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href && href.startsWith('#')) {
                e.preventDefault();
                document.querySelector(href).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
