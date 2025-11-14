// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    
    // Mobile Detection
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // Page Preloader
    const preloader = document.getElementById('preloader');
    
    // Simulate loading time and hide preloader
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.style.overflow = 'visible';
        
        // Start stagger animations
        setTimeout(() => {
            triggerEntranceAnimations();
        }, 300);
    }, 3000);

    // Text Reveal Animation
    function createTextReveal(element) {
        const text = element.textContent;
        element.innerHTML = '';
        
        [...text].forEach((char, index) => {
            const span = document.createElement('span');
            span.textContent = char === ' ' ? '\u00A0' : char;
            span.classList.add('char');
            element.appendChild(span);
        });
    }

    // Counter Animation
    function animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const increment = target / 60; // 60 frames for smooth animation
        let current = 0;
        
        const updateCounter = () => {
            if (current < target) {
                current += increment;
                element.textContent = Math.ceil(current);
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };
        
        updateCounter();
    }

    // Entrance Animations
    function triggerEntranceAnimations() {
        // Animate navigation
        const nav = document.querySelector('.navbar');
        nav.style.animation = 'slideDown 0.8s ease-out forwards';
        
        // Animate hero content with stagger
        const heroElements = document.querySelectorAll('.hero-text .fade-in-up, .hero-text .fade-in-delay');
        heroElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('visible');
            }, index * 200);
        });

        // Animate section titles with text reveal
        const sectionTitles = document.querySelectorAll('.section-title');
        sectionTitles.forEach(title => {
            createTextReveal(title);
        });
    }

    // Parallax Elements (Desktop Only for Performance)
    function updateParallax() {
        if (isMobile) return; // Skip parallax on mobile for better performance
        
        const scrolled = window.pageYOffset;
        
        // Hero parallax
        const hero = document.querySelector('.hero');
        if (hero) {
            hero.style.transform = `translateY(${scrolled * 0.3}px)`; // Reduced intensity for mobile
        }
        
        // Floating shapes parallax
        const shapes = document.querySelectorAll('.shape');
        if (shapes.length && !isMobile) {
            shapes.forEach((shape, index) => {
                const speed = 0.3 + (index * 0.05); // Reduced speed for better performance
                shape.style.transform = `translateY(${scrolled * speed}px) rotate(${scrolled * 0.05}deg)`;
            });
        }
    }

    // Enhanced scroll event with throttling
    let ticking = false;
    function handleScroll() {
        if (!ticking) {
            requestAnimationFrame(() => {
                updateParallax();
                ticking = false;
            });
            ticking = true;
        }
    }

    // Only add scroll listener if not on mobile or enable with reduced functionality
    if (!isMobile) {
        window.addEventListener('scroll', handleScroll);
    } else {
        // Lightweight scroll handler for mobile
        let mobileScrollTimeout;
        window.addEventListener('scroll', () => {
            clearTimeout(mobileScrollTimeout);
            mobileScrollTimeout = setTimeout(() => {
                // Minimal scroll effects for mobile
                const scrolled = window.pageYOffset;
                if (scrolled > 100) {
                    document.body.classList.add('scrolled');
                } else {
                    document.body.classList.remove('scrolled');
                }
            }, 100);
        }, { passive: true });
    }

    // Contact Page Specific Animations
    function triggerContactAnimations() {
        // Animate contact items with stagger
        const contactItems = document.querySelectorAll('.animated-contact-item');
        contactItems.forEach((item, index) => {
            setTimeout(() => {
                item.classList.add('visible');
            }, index * 200);
        });
        
        // Start typewriter effect for header
        startTypewriterEffect();
    }

    function startTypewriterEffect() {
        const typewriterText = document.querySelector('.typewriter-text');
        if (typewriterText) {
            typewriterText.style.animation = 'typewriter 2s steps(12) 0.5s both, blinkCursor 1s infinite 0.5s';
        }
    }

    // Enhanced Form Interactions
    function setupFormAnimations() {
        const form = document.getElementById('contactForm');
        const inputs = document.querySelectorAll('.floating-input');
        const submitBtn = document.querySelector('.animated-submit-btn');

        // Input focus animations
        inputs.forEach(input => {
            input.addEventListener('focus', function() {
                this.parentElement.classList.add('focused');
                this.classList.add('input-active');
            });

            input.addEventListener('blur', function() {
                this.parentElement.classList.remove('focused');
                this.classList.remove('input-active');
                
                // Validate input on blur
                if (this.hasAttribute('required') && !this.value.trim()) {
                    this.classList.add('error');
                    this.parentElement.classList.add('shake');
                    
                    setTimeout(() => {
                        this.parentElement.classList.remove('shake');
                    }, 600);
                } else {
                    this.classList.remove('error');
                }
            });

            // Real-time validation
            input.addEventListener('input', function() {
                this.classList.remove('error');
                
                if (this.type === 'email' && this.value) {
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(this.value)) {
                        this.classList.add('error');
                    } else {
                        this.classList.add('valid');
                        this.parentElement.classList.add('success-pulse');
                        
                        setTimeout(() => {
                            this.parentElement.classList.remove('success-pulse');
                        }, 600);
                    }
                }
            });
        });

        // Form submission with animations
        if (form) {
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                handleFormSubmission(this, submitBtn);
            });
        }

        // Clickable contact info
        const clickableTexts = document.querySelectorAll('.clickable-text');
        clickableTexts.forEach(text => {
            text.addEventListener('click', function() {
                const value = this.textContent.trim();
                
                if (value.includes('@')) {
                    // Email
                    window.location.href = `mailto:${value}`;
                } else if (value.includes('+')) {
                    // Phone
                    window.location.href = `tel:${value}`;
                }
                
                // Add click animation
                this.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    this.style.transform = 'translateX(5px)';
                }, 100);
            });
        });
    }

    function handleFormSubmission(form, submitBtn) {
        const inputs = form.querySelectorAll('.floating-input[required]');
        let isValid = true;

        // Validate all required fields
        inputs.forEach(input => {
            if (!input.value.trim()) {
                isValid = false;
                input.classList.add('error');
                input.parentElement.classList.add('shake');
                
                setTimeout(() => {
                    input.parentElement.classList.remove('shake');
                }, 600);
            }
        });

        if (!isValid) {
            showFormError('Please fill in all required fields.');
            return;
        }

        // Email validation
        const emailInput = form.querySelector('input[type="email"]');
        if (emailInput && emailInput.value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(emailInput.value)) {
                isValid = false;
                emailInput.classList.add('error');
                emailInput.parentElement.classList.add('shake');
                showFormError('Please enter a valid email address.');
                return;
            }
        }

        // Show loading state
        submitBtn.classList.add('loading');
        submitBtn.disabled = true;

        // Simulate form submission (replace with actual submission logic)
        setTimeout(() => {
            submitBtn.classList.remove('loading');
            submitBtn.classList.add('success');
            
            // Reset form after success
            setTimeout(() => {
                form.reset();
                submitBtn.classList.remove('success');
                submitBtn.disabled = false;
                
                // Clear all input states
                inputs.forEach(input => {
                    input.classList.remove('error', 'valid');
                });
                
                showFormSuccess('Message sent successfully!');
            }, 2000);
        }, 2000);
    }

    function showFormError(message) {
        // Create or update notification
        createNotification(message, 'error');
    }

    function showFormSuccess(message) {
        createNotification(message, 'success');
    }

    function createNotification(message, type) {
        // Remove existing notifications
        const existingNotification = document.querySelector('.form-notification');
        if (existingNotification) {
            existingNotification.remove();
        }

        const notification = document.createElement('div');
        notification.className = `form-notification ${type}`;
        notification.textContent = message;
        
        // Style the notification
        notification.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            color: white;
            font-weight: 600;
            z-index: 10000;
            transform: translateX(400px);
            transition: transform 0.3s ease;
            ${type === 'error' ? 'background: linear-gradient(45deg, #ef4444, #dc2626);' : 'background: linear-gradient(45deg, #22c55e, #16a34a);'}
        `;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove
        setTimeout(() => {
            notification.style.transform = 'translateX(400px)';
            setTimeout(() => {
                notification.remove();
            }, 300);
        }, 3000);
    }

    // Initialize contact animations after DOM load
    setupFormAnimations();
    
    // Mobile Navigation Toggle
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Toggle mobile menu
    navToggle.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        // Prevent scrolling when mobile menu is open
        if (navMenu.classList.contains('active')) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'visible';
        }
    });

    // Close mobile menu when clicking on a link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = 'visible'; // Restore scrolling
        });
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', function(e) {
        const isClickInsideNav = navMenu.contains(e.target) || navToggle.contains(e.target);
        if (!isClickInsideNav && navMenu.classList.contains('active')) {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            document.body.style.overflow = 'visible'; // Restore scrolling
        }
    });

    // Smooth scrolling for navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const offsetTop = targetSection.offsetTop - 80; // Account for fixed navbar
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Navbar background change on scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.style.background = 'rgba(30, 41, 59, 0.98)';
            navbar.style.boxShadow = '0 2px 20px rgba(37, 99, 235, 0.4)';
        } else {
            navbar.style.background = 'rgba(30, 41, 59, 0.95)';
            navbar.style.boxShadow = '0 2px 20px rgba(37, 99, 235, 0.3)';
        }
    });

    // Active navigation link highlighting
    const sections = document.querySelectorAll('section[id]');
    
    function highlightNavLink() {
        const scrollPos = window.scrollY + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`a[href="#${sectionId}"]`);
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => link.classList.remove('active'));
                if (navLink) {
                    navLink.classList.add('active');
                }
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink);

    // Scroll animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Animate skill bars when skills section comes into view
                if (entry.target.classList.contains('skills')) {
                    animateSkillBars();
                }
                
                // Animate counters when stats section comes into view
                if (entry.target.classList.contains('counter-animate')) {
                    const counter = entry.target.querySelector('.counter');
                    if (counter) {
                        setTimeout(() => {
                            animateCounter(counter);
                        }, 500);
                    }
                }
                
                // Animate social links when contact section comes into view
                if (entry.target.classList.contains('contact')) {
                    const socialLinks = document.querySelectorAll('.animated-social');
                    socialLinks.forEach((link, index) => {
                        setTimeout(() => {
                            link.classList.add('bounce-in');
                        }, index * 100);
                    });
                    
                    // Trigger contact animations
                    triggerContactAnimations();
                }
                
                // Animate contact items
                if (entry.target.classList.contains('animated-contact-item')) {
                    entry.target.classList.add('visible');
                }
            }
        });
    }, observerOptions);

    // Add animation classes to elements
    const fadeElements = document.querySelectorAll('.section-title');
    const slideLeftElements = document.querySelectorAll('.about-text, .contact-info');
    const slideRightElements = document.querySelectorAll('.contact-form');
    const zoomElements = document.querySelectorAll('.stat');
    const rotateElements = document.querySelectorAll('.skill-category');
    const projectCards = document.querySelectorAll('.project-card');
    
    // Apply different animations to different elements
    fadeElements.forEach((el, index) => {
        el.classList.add('fade-in');
        if (index > 0) el.classList.add(`animate-delay-${Math.min(index, 6)}`);
        observer.observe(el);
    });
    
    slideLeftElements.forEach((el, index) => {
        el.classList.add('slide-in-left');
        observer.observe(el);
    });
    
    slideRightElements.forEach((el, index) => {
        el.classList.add('slide-in-right');
        observer.observe(el);
    });
    
    zoomElements.forEach((el, index) => {
        el.classList.add('zoom-in', `animate-delay-${index + 1}`);
        observer.observe(el);
    });
    
    rotateElements.forEach((el, index) => {
        el.classList.add('rotate-in', `animate-delay-${index + 1}`);
        observer.observe(el);
    });
    
    projectCards.forEach((el, index) => {
        el.classList.add('fade-in', `animate-delay-${index + 1}`);
        observer.observe(el);
    });

    // Observe sections and elements for animations
    sections.forEach(section => {
        observer.observe(section);
    });
    
    // Observe counter elements
    const counterElements = document.querySelectorAll('.counter-animate');
    counterElements.forEach(el => {
        observer.observe(el);
    });
    
    // Observe all fade elements
    const allFadeElements = document.querySelectorAll('.fade-in-up, .fade-in-delay');
    allFadeElements.forEach(el => {
        observer.observe(el);
    });
    
    // Observe slide elements
    const slideElements = document.querySelectorAll('.slide-in-left, .slide-in-right');
    slideElements.forEach(el => {
        observer.observe(el);
    });
    
    // Observe contact items
    const contactItems = document.querySelectorAll('.animated-contact-item');
    contactItems.forEach(el => {
        observer.observe(el);
    });

    // Animate skill bars
    function animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            setTimeout(() => {
                bar.style.width = width;
            }, 200);
        });
    }



    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const hero = document.querySelector('.hero');
        const heroContent = document.querySelector('.hero-content');
        
        if (hero && heroContent) {
            const rate = scrolled * -0.5;
            heroContent.style.transform = `translateY(${rate}px)`;
        }
    });

    // Project card hover effects
    const hoverProjectCards = document.querySelectorAll('.project-card');
    hoverProjectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-15px) scale(1.03)';
            this.classList.add('pulse-animation');
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
            this.classList.remove('pulse-animation');
        });
    });

    // Contact form handling - Opens WhatsApp
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = {
                name: document.getElementById('name').value,
                email: document.getElementById('email').value,
                subject: document.getElementById('subject').value,
                message: document.getElementById('message').value
            };
            
            // Simple form validation
            if (!formData.name || !formData.email || !formData.message) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(formData.email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Create WhatsApp message
            const whatsappMessage = `Hello! I'm ${formData.name}%0A%0A` +
                                  `*Subject:* ${formData.subject}%0A%0A` +
                                  `*Message:* ${formData.message}%0A%0A` +
                                  `*Email:* ${formData.email}%0A%0A` +
                                  `Sent from your portfolio website.`;
            
            // WhatsApp number
            const phoneNumber = "919751987380"; // India country code + your number
            
            // Create WhatsApp URL
            const whatsappURL = `https://wa.me/${phoneNumber}?text=${whatsappMessage}`;
            
            // Open WhatsApp
            window.open(whatsappURL, '_blank');
            
            // Show success message and reset form
            showNotification('Opening WhatsApp chat...', 'success');
            contactForm.reset();
        });
    }

    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;
        
        // Add notification styles if not already added
        if (!document.getElementById('notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.innerHTML = `
                .notification {
                    position: fixed;
                    top: 100px;
                    right: 20px;
                    padding: 15px 20px;
                    border-radius: 8px;
                    color: white;
                    font-weight: 500;
                    z-index: 10000;
                    transform: translateX(400px);
                    transition: transform 0.3s ease;
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    max-width: 350px;
                }
                .notification.success {
                    background: #10b981;
                }
                .notification.error {
                    background: #ef4444;
                }
                .notification.info {
                    background: #3b82f6;
                }
                .notification.show {
                    transform: translateX(0);
                }
                .notification-close {
                    background: none;
                    border: none;
                    color: white;
                    font-size: 18px;
                    cursor: pointer;
                    padding: 0;
                }
            `;
            document.head.appendChild(styles);
        }
        
        document.body.appendChild(notification);
        
        // Show notification
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Hide notification after 5 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 5000);
        
        // Close button functionality
        notification.querySelector('.notification-close').addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        });
    }

    // Scroll to top functionality
    const scrollTopBtn = document.createElement('button');
    scrollTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
    scrollTopBtn.className = 'scroll-top-btn';
    scrollTopBtn.setAttribute('aria-label', 'Scroll to top');
    
    // Add scroll to top button styles
    const scrollBtnStyles = document.createElement('style');
    scrollBtnStyles.innerHTML = `
        .scroll-top-btn {
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: #2563eb;
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            font-size: 18px;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            visibility: hidden;
            transition: all 0.3s ease;
            z-index: 1000;
        }
        .scroll-top-btn.visible {
            opacity: 1;
            visibility: visible;
        }
        .scroll-top-btn:hover {
            background: #1e40af;
        }
    `;
    document.head.appendChild(scrollBtnStyles);
    document.body.appendChild(scrollTopBtn);
    
    // Show/hide scroll to top button
    window.addEventListener('scroll', function() {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    
    // Scroll to top functionality
    scrollTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Preloader
    function showPreloader() {
        const preloader = document.createElement('div');
        preloader.className = 'preloader';
        preloader.innerHTML = `
            <div class="preloader-content">
                <div class="spinner"></div>
                <p>Loading...</p>
            </div>
        `;
        
        const preloaderStyles = document.createElement('style');
        preloaderStyles.innerHTML = `
            .preloader {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: #0f172a;
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                opacity: 1;
                transition: opacity 0.5s ease;
            }
            .preloader.fade-out {
                opacity: 0;
                pointer-events: none;
            }
            .preloader-content {
                text-align: center;
                color: #e2e8f0;
            }
            .spinner {
                width: 40px;
                height: 40px;
                border: 3px solid #1e293b;
                border-top: 3px solid #2563eb;
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin: 0 auto 15px;
            }
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(preloaderStyles);
        document.body.appendChild(preloader);
        
        // Hide preloader after everything loads
        window.addEventListener('load', function() {
            setTimeout(() => {
                preloader.classList.add('fade-out');
                setTimeout(() => {
                    document.body.removeChild(preloader);
                }, 500);
            }, 1000);
        });
    }

    // Initialize preloader
    showPreloader();

    // Simple interactive elements
    const profileImg = document.querySelector('.profile-img');
    if (profileImg) {
        profileImg.addEventListener('click', function() {
            this.style.transform = 'scale(1.1) rotate(360deg)';
            setTimeout(() => {
                this.style.transform = 'scale(1) rotate(0deg)';
            }, 1000);
        });
    }

    // Easter egg - Konami code
    let konamiCode = [];
    const konamiSequence = [
        'ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown',
        'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight',
        'KeyB', 'KeyA'
    ];
    
    document.addEventListener('keydown', function(e) {
        konamiCode.push(e.code);
        
        if (konamiCode.length > konamiSequence.length) {
            konamiCode.shift();
        }
        
        if (JSON.stringify(konamiCode) === JSON.stringify(konamiSequence)) {
            showNotification('🎉 Easter egg found! You discovered the Konami code!', 'success');
            document.body.style.animation = 'rainbow 2s infinite';
            
            const rainbowStyles = document.createElement('style');
            rainbowStyles.innerHTML = `
                @keyframes rainbow {
                    0% { filter: hue-rotate(0deg); }
                    100% { filter: hue-rotate(360deg); }
                }
            `;
            document.head.appendChild(rainbowStyles);
            
            setTimeout(() => {
                document.body.style.animation = '';
            }, 4000);
        }
    });

    console.log('%c👋 Hello there! Welcome to my portfolio!', 'color: #2563eb; font-size: 16px; font-weight: bold;');
    console.log('%cI see you\'re checking out the console. Feel free to explore the code!', 'color: #64748b; font-size: 12px;');

});

// Additional utility functions

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Throttle function for scroll events
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// Performance optimized scroll handler
const optimizedScrollHandler = throttle(function() {
    // Any scroll-based animations or effects can go here
}, 16); // ~60fps

window.addEventListener('scroll', optimizedScrollHandler);

// Lazy loading for images (if needed in the future)
function lazyLoadImages() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading if there are lazy images
if (document.querySelectorAll('img[data-src]').length > 0) {
    lazyLoadImages();
}

// Minimalistic Animations - Intersection Observer
function initMinimalisticAnimations() {
    const animatedElements = document.querySelectorAll('.fade-in-up, .fade-in-delay');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); // Only animate once
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    animatedElements.forEach(element => {
        observer.observe(element);
    });
}

// Initialize minimalistic animations
initMinimalisticAnimations();