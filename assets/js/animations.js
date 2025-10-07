// Advanced Animations for Black & Blue Website

class AnimationController {
    constructor() {
        this.isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        this.animations = new Map();
        this.init();
    }
    
    init() {
        if (this.isReducedMotion) {
            console.log('Reduced motion preference detected - limiting animations');
            return;
        }
        
        this.setupScrollAnimations();
        this.setupHoverEffects();
        this.setupGlitchEffects();
        this.setupParticleSystem();
        this.setupTextAnimations();
    }
    
    setupScrollAnimations() {
        // Create intersection observer for scroll-based animations
        const scrollObserver = new IntersectionObserver(
            (entries) => this.handleScrollAnimations(entries),
            {
                threshold: [0.1, 0.5, 0.9],
                rootMargin: '-10% 0px -10% 0px'
            }
        );
        
        // Observe all animatable elements
        document.querySelectorAll('[data-animate]').forEach(el => {
            scrollObserver.observe(el);
        });
    }
    
    handleScrollAnimations(entries) {
        entries.forEach(entry => {
            const element = entry.target;
            const animationType = element.dataset.animate;
            
            if (entry.isIntersecting) {
                this.triggerAnimation(element, animationType);
            }
        });
    }
    
    triggerAnimation(element, type) {
        switch (type) {
            case 'fadeInUp':
                element.style.animation = 'fadeInUp 0.8s ease-out forwards';
                break;
            case 'slideInLeft':
                element.style.animation = 'fadeInLeft 0.8s ease-out forwards';
                break;
            case 'slideInRight':
                element.style.animation = 'fadeInRight 0.8s ease-out forwards';
                break;
            case 'scaleIn':
                element.style.animation = 'scaleUp 0.6s ease-out forwards';
                break;
            case 'glitchIn':
                element.classList.add('animate-glitch');
                setTimeout(() => element.classList.remove('animate-glitch'), 1000);
                break;
            default:
                element.style.animation = 'fadeInUp 0.8s ease-out forwards';
        }
    }
    
    setupHoverEffects() {
        // Enhanced button hover effects
        document.querySelectorAll('.btn').forEach(btn => {
            this.addRippleEffect(btn);
            this.addMagneticEffect(btn);
        });
        
        // Product card hover effects
        document.querySelectorAll('.product-card').forEach(card => {
            this.addTiltEffect(card);
            this.addGlowEffect(card);
        });
        
        // Navigation link effects
        document.querySelectorAll('.nav-link').forEach(link => {
            this.addUnderlineAnimation(link);
        });
    }
    
    addRippleEffect(element) {
        element.addEventListener('click', (e) => {
            const ripple = document.createElement('span');
            const rect = element.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.cssText = `
                position: absolute;
                width: ${size}px;
                height: ${size}px;
                left: ${x}px;
                top: ${y}px;
                border-radius: 50%;
                background: rgba(255, 255, 255, 0.3);
                transform: scale(0);
                animation: ripple 0.6s ease-out;
                pointer-events: none;
            `;
            
            element.style.position = 'relative';
            element.style.overflow = 'hidden';
            element.appendChild(ripple);
            
            setTimeout(() => ripple.remove(), 600);
        });
    }
    
