/* ============================================
   MIEL DE MOUTON - ANIMATIONS INTERACTIVES
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ============================================
    // HEADER SCROLL EFFECT
    // ============================================
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;

        if (currentScroll > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        lastScroll = currentScroll;
    });

    // ============================================
    // FADE IN ON SCROLL (Intersection Observer)
    // ============================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                // Optional: stop observing after animation
                // fadeObserver.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all elements with fade-in class
    document.querySelectorAll('.fade-in').forEach(el => {
        fadeObserver.observe(el);
    });

    // Auto-add fade-in to cards and sections
    const animateElements = document.querySelectorAll(
        '.valeur-card, .membre-card, .projet-card, .produit-card, ' +
        '.derive-card, .partenaire-card, .avis-card, .faq-item, ' +
        '.livraison-option, .contact-method, .timeline-content'
    );

    animateElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `all 0.6s cubic-bezier(0.4, 0, 0.2, 1) ${index * 0.1}s`;

        const cardObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, 100);
                }
            });
        }, { threshold: 0.1 });

        cardObserver.observe(el);
    });

    // ============================================
    // PARALLAX EFFECT ON MOUSE MOVE
    // ============================================
    const landingSection = document.querySelector('.landing-section');
    const landingImage = document.querySelector('.landing-image-container img');

    if (landingSection && landingImage) {
        landingSection.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const { innerWidth, innerHeight } = window;

            const xPos = (clientX / innerWidth - 0.5) * 20;
            const yPos = (clientY / innerHeight - 0.5) * 20;

            landingImage.style.transform = `
                translateY(${-10 + yPos * 0.5}px)
                rotateX(${yPos * 0.3}deg)
                rotateY(${-xPos * 0.3}deg)
            `;
        });

        landingSection.addEventListener('mouseleave', () => {
            landingImage.style.transform = 'translateY(0) rotateX(0) rotateY(0)';
        });
    }

    // ============================================
    // MAGNETIC BUTTONS
    // ============================================
    const magneticButtons = document.querySelectorAll('.cta-button, .buy-button, .produit-button, .invest-button');

    magneticButtons.forEach(button => {
        button.addEventListener('mousemove', (e) => {
            const rect = button.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            button.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px) scale(1.05)`;
        });

        button.addEventListener('mouseleave', () => {
            button.style.transform = 'translate(0, 0) scale(1)';
        });
    });

    // ============================================
    // TILT EFFECT ON CARDS
    // ============================================
    const tiltCards = document.querySelectorAll(
        '.produit-card, .projet-card, .valeur-card, .membre-card'
    );

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;

            card.style.transform = `
                perspective(1000px)
                rotateX(${rotateX}deg)
                rotateY(${rotateY}deg)
                translateY(-10px)
                scale(1.02)
            `;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0) scale(1)';
        });
    });

    // ============================================
    // SMOOTH SCROLL FOR ANCHOR LINKS
    // ============================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // ============================================
    // TYPING EFFECT FOR TITLES (Optional)
    // ============================================
    const typingElements = document.querySelectorAll('[data-typing]');

    typingElements.forEach(element => {
        const text = element.textContent;
        element.textContent = '';
        element.style.opacity = '1';

        let i = 0;
        const typeWriter = () => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
                setTimeout(typeWriter, 50);
            }
        };

        const typeObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    typeWriter();
                    typeObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        typeObserver.observe(element);
    });

    // ============================================
    // COUNTER ANIMATION
    // ============================================
    const counters = document.querySelectorAll('.stat-number');

    counters.forEach(counter => {
        const target = counter.textContent;
        const isNumber = !isNaN(parseInt(target));

        if (isNumber) {
            const countTo = parseInt(target);
            counter.textContent = '0';

            const counterObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        let current = 0;
                        const increment = countTo / 50;
                        const timer = setInterval(() => {
                            current += increment;
                            if (current >= countTo) {
                                counter.textContent = target;
                                clearInterval(timer);
                            } else {
                                counter.textContent = Math.floor(current);
                            }
                        }, 30);
                        counterObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.5 });

            counterObserver.observe(counter);
        }
    });

    // ============================================
    // PROGRESS BAR ANIMATION
    // ============================================
    const progressBars = document.querySelectorAll('.progress-fill');

    progressBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.width = '0';

        const progressObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        bar.style.width = width;
                    }, 300);
                    progressObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        progressObserver.observe(bar);
    });

    // ============================================
    // PARTICLE CURSOR TRAIL (Subtle)
    // ============================================
    const createParticle = (x, y) => {
        const particle = document.createElement('div');
        particle.className = 'cursor-particle';
        particle.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: linear-gradient(135deg, #4ecdc4, #ff6b6b);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            left: ${x}px;
            top: ${y}px;
            opacity: 0.8;
            transition: all 0.5s ease;
        `;
        document.body.appendChild(particle);

        setTimeout(() => {
            particle.style.opacity = '0';
            particle.style.transform = 'scale(0)';
        }, 10);

        setTimeout(() => {
            particle.remove();
        }, 500);
    };

    let particleThrottle = false;
    document.addEventListener('mousemove', (e) => {
        if (!particleThrottle) {
            particleThrottle = true;
            createParticle(e.clientX, e.clientY);
            setTimeout(() => {
                particleThrottle = false;
            }, 50);
        }
    });

    // ============================================
    // LOADING ANIMATION
    // ============================================
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });

    // ============================================
    // EASTER EGG - Konami Code
    // ============================================
    const konamiCode = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
    let konamiIndex = 0;

    document.addEventListener('keydown', (e) => {
        if (e.key === konamiCode[konamiIndex]) {
            konamiIndex++;
            if (konamiIndex === konamiCode.length) {
                // Easter egg activated!
                document.body.style.animation = 'rainbow 2s infinite';
                const style = document.createElement('style');
                style.textContent = `
                    @keyframes rainbow {
                        0% { filter: hue-rotate(0deg); }
                        100% { filter: hue-rotate(360deg); }
                    }
                `;
                document.head.appendChild(style);

                setTimeout(() => {
                    document.body.style.animation = '';
                    style.remove();
                }, 5000);

                konamiIndex = 0;
            }
        } else {
            konamiIndex = 0;
        }
    });

    // ============================================
    // LAZY LOADING IMAGES
    // ============================================
    const lazyImages = document.querySelectorAll('img[data-src]');

    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    lazyImages.forEach(img => imageObserver.observe(img));

    // ============================================
    // SHEEP SOUND ON BUY BUTTON (Fun!)
    // ============================================
    const buyButtons = document.querySelectorAll('.buy-button, .produit-button');

    buyButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();

            // Create floating text
            const floatingText = document.createElement('div');
            floatingText.textContent = 'Bêêêêh! 🐑';
            floatingText.style.cssText = `
                position: fixed;
                left: ${e.clientX}px;
                top: ${e.clientY}px;
                font-size: 2rem;
                font-weight: bold;
                color: #ffd700;
                pointer-events: none;
                z-index: 10000;
                animation: floatUp 1.5s ease-out forwards;
                text-shadow: 0 0 20px rgba(255, 215, 0, 0.8);
            `;
            document.body.appendChild(floatingText);

            // Add animation keyframes if not exists
            if (!document.querySelector('#float-animation')) {
                const style = document.createElement('style');
                style.id = 'float-animation';
                style.textContent = `
                    @keyframes floatUp {
                        0% {
                            opacity: 1;
                            transform: translateY(0) scale(1);
                        }
                        100% {
                            opacity: 0;
                            transform: translateY(-100px) scale(1.5);
                        }
                    }
                `;
                document.head.appendChild(style);
            }

            setTimeout(() => {
                floatingText.remove();
            }, 1500);
        });
    });

    console.log('🐑 Miel de Mouton - Site chargé avec succès!');
    console.log('🍯 Astuce: Essayez le code Konami pour une surprise!');

});
