// Countdown Timer
function updateCountdown() {
    const now = new Date().getTime();
    const endTime = new Date().getTime() + (8 * 60 * 60 * 1000) + (52 * 60 * 1000); // 8h 52min from now
    const timeLeft = endTime - now;

    if (timeLeft > 0) {
        const hours = Math.floor(timeLeft / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);

        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
    } else {
        // Reset countdown when it reaches zero
        document.getElementById('countdown').innerHTML = '<span>00</span>h <span>00</span>min <span>00</span>seg';
    }
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown(); // Initial call

// Hero Section Animations - OTIMIZADA para não interferir com conteúdo HTML
function initHeroAnimations() {
    const heroElements = document.querySelectorAll('.hero-badge, .hero-logo, .hero-title, .hero-subtitle-main, .hero-stats, .hero-cta, .hero-proof');
    
    heroElements.forEach((element, index) => {
        if (element) {
            // Apenas aplicar animações visuais, sem modificar conteúdo
            element.style.opacity = '0';
            element.style.transform = 'translateY(20px)';
            element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }, index * 150 + 300);
        }
    });

    // Animate floating elements
    const floatingElements = document.querySelectorAll('.floating-element');
    floatingElements.forEach((element, index) => {
        if (element) {
            element.style.opacity = '0';
            element.style.transform = 'scale(0.8)';
            element.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
            
            setTimeout(() => {
                element.style.opacity = '1';
                element.style.transform = 'scale(1)';
            }, 800 + index * 200);
        }
    });
}

// Animate hero stats numbers
function animateHeroStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    statNumbers.forEach(stat => {
        const finalText = stat.textContent;
        const isNumber = /\d+/.test(finalText);
        
        if (isNumber) {
            const finalValue = parseInt(finalText.replace(/\D/g, ''));
            animateValue(stat, 0, finalValue, 2000, finalText);
        }
    });
}

// Enhanced value animation function
function animateValue(element, start, end, duration, finalText) {
    const startTime = performance.now();
    
    function updateValue(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = start + (end - start) * progress;
        
        if (finalText.includes('+')) {
            element.textContent = Math.floor(current) + '+';
        } else if (finalText.includes('h')) {
            element.textContent = Math.floor(current) + 'h';
        } else {
            element.textContent = Math.floor(current);
        }
        
        if (progress < 1) {
            requestAnimationFrame(updateValue);
        }
    }
    
    requestAnimationFrame(updateValue);
}

// Add parallax effect to floating elements - OTIMIZADO
function addFloatingParallax() {
    const floatingElements = document.querySelectorAll('.floating-element');
    
    if (floatingElements.length > 0) {
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const rate = scrolled * -0.05; // Reduzido para evitar movimentos excessivos
            
            floatingElements.forEach((element, index) => {
                if (element) {
                    const speed = 0.02 + (index * 0.01); // Velocidade reduzida
                    element.style.transform = `translateY(${rate * speed}px)`;
                }
            });
        });
    }
}

// Add hover effects to hero elements
function addHeroHoverEffects() {
    const heroStats = document.querySelectorAll('.hero-stat');
    
    heroStats.forEach(stat => {
        stat.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
            this.style.transition = 'transform 0.3s ease';
        });
        
        stat.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

    // Add click effect to logo icon
    const logoIcon = document.querySelector('.logo-icon');
    if (logoIcon) {
        logoIcon.addEventListener('click', function() {
            this.style.animation = 'spin 1s linear infinite';
            setTimeout(() => {
                this.style.animation = '';
            }, 1000);
        });
    }
}

// Add CSS animation for spin
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
    
    @keyframes float {
        0%, 100% { transform: translateY(0px) rotate(0deg); }
        33% { transform: translateY(-20px) rotate(120deg); }
        66% { transform: translateY(10px) rotate(240deg); }
    }
    
    @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.05); }
    }
    
    @keyframes flame {
        0% { transform: scale(1) rotate(-5deg); }
        100% { transform: scale(1.1) rotate(5deg); }
    }
    
    @keyframes rocket {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-3px); }
    }
