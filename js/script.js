/* ========================================
   RESPONSIVE LANDING PAGE - ADVANCED JS
   Production-ready interactions & animations
   ======================================== */

class CloudSyncApp {
    constructor() {
        this.hamburger = document.getElementById('hamburger');
        this.navMenu = document.getElementById('navMenu');
        this.contactForm = document.getElementById('contactForm');
        this.pricingToggle = document.getElementById('pricingToggle');
        this.header = document.getElementById('header');
        
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupIntersectionObserver();
        this.setupScrollEffects();
        console.log('✓ CloudSync App Initialized');
    }

    // ========== MOBILE MENU HANDLING ==========
    setupEventListeners() {
        // Hamburger menu toggle
        if (this.hamburger) {
            this.hamburger.addEventListener('click', (e) => {
                e.stopPropagation();
                this.toggleMobileMenu();
            });
        }

        // Close menu when clicking on nav links
        const navLinks = this.navMenu.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                this.closeMobileMenu();
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!e.target.closest('.navbar-content')) {
                this.closeMobileMenu();
            }
        });

        // Smooth scroll for all anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    this.smoothScroll(target);
                    this.updateActiveNav(anchor.getAttribute('href'));
                }
            });
        });

        // Form submission
        if (this.contactForm) {
            this.contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Pricing toggle
        if (this.pricingToggle) {
            this.pricingToggle.addEventListener('change', () => this.togglePricing());
        }

        // CTA buttons
        document.querySelectorAll('[data-action="cta"], [data-action="trial"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.smoothScroll(document.getElementById('contact'));
            });
        });

        // Demo button
        document.querySelectorAll('[data-action="demo"]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                this.showDemoModal();
            });
        });
    }

    toggleMobileMenu() {
        const isActive = this.hamburger.classList.toggle('active');
        this.navMenu.classList.toggle('active', isActive);
        this.navMenu.setAttribute('aria-hidden', !isActive);
        this.hamburger.setAttribute('aria-expanded', isActive);
        document.body.style.overflow = isActive ? 'hidden' : '';
    }

    closeMobileMenu() {
        this.hamburger.classList.remove('active');
        this.navMenu.classList.remove('active');
        this.navMenu.setAttribute('aria-hidden', 'true');
        this.hamburger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
    }

    // ========== FORM HANDLING ==========
    handleFormSubmit(e) {
        e.preventDefault();
        
        const fullName = document.getElementById('fullName');
        const email = document.getElementById('email');
        const phone = document.getElementById('phone');
        const companySize = document.getElementById('companySize');
        const submitBtn = document.getElementById('submitBtn');

        // Validate form
        let isValid = true;
        [fullName, email, phone, companySize].forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        if (!isValid) return;

        // Show loading state
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';
        submitBtn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            const formData = {
                name: fullName.value,
                email: email.value,
                phone: phone.value,
                company: companySize.value,
                timestamp: new Date().toISOString()
            };

            console.log('✓ Form submitted:', formData);

            // Show success state
            this.contactForm.style.display = 'none';
            document.getElementById('formSuccess').style.display = 'block';

            // Reset button
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;

            // Reset form after 5 seconds
            document.getElementById('resetForm').addEventListener('click', () => {
                this.resetContactForm();
            });
        }, 1500);
    }

    validateField(field) {
        const value = field.value.trim();
        const errorMsg = field.parentElement.querySelector('.error-message');
        const error = field.getAttribute('data-error');

        let isValid = true;
        errorMsg.classList.remove('show');

        if (!value) {
            isValid = false;
        } else if (field.type === 'email' && !this.isValidEmail(value)) {
            isValid = false;
        } else if (field.type === 'tel' && value && !this.isValidPhone(value)) {
            isValid = false;
        }

        if (!isValid) {
            field.classList.add('error');
            errorMsg.textContent = error;
            errorMsg.classList.add('show');
        } else {
            field.classList.remove('error');
        }

        return isValid;
    }

    isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    isValidPhone(phone) {
        return /^[\d\s\-\+\(\)]{10,}$/.test(phone.replace(/\s/g, ''));
    }

    resetContactForm() {
        this.contactForm.reset();
        document.getElementById('formSuccess').style.display = 'none';
        this.contactForm.style.display = 'grid';
        document.querySelectorAll('.form-group input, .form-group select').forEach(field => {
            field.classList.remove('error');
            const errMsg = field.parentElement.querySelector('.error-message');
            if (errMsg) errMsg.classList.remove('show');
        });
    }

    // ========== PRICING TOGGLE ==========
    togglePricing() {
        const isAnnual = this.pricingToggle.checked;
        document.querySelectorAll('.pricing-card .amount').forEach(amount => {
            const monthly = parseFloat(amount.getAttribute('data-monthly'));
            const annual = parseFloat(amount.getAttribute('data-annual'));
            const price = isAnnual ? annual : monthly;
            amount.textContent = price;
        });
    }

    // ========== SCROLL EFFECTS ==========
    setupScrollEffects() {
        window.addEventListener('scroll', () => {
            this.updateHeaderShadow();
            this.updateActiveNavLink();
        });
    }

    updateHeaderShadow() {
        if (window.scrollY > 10) {
            this.header.classList.add('scrolled');
        } else {
            this.header.classList.remove('scrolled');
        }
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollPos >= sectionTop && scrollPos < sectionBottom) {
                const navLinks = document.querySelectorAll('.nav-menu a');
                navLinks.forEach(link => link.classList.remove('active'));
                const activeLink = document.querySelector(`.nav-menu a[href="#${section.id}"]`);
                if (activeLink) activeLink.classList.add('active');
            }
        });
    }

    updateActiveNav(sectionId) {
        const navLinks = document.querySelectorAll('.nav-menu a');
        navLinks.forEach(link => link.classList.remove('active'));
        const activeLink = document.querySelector(`.nav-menu a[href="${sectionId}"]`);
        if (activeLink) activeLink.classList.add('active');
    }

    // ========== SMOOTH SCROLLING ==========
    smoothScroll(target) {
        const targetPos = target.getBoundingClientRect().top + window.pageYOffset - 80;
        window.scrollTo({
            top: targetPos,
            behavior: 'smooth'
        });
    }

    // ========== INTERSECTION OBSERVER ==========
    setupIntersectionObserver() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.observed) {
                    this.animateElement(entry.target);
                    entry.target.dataset.observed = 'true';
                }
            });
        }, observerOptions);

        // Observe all animated elements
        ['feature-card', 'testimonial-card', 'pricing-card'].forEach(className => {
            document.querySelectorAll(`.${className}`).forEach(el => observer.observe(el));
        });

        // Observe stat counters
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.dataset.counted) {
                    this.animateStats(entry.target);
                    entry.target.dataset.counted = 'true';
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll('.stat').forEach(stat => statsObserver.observe(stat));
    }

    animateElement(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        
        requestAnimationFrame(() => {
            element.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)';
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        });
    }

    animateStats(statElement) {
        const statNumber = statElement.querySelector('.stat-number');
        if (!statNumber) return;

        const text = statNumber.textContent;
        const numberMatch = text.match(/(\d+)/);
        if (!numberMatch) return;

        const targetNumber = parseInt(numberMatch[0]);
        const duration = 2000;
        const startTime = Date.now();

        statNumber.style.transition = 'all 0.6s ease';

        const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const current = Math.floor(targetNumber * this.easeOutQuad(progress));
            
            statNumber.textContent = current + text.substring(numberMatch[0].length);

            if (progress < 1) {
                requestAnimationFrame(animate);
            }
        };

        requestAnimationFrame(animate);
    }

    easeOutQuad(t) {
        return t * (2 - t);
    }

    // ========== DEMO MODAL ==========
    showDemoModal() {
        const modal = document.createElement('div');
        modal.className = 'demo-modal';
        modal.innerHTML = `
            <div class="demo-modal-content">
                <button class="demo-modal-close">&times;</button>
                <div class="demo-modal-header">
                    <h2>CloudSync Demo Video</h2>
                </div>
                <div class="demo-modal-body">
                    <iframe 
                        width="100%" 
                        height="400" 
                        src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" 
                        frameborder="0" 
                        allowfullscreen>
                    </iframe>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        const style = document.createElement('style');
        style.textContent = `
            .demo-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.7);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 1000;
                animation: fadeIn 0.3s ease;
            }

            .demo-modal-content {
                background: white;
                border-radius: 1rem;
                max-width: 800px;
                width: 90%;
                max-height: 90vh;
                overflow-y: auto;
                position: relative;
                box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
            }

            .demo-modal-header {
                padding: 1.5rem;
                border-bottom: 1px solid #e5e7eb;
            }

            .demo-modal-header h2 {
                margin: 0;
                font-size: 1.5rem;
                color: #1f2937;
            }

            .demo-modal-body {
                padding: 1.5rem;
            }

            .demo-modal-close {
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: none;
                border: none;
                font-size: 2rem;
                cursor: pointer;
                color: #6b7280;
                z-index: 1001;
            }

            .demo-modal-close:hover {
                color: #1f2937;
            }

            @keyframes fadeIn {
                from { opacity: 0; }
                to { opacity: 1; }
            }
        `;

        document.head.appendChild(style);

        const closeBtn = modal.querySelector('.demo-modal-close');
        closeBtn.addEventListener('click', () => {
            modal.remove();
            style.remove();
        });

        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
                style.remove();
            }
        });
    }
}

// ==========================================
// Initialize app when DOM is ready
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
    new CloudSyncApp();

        @media (max-width: 1023px) {
            .nav-menu.active {
                display: flex !important;
                flex-direction: column;
                position: absolute;
                top: 100%;
                left: 0;
                right: 0;
                background-color: white;
                box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
                padding: 1rem;
                gap: 0.5rem;
                z-index: 99;
                animation: slideDown 0.3s ease;
            }

            .nav-menu.active a {
                display: block;
                padding: 1rem;
                text-align: center;
                border-radius: 0.5rem;
                transition: all 0.2s ease;
            }

            .nav-menu.active a:hover {
                background-color: #f3f4f6;
            }

            .btn-nav {
                display: none;
            }

            @keyframes slideDown {
                from {
                    opacity: 0;
                    transform: translateY(-10px);
                }
                to {
                    opacity: 1;
                    transform: translateY(0);
                }
            }
        }
    `;
    document.head.appendChild(mobileMenuStyle);

    // Web Vitals tracking (optional)
    console.log('✓ CloudSync Landing Page Ready');
});

// Performance monitoring
if ('PerformanceObserver' in window) {
    try {
        const observer = new PerformanceObserver((list) => {
            list.getEntries().forEach((entry) => {
                console.log(`Performance: ${entry.name} - ${entry.duration.toFixed(2)}ms`);
            });
        });
        observer.observe({ entryTypes: ['navigation', 'resource'] });
    } catch (e) {
        // Performance observer not supported
    }
}
