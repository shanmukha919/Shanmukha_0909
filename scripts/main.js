// ===== Import Modules =====
import AnimationManager from './components/animations.js';
import ThemeManager from './components/theme.js';
import NavigationManager from './components/navigation.js';
import FormHandler from './components/form.js';
import Loader from './components/loader.js';

// ===== Main Application =====
class PortfolioApp {
    constructor() {
        this.init();
    }

    init() {
        // Initialize all components
        this.initTypedJS();
        this.initScrollAnimations();
        this.initBackToTop();
        this.setCurrentYear();
        
        // Initialize managers
        this.animationManager = new AnimationManager();
        this.themeManager = new ThemeManager();
        this.navigationManager = new NavigationManager();
        this.formHandler = new FormHandler();
        this.loader = new Loader();
    }

    initTypedJS() {
        if (typeof Typed !== 'undefined') {
            new Typed('.text-animate h3', {
                strings: ['Full Stack Developer', 'Web Designer', 'Problem Solver'],
                typeSpeed: 100,
                backSpeed: 60,
                loop: true
            });
        }
    }

    initScrollAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.skill-card, .project-card, .timeline-item').forEach(el => {
            observer.observe(el);
        });
    }

    initBackToTop() {
        const backToTopBtn = document.getElementById('back-to-top');
        
        if (!backToTopBtn) return;
        
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        });

        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    setCurrentYear() {
        const currentYearElement = document.getElementById('current-year');
        if (currentYearElement) {
            currentYearElement.textContent = new Date().getFullYear();
        }
    }
}

// ===== Resume Functions =====
function viewResume() {
    const modal = document.getElementById('resume-modal');
    const viewer = document.getElementById('resume-viewer');
    const fallback = document.querySelector('.modal-fallback');
    
    if (!modal || !viewer || !fallback) return;
    
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    
    // Try to display the PDF
    viewer.src = 'assets/documents/Shanmukha 3.1 resume.pdf';
    viewer.style.display = 'block';
    fallback.style.display = 'none';
    
    viewer.onerror = function() {
        viewer.style.display = 'none';
        fallback.style.display = 'block';
    };
}


function downloadResume() {
    const link = document.createElement('a');
    link.href = 'assets/documents/Shanmukha 3.1 resume.pdf';
    link.download = 'Shanmukha_Potturi_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}

function closeModal() {
    const modal = document.getElementById('resume-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// ===== Tab Functionality =====
function initTabs() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetTab = button.getAttribute('data-tab');
            
            // Remove active class from all buttons and panels
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Add active class to clicked button and corresponding panel
            button.classList.add('active');
            const targetPanel = document.getElementById(targetTab);
            if (targetPanel) {
                targetPanel.classList.add('active');
            }
        });
    });
}

// ===== Initialize App =====
document.addEventListener('DOMContentLoaded', () => {
    new PortfolioApp();
    initTabs();
    
    // Close modal when clicking outside or on close button
    const modalClose = document.getElementById('modal-close');
    const resumeModal = document.getElementById('resume-modal');
    
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }
    
    if (resumeModal) {
        resumeModal.addEventListener('click', (e) => {
            if (e.target === resumeModal) {
                closeModal();
            }
        });
    }
});

// ===== Export for Module Usage =====
export { viewResume, downloadResume, closeModal };

// Theme switching functionality
document.addEventListener('DOMContentLoaded', function() {
    // Get all theme buttons
    const themeButtons = document.querySelectorAll('.theme-btn');
    
    // Add click event to each theme button
    themeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            
            // Remove all theme classes from body
            document.body.className = '';
            
            // Add the selected theme class
            if (theme !== 'default') {
                document.body.classList.add(`theme-${theme}`);
            }
            
            // Update active button
            themeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Save theme preference to localStorage
            localStorage.setItem('portfolio-theme', theme);
        });
    });
    
    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
        // Remove all theme classes first
        document.body.className = '';
        
        // Add saved theme
        if (savedTheme !== 'default') {
            document.body.classList.add(`theme-${savedTheme}`);
        }
        
        // Update active button
        themeButtons.forEach(b => {
            b.classList.remove('active');
            if (b.getAttribute('data-theme') === savedTheme) {
                b.classList.add('active');
            }
        });
    }
});
// Simple theme switching
document.addEventListener('DOMContentLoaded', function() {
    const themeButtons = document.querySelectorAll('.theme-btn');
    
    themeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            
            // Reset body classes and add selected theme
            document.body.className = theme === 'default' ? '' : `theme-${theme}`;
            
            // Update active states
            themeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Save to localStorage
            localStorage.setItem('portfolio-theme', theme);
        });
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
        document.body.className = savedTheme === 'default' ? '' : `theme-${savedTheme}`;
        document.querySelector(`[data-theme="${savedTheme}"]`).classList.add('active');
    }
});
// Debug version with console logs
document.addEventListener('DOMContentLoaded', function() {
    console.log('Theme script loaded');
    
    const themeButtons = document.querySelectorAll('.theme-btn');
    console.log('Found theme buttons:', themeButtons.length);
    
    themeButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const theme = this.getAttribute('data-theme');
            console.log('Theme clicked:', theme);
            
            // Clear all theme classes
            document.body.className = '';
            console.log('Body classes cleared');
            
            // Add selected theme
            if (theme !== 'default') {
                document.body.classList.add(`theme-${theme}`);
                console.log('Added theme class:', `theme-${theme}`);
            }
            
            // Update active states
            themeButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            
            // Save preference
            localStorage.setItem('portfolio-theme', theme);
            console.log('Theme saved to localStorage:', theme);
        });
    });
    
    // Load saved theme
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme) {
        console.log('Loading saved theme:', savedTheme);
        document.body.className = savedTheme === 'default' ? '' : `theme-${savedTheme}`;
        const activeBtn = document.querySelector(`[data-theme="${savedTheme}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
        }
    }
});