`;
document.head.appendChild(style);

// Curriculum Tabs
document.addEventListener('DOMContentLoaded', function() {
    // Initialize hero animations
    initHeroAnimations();
    
    // Animate hero stats after a delay
    setTimeout(animateHeroStats, 1500);
    
    // Add floating parallax effect
    addFloatingParallax();
    
    // Add hero hover effects
    addHeroHoverEffects();

    const tabs = document.querySelectorAll('.tab');
    const tabContents = document.querySelectorAll('.tab-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const targetTab = tab.getAttribute('data-tab');
            
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(content => content.classList.remove('active'));
            
            // Add active class to clicked tab and corresponding content
            tab.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    // FAQ Accordion
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            
            // Close all FAQ items
            faqItems.forEach(faqItem => {
                faqItem.classList.remove('active');
            });
            
            // Open clicked item if it wasn't active
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add scroll effects
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.stat-item, .benefit-item, .method-card, .testimonial-card, .curriculum-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Header banner scroll effect
    const headerBanner = document.querySelector('.header-banner');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling down
            headerBanner.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling up
            headerBanner.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });

    // Add transition to header banner
    headerBanner.style.transition = 'transform 0.3s ease';

    // CTA Button click handlers
    const ctaButtons = document.querySelectorAll('.cta-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add click animation
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Here you would typically redirect to checkout or show a modal
            console.log('CTA button clicked:', this.textContent);
            
            // Example: Show alert (replace with actual checkout logic)
            if (this.textContent.includes('GARANTIR') || this.textContent.includes('QUERO SER')) {
                alert('Redirecionando para a página de checkout...');
            }
        });
    });

    // WhatsApp button functionality
    const whatsappButton = document.querySelector('.whatsapp-float');
    whatsappButton.addEventListener('click', () => {
        const phoneNumber = '5511999999999'; // Replace with actual phone number
        const message = 'Olá! Gostaria de saber mais sobre o curso "Criando Ebooks em Tempo Recorde"';
        const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
        window.open(whatsappUrl, '_blank');
    });

    // Curriculum download button
    const curriculumBtn = document.querySelector('.curriculum-btn');
    if (curriculumBtn) {
        curriculumBtn.addEventListener('click', () => {
            // Here you would typically trigger a download or show a modal
            console.log('Curriculum download requested');
            alert('Baixando grade curricular...');
        });
    }

    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('.tab, .journey-tab, .testimonials-tab, .community-tab, .mentor-tab, .offer-tab, .faq-tab');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.boxShadow = '0 10px 25px rgba(139, 92, 246, 0.3)';
        });
        
        el.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });

    // Add loading animation for images (if any are added later)
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        img.addEventListener('load', function() {
            this.style.opacity = '1';
        });
        
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
    });

    // Parallax effect for hero section - REMOVIDO para evitar espaço preto
    // const hero = document.querySelector('.hero');
    // window.addEventListener('scroll', () => {
    //     const scrolled = window.pageYOffset;
    //     const rate = scrolled * -0.5;
    //     hero.style.transform = `translateY(${rate}px)`;
    // });

    // Add typing effect to hero title - CORRIGIDO para não sobrescrever HTML
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        // Preservar o HTML original em vez de sobrescrever
        const originalHTML = heroTitle.innerHTML;
        
        // Apenas adicionar efeito de fade-in, sem sobrescrever o conteúdo
        heroTitle.style.opacity = '0';
        heroTitle.style.transition = 'opacity 1s ease';
        
        setTimeout(() => {
            heroTitle.style.opacity = '1';
        }, 500);
        
        // Opcional: Adicionar efeito de destaque nos highlights
        const highlights = heroTitle.querySelectorAll('.highlight');
        highlights.forEach((highlight, index) => {
            highlight.style.opacity = '0';
            highlight.style.transition = 'opacity 0.8s ease';
            
            setTimeout(() => {
                highlight.style.opacity = '1';
            }, 800 + (index * 200));
        });
    }

    // Add scroll progress indicator
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(90deg, #8B5CF6, #10B981);
        z-index: 1001;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const scrollTop = document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        progressBar.style.width = scrollPercent + '%';
    });

    // Add mobile menu toggle (if needed for responsive design)
    const mobileMenuToggle = document.createElement('button');
    mobileMenuToggle.innerHTML = '<i class="fas fa-bars"></i>';
    mobileMenuToggle.style.cssText = `
        display: none;
        position: fixed;
        top: 20px;
        right: 20px;
        z-index: 1002;
        background: #8B5CF6;
        border: none;
        color: white;
        padding: 10px;
        border-radius: 8px;
        cursor: pointer;
    `;
    
    if (window.innerWidth <= 768) {
        document.body.appendChild(mobileMenuToggle);
    }

    // Add keyboard navigation support
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            // Close any open modals or dropdowns
            faqItems.forEach(item => item.classList.remove('active'));
        }
    });

    // Performance optimization: Debounce scroll events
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

    const debouncedScrollHandler = debounce(() => {
        // Handle scroll-based animations here
    }, 16); // ~60fps

    window.addEventListener('scroll', debouncedScrollHandler);
});

// Add some additional utility functions
function animateValue(element, start, end, duration) {
    const startTime = performance.now();
    
    function updateValue(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        const current = start + (end - start) * progress;
        element.textContent = Math.floor(current);
        
        if (progress < 1) {
            requestAnimationFrame(updateValue);
        }
    }
    
    requestAnimationFrame(updateValue);
}

// Animate stats when they come into view
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statNumber = entry.target.querySelector('h3');
            const finalValue = parseInt(statNumber.textContent.replace(/\D/g, ''));
            
            if (finalValue > 0) {
                animateValue(statNumber, 0, finalValue, 2000);
                statsObserver.unobserve(entry.target);
            }
        }
    });
}, { threshold: 0.5 });

document.addEventListener('DOMContentLoaded', () => {
    const statItems = document.querySelectorAll('.stat-item');
    statItems.forEach(item => statsObserver.observe(item));
});

// Add some Easter eggs for fun
let clickCount = 0;
const logoIcon = document.querySelector('.logo-icon');

if (logoIcon) {
    logoIcon.addEventListener('click', () => {
        clickCount++;
        if (clickCount === 5) {
            logoIcon.style.animation = 'spin 1s linear infinite';
            setTimeout(() => {
                logoIcon.style.animation = '';
                clickCount = 0;
            }, 3000);
        }
    });
}
