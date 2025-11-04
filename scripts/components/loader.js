// ===== Loader Component =====
class Loader {
    constructor() {
        this.loader = document.querySelector('.loader');
        this.init();
    }

    init() {
        if (!this.loader) return;
        
        window.addEventListener('load', () => {
            setTimeout(() => {
                this.hide();
            }, 1500);
        });

        // Fallback: hide loader after 3 seconds max
        setTimeout(() => {
            this.hide();
        }, 3000);
    }

    hide() {
        if (this.loader) {
            this.loader.classList.add('hidden');
            
            // Remove from DOM after animation
            setTimeout(() => {
                this.loader.style.display = 'none';
            }, 500);
        }
    }

    show() {
        if (this.loader) {
            this.loader.style.display = 'flex';
            this.loader.classList.remove('hidden');
        }
    }
}

export default Loader;