document.addEventListener('DOMContentLoaded', () => {

    const header = document.getElementById('header');
    let lastScrollTop = 0;
    const headerHeight = header.offsetHeight;
    
    window.addEventListener('scroll', () => {
        let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

        if (currentScroll > headerHeight) {
            if (currentScroll > lastScrollTop) {
                header.classList.add('header-hidden');
            } else {
                header.classList.remove('header-hidden');
            }
        } else {
             header.classList.remove('header-hidden');
        }
        
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;
    }, false);


    const menuToggle = document.getElementById('menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');

    menuToggle.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
            }
        });
    });


    const openModalBtn = document.getElementById('open-modal-btn');
    const closeModalBtn = document.getElementById('close-modal-btn');
    const privacyModal = document.getElementById('privacy-modal');

    openModalBtn.addEventListener('click', () => {
        privacyModal.classList.remove('hidden');
        setTimeout(() => privacyModal.style.opacity = '1', 10); 
    });

    closeModalBtn.addEventListener('click', () => {
        privacyModal.classList.add('hidden');
        privacyModal.style.opacity = '0';
    });

    privacyModal.addEventListener('click', (e) => {
        if (e.target === privacyModal) {
            privacyModal.classList.add('hidden');
            privacyModal.style.opacity = '0';
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && !privacyModal.classList.contains('hidden')) {
            privacyModal.classList.add('hidden');
            privacyModal.style.opacity = '0';
        }
    });

});