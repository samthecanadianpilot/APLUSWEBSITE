document.addEventListener('DOMContentLoaded', () => {
    // Initialize Icons
    if(window.lucide) {
        lucide.createIcons();
    }

    // Mobile Menu Toggle
    const menuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNav = document.querySelector('.mobile-nav');

    if (menuToggle && mobileNav) {
        menuToggle.addEventListener('click', () => {
            mobileNav.classList.toggle('open');
            const icon = mobileNav.classList.contains('open') ? 'x' : 'menu';
            menuToggle.innerHTML = `<i data-lucide="${icon}"></i>`;
            lucide.createIcons();
        });
    }

    // FAQ Accordion
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all others
            document.querySelectorAll('.faq-item').forEach(faq => {
                faq.classList.remove('active');
                faq.querySelector('.faq-question').classList.remove('active');
            });

            if (!isActive) {
                item.classList.add('active');
                question.classList.add('active');
            }
        });
    });

    // Subpage Dropdown active highlighting (Simple logic)
    const currentPath = window.location.pathname.split('/').pop();
    if(currentPath) {
        const activeLinks = document.querySelectorAll(`.main-nav a[href="${currentPath}"]`);
        activeLinks.forEach(link => {
            link.style.color = "var(--primary)";
        });
    }
});
