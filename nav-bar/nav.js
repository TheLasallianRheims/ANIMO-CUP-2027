        const menuButton = document.querySelector('.menu');
        const navMenu = document.getElementById('nav-menu');

        const currentPage = window.location.pathname.split('/').pop() || 'index.html';

        navMenu.querySelectorAll('.nav-button').forEach((link) => {
            const linkPage = link.getAttribute('href');

            if (linkPage === currentPage) {
                link.classList.add('active');
                link.setAttribute('aria-current', 'page');
            }
        });

        const setMenuState = (isOpen) => {
            navMenu.classList.toggle('is-open', isOpen);
            menuButton.setAttribute('aria-expanded', String(isOpen));
            menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
        };

        menuButton.addEventListener('click', () => setMenuState(!navMenu.classList.contains('is-open')));
        navMenu.addEventListener('click', (event) => {
            if (event.target.closest('.nav-button')) setMenuState(false);
        });
        document.addEventListener('click', (event) => {
            if (!event.target.closest('.navbar') && navMenu.classList.contains('is-open')) setMenuState(false);
        });
        document.addEventListener('keydown', (event) => {
            if (event.key === 'Escape') setMenuState(false);
        });