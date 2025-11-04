// ===== Navigation Manager =====
class NavigationManager {
    constructor() {
        this.header = document.querySelector('.header');
        this.menuToggle = document.getElementById('menu-toggle');
        this.navbar = document.getElementById('navbar');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.sections = document.querySelectorAll('section');
        this.init();
    }

    init() {
        // Scroll event for sticky header
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Mobile menu toggle
        if (this.menuToggle) {
            this.menuToggle.addEventListener('click', () => this.toggleMobileMenu());
        }
        
        // Close mobile menu when clicking on links
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => this.closeMobileMenu());
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => this.handleOutsideClick(e));
        
        // Active link highlighting
        window.addEventListener('scroll', () => this.updateActiveLink());
    }

    handleScroll() {
        if (!this.header) return;
        
        // Sticky header
        if (window.scrollY > 100) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }
    }

    toggleMobileMenu() {
        if (!this.menuToggle || !this.navbar) return;
        
        this.menuToggle.classList.toggle('active');
        this.navbar.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        if (this.navbar.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
    }

    closeMobileMenu() {
        if (!this.menuToggle || !this.navbar) return;
        
        this.menuToggle.classList.remove('active');
        this.navbar.classList.remove('active');
        document.body.style.overflow = '';
    }

    handleOutsideClick(e) {
        if (!this.navbar || !this.menuToggle) return;
        
        if (!this.navbar.contains(e.target) && 
            !this.menuToggle.contains(e.target) && 
            this.navbar.classList.contains('active')) {
            this.closeMobileMenu();
        }
    }

    updateActiveLink() {
        let current = '';
        const scrollPos = window.scrollY + 100;

        this.sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });

        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // Smooth scroll to section
    smoothScroll(targetId) {
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    }
}

export default NavigationManager;