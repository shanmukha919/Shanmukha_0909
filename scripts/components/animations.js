// ===== Animation Manager =====
class AnimationManager {
    constructor() {
        this.observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };
        this.init();
    }

    init() {
        this.initScrollAnimations();
        this.initCustomCursor();
        this.initSkillAnimations();
    }

    initScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    // Animate skill progress bars
                    if (entry.target.classList.contains('skill-card')) {
                        this.animateSkillProgress(entry.target);
                    }
                }
            });
        }, this.observerOptions);

        // Observe elements for animation
        const animateElements = document.querySelectorAll(
            '.skill-card, .project-card, .timeline-item, .education-card'
        );
        
        animateElements.forEach(el => {
            observer.observe(el);
        });
    }

    initCustomCursor() {
        const cursor = document.querySelector('.custom-cursor');
        const cursorFollower = document.querySelector('.cursor-follower');

        if (!cursor || !cursorFollower) return;

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Follower with delay
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 100);
        });

        // Hover effects
        const hoverElements = document.querySelectorAll(
            'a, button, .btn, .menu-toggle, .theme-toggle, .project-card, .skill-card, .social-link'
        );

        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursor.classList.add('hover');
                cursorFollower.classList.add('hover');
            });
            
            el.addEventListener('mouseleave', () => {
                cursor.classList.remove('hover');
                cursorFollower.classList.remove('hover');
            });
        });

        // Hide cursor when leaving window
        document.addEventListener('mouseleave', () => {
            cursor.style.opacity = '0';
            cursorFollower.style.opacity = '0';
        });

        document.addEventListener('mouseenter', () => {
            cursor.style.opacity = '1';
            cursorFollower.style.opacity = '1';
        });
    }

    initSkillAnimations() {
        // This will be triggered when skills come into view
    }

    animateSkillProgress(skillCard) {
        const progressFill = skillCard.querySelector('.progress-fill');
        if (progressFill) {
            const percent = progressFill.getAttribute('data-percent');
            setTimeout(() => {
                progressFill.style.width = percent;
            }, 300);
        }
    }

    // Utility function for staggered animations
    staggerAnimation(elements, delay = 100) {
        elements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('animate-in');
            }, index * delay);
        });
    }
}

export default AnimationManager;