    addMagneticEffect(element) {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            element.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'translate(0, 0)';
        });
    }
    
    addTiltEffect(element) {
        element.addEventListener('mousemove', (e) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            element.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`;
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        });
    }
    
    addGlowEffect(element) {
        element.addEventListener('mouseenter', () => {
            element.style.boxShadow = '0 0 30px rgba(0, 102, 255, 0.4)';
            element.style.borderColor = 'var(--primary-blue)';
        });
        
        element.addEventListener('mouseleave', () => {
            element.style.boxShadow = '';
            element.style.borderColor = '';
        });
    }
    
    addUnderlineAnimation(element) {
        const underline = document.createElement('div');
        underline.style.cssText = `
            position: absolute;
            bottom: -5px;
            left: 0;
            width: 0;
            height: 2px;
            background: linear-gradient(90deg, var(--primary-blue), var(--neon-blue));
            transition: width 0.3s ease;
        `;
        
        element.style.position = 'relative';
        element.appendChild(underline);
        
        element.addEventListener('mouseenter', () => {
            underline.style.width = '100%';
        });
        
        element.addEventListener('mouseleave', () => {
            underline.style.width = '0';
        });
    }
    
    setupGlitchEffects() {
        // Add random glitch effects to certain elements
        const glitchElements = document.querySelectorAll('.logo-text-black, .hero-title .word');
        
        glitchElements.forEach(element => {
            setInterval(() => {
                if (Math.random() < 0.1) { // 10% chance every interval
                    this.triggerGlitch(element);
                }
            }, 5000);
        });
    }
    
    triggerGlitch(element) {
        element.classList.add('animate-glitch');
        setTimeout(() => {
            element.classList.remove('animate-glitch');
        }, 300);
    }
    
    setupParticleSystem() {
        this.createFloatingParticles();
        this.createMouseTrail();
    }
    
    createFloatingParticles() {
        const particleContainer = document.createElement('div');
        particleContainer.className = 'floating-particles';
        particleContainer.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            pointer-events: none;
            z-index: 1;
            overflow: hidden;
        `;
        
        document.body.appendChild(particleContainer);
        
        for (let i = 0; i < 50; i++) {
            this.createParticle(particleContainer);
        }
    }
    
    createParticle(container) {
        const particle = document.createElement('div');
        const size = Math.random() * 4 + 1;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;
        const color = Math.random() > 0.5 ? 'var(--primary-blue)' : 'var(--neon-blue)';
        
        particle.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50%;
            left: ${x}px;
            top: ${y}px;
            opacity: ${Math.random() * 0.5 + 0.2};
            animation: particleFloat ${15 + Math.random() * 10}s linear infinite;
        `;
        
        container.appendChild(particle);
        
        // Remove and recreate particle after animation
        setTimeout(() => {
            particle.remove();
            this.createParticle(container);
        }, (15 + Math.random() * 10) * 1000);
    }
    
    createMouseTrail() {
        let mouseX = 0;
        let mouseY = 0;
        const trails = [];
        
        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            
            this.addTrailPoint(mouseX, mouseY, trails);
        });
        
        // Animate trail
        const animateTrail = () => {
            trails.forEach((point, index) => {
                point.life -= 0.02;
                point.x += (mouseX - point.x) * 0.1;
                point.y += (mouseY - point.y) * 0.1;
                
                if (point.element) {
                    point.element.style.left = point.x + 'px';
                    point.element.style.top = point.y + 'px';
                    point.element.style.opacity = point.life;
                    point.element.style.transform = `scale(${point.life})`;
                }
                
                if (point.life <= 0) {
                    if (point.element) {
                        point.element.remove();
                    }
                    trails.splice(index, 1);
                }
            });
            
            requestAnimationFrame(animateTrail);
        };
        
        animateTrail();
    }
    
    addTrailPoint(x, y, trails) {
        if (trails.length > 20) return; // Limit trail length
        
        const point = {
            x: x,
            y: y,
            life: 1,
            element: document.createElement('div')
        };
        
        point.element.style.cssText = `
            position: fixed;
            width: 6px;
            height: 6px;
            background: var(--neon-blue);
            border-radius: 50%;
            pointer-events: none;
            z-index: 9999;
            box-shadow: 0 0 10px var(--neon-blue);
        `;
        
        document.body.appendChild(point.element);
        trails.push(point);
    }
    
    setupTextAnimations() {
        this.setupTypewriterEffect();
        this.setupTextReveal();
        this.setupCounterAnimations();
    }
    
    setupTypewriterEffect() {
        document.querySelectorAll('[data-typewriter]').forEach(element => {
            const text = element.textContent;
            const speed = parseInt(element.dataset.speed) || 100;
            
            element.textContent = '';
            element.style.borderRight = '2px solid var(--primary-blue)';
            
            let i = 0;
            const timer = setInterval(() => {
                element.textContent += text.charAt(i);
                i++;
                
                if (i >= text.length) {
                    clearInterval(timer);
                    setTimeout(() => {
                        element.style.borderRight = 'none';
                    }, 1000);
                }
            }, speed);
        });
    }
    
    setupTextReveal() {
        document.querySelectorAll('[data-text-reveal]').forEach(element => {
            const words = element.textContent.split(' ');
            element.innerHTML = words.map(word => 
                `<span class="word-reveal" style="opacity: 0; transform: translateY(20px);">${word}</span>`
            ).join(' ');
            
            const wordSpans = element.querySelectorAll('.word-reveal');
            wordSpans.forEach((span, index) => {
                setTimeout(() => {
                    span.style.transition = 'all 0.6s ease';
                    span.style.opacity = '1';
                    span.style.transform = 'translateY(0)';
                }, index * 100);
            });
        });
    }
    
    setupCounterAnimations() {
        document.querySelectorAll('[data-counter]').forEach(element => {
            const target = parseInt(element.dataset.counter);
            const duration = parseInt(element.dataset.duration) || 2000;
            const increment = target / (duration / 16);
            
            let current = 0;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current);
                }
            }, 16);
        });
    }
    
    // Utility method to add custom animations
    addCustomAnimation(element, animationName, duration = '1s') {
        element.style.animation = `${animationName} ${duration} ease-out forwards`;
        
        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, parseFloat(duration) * 1000);
        });
    }
    
    // Method to create and inject CSS animations dynamically
    createAnimation(name, keyframes) {
        const style = document.createElement('style');
        style.textContent = `
            @keyframes ${name} {
                ${keyframes}
            }
        `;
        document.head.appendChild(style);
    }
}

// Parallax Scroll Controller
class ParallaxController {
    constructor() {
        this.elements = [];
        this.init();
    }
    
    init() {
        this.setupParallaxElements();
        this.bindEvents();
    }
    
    setupParallaxElements() {
        document.querySelectorAll('[data-parallax]').forEach(element => {
            const speed = parseFloat(element.dataset.parallax) || 0.5;
            this.elements.push({ element, speed });
        });
    }
    
    bindEvents() {
        window.addEventListener('scroll', () => this.updateParallax(), { passive: true });
    }
    
    updateParallax() {
        const scrollY = window.pageYOffset;
        
        this.elements.forEach(({ element, speed }) => {
            const yPos = -(scrollY * speed);
            element.style.transform = `translateY(${yPos}px)`;
        });
    }
}

// 3D Card Effect Controller
class Card3DController {
    constructor() {
        this.init();
    }
    
    init() {
        document.querySelectorAll('[data-3d-card]').forEach(card => {
            this.setup3DCard(card);
        });
    }
    
    setup3DCard(card) {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 4;
            const rotateY = (centerX - x) / 4;
            
            card.style.transform = `
                perspective(1000px) 
                rotateX(${rotateX}deg) 
                rotateY(${rotateY}deg) 
                scale3d(1.05, 1.05, 1.05)
            `;
            
            // Add shine effect
            const shine = card.querySelector('.card-shine') || this.createShine(card);
            shine.style.background = `
                linear-gradient(
                    ${Math.atan2(y - centerY, x - centerX) * 180 / Math.PI + 90}deg,
                    rgba(255, 255, 255, 0) 30%,
                    rgba(255, 255, 255, 0.2) 50%,
                    rgba(255, 255, 255, 0) 70%
                )
            `;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            const shine = card.querySelector('.card-shine');
            if (shine) {
                shine.style.background = 'transparent';
            }
        });
    }
    
    createShine(card) {
        const shine = document.createElement('div');
        shine.className = 'card-shine';
        shine.style.cssText = `
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            border-radius: inherit;
            pointer-events: none;
            transition: background 0.1s ease;
        `;
        card.style.position = 'relative';
        card.appendChild(shine);
        return shine;
    }
}

// Initialize all animation controllers
document.addEventListener('DOMContentLoaded', () => {
    window.animationController = new AnimationController();
    window.parallaxController = new ParallaxController();
    window.card3DController = new Card3DController();
    
    console.log('🎬 Advanced animations initialized');
});

// Add custom CSS animations
const customAnimations = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes particleFloat {
        0% {
            transform: translateY(100vh) translateX(0px);
            opacity: 0;
        }
        10% {
            opacity: 1;
        }
        90% {
            opacity: 1;
        }
        100% {
            transform: translateY(-100vh) translateX(100px);
            opacity: 0;
        }
    }
    
    @keyframes slideInFromRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
`;

const style = document.createElement('style');
style.textContent = customAnimations;
document.head.appendChild(style);