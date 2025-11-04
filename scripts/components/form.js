// ===== Form Handler =====
class FormHandler {
    constructor() {
        this.contactForm = document.getElementById('contact-form');
        this.formStatus = document.getElementById('form-status');
        this.submitBtn = this.contactForm?.querySelector('button[type="submit"]');
        this.init();
    }

    init() {
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => this.handleSubmit(e));
            this.initRealTimeValidation();
        }
    }

    handleSubmit(e) {
        e.preventDefault();
        
        if (!this.validateForm()) {
            return;
        }

        this.setLoadingState(true);
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            this.handleSuccess();
            this.setLoadingState(false);
        }, 2000);
    }

    validateForm() {
        let isValid = true;
        
        // Name validation
        const name = document.getElementById('name');
        if (!name || !name.value.trim()) {
            this.showError(name, 'Name is required');
            isValid = false;
        } else {
            this.clearError(name);
        }

        // Email validation
        const email = document.getElementById('email');
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!email || !email.value.trim()) {
            this.showError(email, 'Email is required');
            isValid = false;
        } else if (!emailRegex.test(email.value)) {
            this.showError(email, 'Please enter a valid email');
            isValid = false;
        } else {
            this.clearError(email);
        }

        // Message validation
        const message = document.getElementById('message');
        if (!message || !message.value.trim()) {
            this.showError(message, 'Message is required');
            isValid = false;
        } else if (message.value.trim().length < 10) {
            this.showError(message, 'Message must be at least 10 characters');
            isValid = false;
        } else {
            this.clearError(message);
        }

        return isValid;
    }

    showError(field, message) {
        if (!field) return;
        
        this.clearError(field);
        
        const errorDiv = document.createElement('div');
        errorDiv.className = 'field-error';
        errorDiv.style.cssText = `
            color: #ff3333;
            font-size: 1.2rem;
            margin-top: 0.5rem;
            text-align: left;
        `;
        errorDiv.textContent = message;
        
        field.parentNode.appendChild(errorDiv);
        field.style.borderColor = '#ff3333';
    }

    clearError(field) {
        if (!field || !field.parentNode) return;
        
        const existingError = field.parentNode.querySelector('.field-error');
        if (existingError) {
            existingError.remove();
        }
        field.style.borderColor = '';
    }

    initRealTimeValidation() {
        const fields = ['name', 'email', 'message'];
        
        fields.forEach(fieldName => {
            const field = document.getElementById(fieldName);
            if (field) {
                field.addEventListener('input', () => {
                    this.clearError(field);
                });
                
                field.addEventListener('blur', () => {
                    // Quick validation on blur
                    if (field.value.trim()) {
                        this.clearError(field);
                    }
                });
            }
        });
    }

    setLoadingState(loading) {
        if (!this.submitBtn) return;
        
        const btnText = this.submitBtn.querySelector('.btn-text');
        const btnLoader = this.submitBtn.querySelector('.btn-loader');
        
        if (loading) {
            btnText.style.display = 'none';
            if (btnLoader) btnLoader.style.display = 'inline-block';
            this.submitBtn.disabled = true;
        } else {
            if (btnText) btnText.style.display = 'inline-block';
            if (btnLoader) btnLoader.style.display = 'none';
            this.submitBtn.disabled = false;
        }
    }

    handleSuccess() {
        this.showStatus('Message sent successfully!', 'success');
        if (this.contactForm) {
            this.contactForm.reset();
            
            // Clear any remaining errors
            this.contactForm.querySelectorAll('.field-error').forEach(error => error.remove());
        }
    }

    handleError(message) {
        this.showStatus(message || 'There was an error sending your message. Please try again.', 'error');
    }

    showStatus(message, type) {
        if (!this.formStatus) return;
        
        this.formStatus.textContent = message;
        this.formStatus.className = `form-status ${type}`;
        this.formStatus.style.display = 'block';
        
        // Auto-hide after 5 seconds
        setTimeout(() => {
            this.formStatus.style.display = 'none';
        }, 5000);
    }
}

export default FormHandler;