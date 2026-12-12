const products = [
  { "id": 1, "name": "اخطبوط", "description": "أخطبوط طري ومثالي للشواء أو الطهي على البخار.", "category": "squid", "price": "—", "image": { "webp": "images/product/1.jpg", "fallback": "images/product/1.jpg" } },
  { "id": 2, "name": "استاكوزا", "description": "استاكوزا فاخرة بنكهة غنية، متوفرة بأنواع: استاكوزا - كندى.", "category": "crab", "price": "—", "image": { "webp": "images/product/2.jpg", "fallback": "images/product/2.jpg" } },
  { "id": 3, "name": "انشوجا", "description": "أنشوجا صغيرة بنكهة قوية، مثالية للسلطات والمقبلات.", "category": "fish", "price": "—", "image": { "webp": "images/product/3.jpg", "fallback": "images/product/3.jpg" } },
  { "id": 4, "name": "بلاك كود", "description": "سمك بلاك كود ناعم الملمس، مثالي للشواء أو الطهي بالفرن.", "category": "fish", "price": "—", "image": { "webp": "images/product/4.jpg", "fallback": "images/product/4.jpg" } },
  { "id": 5, "name": "بلح بحر", "description": "بلح بحر غني بنكهة البحر، متوفر بمقاسات: مفتوح - مقفول.", "category": "other", "price": "—", "image": { "webp": "images/product/5.jpg", "fallback": "images/product/5.jpg" } },
  { "id": 6, "name": "تونه", "description": "تونه غنية بالنكهة، متوفرة بأنواع: لوين - ساكو.", "category": "fish", "price": "—", "image": { "webp": "images/product/6.jpg", "fallback": "images/product/6.jpg" } },
  { "id": 7, "name": "جمبرى ديل", "description": "جمبري ديل طري ومتعدد الاستخدامات، متوفر بمقاسات: 20/16 - 25/21 - 30/26 - 40/30.", "category": "shrimp", "price": "—", "image": { "webp": "images/product/7.jpg", "fallback": "images/product/7.jpg" } },
  { "id": 8, "name": "جمبرى قشر", "description": "جمبري قشر بنكهة بحرية مميزة، متوفر بمقاسات: 15/13 - 20/16 - 25/21 - 30/20 - 40/30 - 50/40 - 60/50 - 70/60 - 8/12 - U/8 - U7 - مكس صغير - مكس كبير.", "category": "shrimp", "price": "—", "image": { "webp": "images/product/8.jpg", "fallback": "images/product/8.jpg" } },
  { "id": 9, "name": "جمبرى لحم", "description": "جمبري لحم ممتلئ ومثالي للشواء، متوفر بمقاسات: 110/90 - 15/11 - 15/13 - 20/16 - 25/21 - 30/26 - 40/31 - 50/40 - 60/50 - 70/60 - 90/70 - 200/100.", "category": "shrimp", "price": "—", "image": { "webp": "images/product/9.jpg", "fallback": "images/product/9.jpg" } },
  { "id": 10, "name": "جندوفلى", "description": "جندوفلي بنكهة غنية، مثالي للأطباق البحرية.", "category": "other", "price": "—", "image": { "webp": "images/product/10.jpg", "fallback": "images/product/10.jpg" } },
  { "id": 11, "name": "ديول استاكوزا", "description": "ديول استاكوزا فاخر، متوفر بأنواع: ديول استاكوزا - كندى.", "category": "crab", "price": "—", "image": { "webp": "images/product/11.jpg", "fallback": "images/product/11.jpg" } },
  { "id": 12, "name": "رنجه", "description": "رنجة مدخنة بنكهة مميزة، متوفرة بأنواع: سايبه - فاكيوم - فيليه.", "category": "fish", "price": "—", "image": { "webp": "images/product/12.jpg", "fallback": "images/product/12.jpg" } },
  { "id": 13, "name": "سالمون", "description": "سالمون غني وطري، متوفر بأنواع: بورشن - دوبريه - طولى بالجلد - فيليه - مدخن - نرويجى - هول فريش.", "category": "fish", "price": "—", "image": { "webp": "images/product/14.jpg", "fallback": "images/product/14.jpg" } },
  { "id": 14, "name": "سبيط", "description": "سبيط ناعم ومتعدد الاستخدامات، متوفر بمقاسات: بالراس - بدون راس - بدون راس وجناح - بلدى - دهور.", "category": "squid", "price": "—", "image": { "webp": "images/product/15.jpg", "fallback": "images/product/15.jpg" } },
  { "id": 15, "name": "سردين", "description": "سردين صغير بنكهة قوية، مثالي للشواء أو المقبلات.", "category": "fish", "price": "—", "image": { "webp": "images/product/16.jpg", "fallback": "images/product/16.jpg" } },
  { "id": 16, "name": "سمك باسا", "description": "سمك باسا ناعم وخفيف، متوفر بمقاسات: خمسات - كيلوهات.", "category": "fish", "price": "—", "image": { "webp": "images/product/17.jpg", "fallback": "images/product/17.jpg" } },
  { "id": 17, "name": "سمك بربونى", "description": "سمك بربوني بنكهة دقيقة، مثالي للقلي أو الشواء.", "category": "fish", "price": "—", "image": { "webp": "images/product/18.jpg", "fallback": "images/product/18.jpg" } },
  { "id": 18, "name": "سمك بساريا", "description": "سمك بساريا غني الطعم، مثالي للأطباق التقليدية.", "category": "fish", "price": "—", "image": { "webp": "images/product/19.jpg", "fallback": "images/product/19.jpg" } },
  { "id": 19, "name": "سمك بلطى", "description": "سمك بلطي خفيف ومتعدد الاستخدامات، متوفر بأنواع: بلطى - فيليه.", "category": "fish", "price": "—", "image": { "webp": "images/product/20.jpg", "fallback": "images/product/20.jpg" } },
  { "id": 20, "name": "سمك بورى", "description": "سمك بوري بنكهة بحرية غنية، مثالي للشواء.", "category": "fish", "price": "—", "image": { "webp": "images/product/21.jpg", "fallback": "images/product/21.jpg" } },
  { "id": 21, "name": "سمك تونه", "description": "سمك تونة قوي الطعم، مثالي للساندويتشات أو السلطات.", "category": "fish", "price": "—", "image": { "webp": "images/product/22.jpg", "fallback": "images/product/22.jpg" } },
  { "id": 22, "name": "سمك ثعابين", "description": "سمك ثعابين فريد بنكهة مميزة، مثالي للطهي بالصلصات.", "category": "fish", "price": "—", "image": { "webp": "images/product/23.jpg", "fallback": "images/product/23.jpg" } },
  { "id": 23, "name": "سمك دنيس", "description": "سمك دنيس طري، مثالي للشواء أو الطهي بالفرن.", "category": "fish", "price": "—", "image": { "webp": "images/product/24.jpg", "fallback": "images/product/24.jpg" } },
  { "id": 24, "name": "سمك سي باص", "description": "سمك سي باص بنكهة دقيقة، مثالي للأطباق الفاخرة.", "category": "fish", "price": "—", "image": { "webp": "images/product/25.jpg", "fallback": "images/product/25.jpg" } },
  { "id": 25, "name": "سمك فيليه قشر بياض", "description": "فيليه قشر بياض ناعم، مثالي للقلي أو الطهي السريع.", "category": "fish", "price": "—", "image": { "webp": "images/product/26.jpg", "fallback": "images/product/26.jpg" } },
  { "id": 26, "name": "سمك قاروص", "description": "سمك قاروص غني الطعم، متوفر بأنواع: قاروص - فيليه.", "category": "fish", "price": "—", "image": { "webp": "images/product/27.jpg", "fallback": "images/product/27.jpg" } },
  { "id": 27, "name": "سمك لوت", "description": "سمك لوط طري ومميز، متوفر بأنواع: لوط - فيليه.", "category": "fish", "price": "—", "image": { "webp": "images/product/28.jpg", "fallback": "images/product/28.jpg" } },
  { "id": 28, "name": "سمك مرجان", "description": "سمك مرجان بنكهة بحرية أصيلة، مثالي للشواء.", "category": "fish", "price": "—", "image": { "webp": "images/product/29.jpg", "fallback": "images/product/29.jpg" } },
  { "id": 29, "name": "سمك مكرونه", "description": "سمك مكرونة خفيف، مثالي للقلي أو الأطباق التقليدية.", "category": "fish", "price": "—", "image": { "webp": "images/product/30.jpg", "fallback": "images/product/30.jpg" } },
  { "id": 30, "name": "سمك مكريل", "description": "سمك مكريل غني بالنكهة، متوفر بأنواع: مكريل - فيليه.", "category": "fish", "price": "—", "image": { "webp": "images/product/31.jpg", "fallback": "images/product/31.jpg" } },
  { "id": 31, "name": "سمك موسى", "description": "سمك موسى بنكهة دقيقة، مثالي للطهي بالبخار.", "category": "fish", "price": "—", "image": { "webp": "images/product/32.jpg", "fallback": "images/product/32.jpg" } },
  { "id": 32, "name": "سمك هامور", "description": "سمك هامور فاخر، مثالي للأطباق الراقية.", "category": "fish", "price": "—", "image": { "webp": "images/product/33.jpg", "fallback": "images/product/33.jpg" } },
  { "id": 33, "name": "سمك وقار", "description": "سمك وقار بنكهة مميزة، مثالي للشواء أو الفرن.", "category": "fish", "price": "—", "image": { "webp": "images/product/34.jpg", "fallback": "images/product/34.jpg" } },
  { "id": 34, "name": "سوفت شيل", "description": "كابوريا سوفت شيل مقرمشة، مثالية للقلي.", "category": "crab", "price": "—", "image": { "webp": "images/product/35.jpg", "fallback": "images/product/35.jpg" } },
  { "id": 35, "name": "سى سكالوب", "description": "سكالوب بحري طري، مثالي للأطباق الفاخرة.", "category": "other", "price": "—", "image": { "webp": "images/product/36.jpg", "fallback": "images/product/36.jpg" } },
  { "id": 36, "name": "شوربه سى فود", "description": "شوربة سي فود غنية بنكهات البحر المتنوعة.", "category": "other", "price": "—", "image": { "webp": "images/product/37.jpg", "fallback": "images/product/37.jpg" } },
  { "id": 37, "name": "صوابع كابوريا", "description": "صوابع كابوريا لذيذة، متوفرة بأنواع: تايلاندى - صينى - هندى.", "category": "crab", "price": "—", "image": { "webp": "images/product/38.jpg", "fallback": "images/product/38.jpg" } },
  { "id": 38, "name": "فسيخ", "description": "فسيخ تقليدي بنكهة قوية، مثالي للمناسبات.", "category": "fish", "price": "—", "image": { "webp": "images/product/39.jpg", "fallback": "images/product/39.jpg" } },
  { "id": 39, "name": "قشر جمبرى", "description": "جمبري بقشر بنكهة بحرية أصيلة.", "category": "shrimp", "price": "—", "image": { "webp": "images/product/40.jpg", "fallback": "images/product/40.jpg" } },
  { "id": 40, "name": "كابوريا", "description": "كابوريا غنية باللحم، متوفرة بأنواع: دكر - نتى.", "category": "crab", "price": "—", "image": { "webp": "images/product/41.jpg", "fallback": "images/product/41.jpg" } },
  { "id": 41, "name": "كاليمارى", "description": "كاليماري طري ومثالي للقلي، متوفر بأنواع: ابيض بلدي بالرأس - ابيض بلدي صولو - حمراء بلدي اقماع - حلقات - صينى - فريش.", "category": "squid", "price": "—", "image": { "webp": "images/product/42.jpg", "fallback": "images/product/42.jpg" } },
  { "id": 42, "name": "كفيار", "description": "كفيار فاخر بنكهة راقية، متوفر بأنواع: بيض كفيار - روسى.", "category": "other", "price": "—", "image": { "webp": "images/product/43.jpg", "fallback": "images/product/43.jpg" } },
  { "id": 43, "name": "كينج كراب", "description": "كينج كراب فاخر بأرجل غنية باللحم.", "category": "crab", "price": "—", "image": { "webp": "images/product/44.jpg", "fallback": "images/product/44.jpg" } },
  { "id": 44, "name": "جمبري بيبى", "description": "جمبري بيبي صغير ولذيذ، مثالي للمقبلات.", "category": "shrimp", "price": "—", "image": { "webp": "images/product/45.jpg", "fallback": "images/product/45.jpg" } },
  { "id": 45, "name": "شك صينى مكريل", "description": "مكريل صيني بنكهة غنية، مثالي للشواء.", "category": "fish", "price": "—", "image": { "webp": "images/product/46.jpg", "fallback": "images/product/46.jpg" } }
];
/**
 * AL FAHD SEAFOOD - MAIN JAVASCRIPT FILE
 * Modern interactive features with smooth animations and performance optimization
 */

// ==========================================================================
// MOBILE MENU MANAGEMENT
// ==========================================================================

class MobileMenuManager {
    constructor() {
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.body = document.body;
        this.overlay = this.createOverlay();
        
        if (this.navToggle && this.navMenu) {
            this.setupEventListeners();
        }
    }

    createOverlay() {
        const overlay = document.createElement('div');
        overlay.classList.add('menu-overlay');
        document.body.appendChild(overlay);
        return overlay;
    }

    toggleMenu = () => {
        const isActive = this.navToggle.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        this.body.classList.toggle('menu-open');
        this.overlay.classList.toggle('active');
    }

    setupEventListeners() {
        this.navToggle.addEventListener('click', this.toggleMenu);
        this.overlay.addEventListener('click', this.toggleMenu);

        // Close menu when a link is clicked (for single-page navigation)
        this.navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                // Only close if the menu is active and it's a mobile view
                if (this.navMenu.classList.contains('active') && window.innerWidth <= 1024) {
                    this.toggleMenu();
                }
            });
        });
    }
}

// ==========================================================================
// CART MANAGEMENT
// ==========================================================================

class CartManager {
    constructor() {
        this.cart = this.getCart();
        this.cartCounter = document.querySelector('.cart-counter');
        this.updateCartCounter();
    }

    getCart() {
        return JSON.parse(localStorage.getItem('cart')) || {};
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartCounter();
    }

    addToCart(productId) {
        if (this.cart[productId]) {
            this.cart[productId]++;
        } else {
            this.cart[productId] = 1;
        }
        this.saveCart();
    }

    removeProduct(productId) {
        delete this.cart[productId];
        this.saveCart();
    }

    clearCart() {
        this.cart = {};
        this.saveCart();
    }

    decreaseQuantity(productId) {
        if (this.cart[productId] > 1) {
            this.cart[productId]--;
        } else {
            delete this.cart[productId];
        }
        this.saveCart();
    }

    updateCartCounter() {
        if (this.cartCounter) {
            const totalItems = Object.values(this.cart).reduce((sum, quantity) => sum + quantity, 0);
            this.cartCounter.textContent = totalItems;
        }
    }
}

// ==========================================================================
// GLOBAL VARIABLES & CONFIGURATION
// ==========================================================================

const CONFIG = {
    // Animation settings
    animationDuration: 300,
    scrollThreshold: 100,
    
    // Testimonials
    testimonialAutoplay: true,
    testimonialInterval: 5000,
    
    // Statistics counter
    counterSpeed: 2000,
    
    // Form validation
    emailRegex: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
    phoneRegex: /^[\+]?[0-9\s\-\(\)]{10,}$/,
    
    // WhatsApp settings
    whatsappNumber: '201143343338',
    
    // Performance
    debounceDelay: 100,
    throttleDelay: 16
};

// Global state management
const STATE = {
    currentTestimonial: 0,
    isScrolling: false,
    isMobileMenuOpen: false,
    countersAnimated: false,
    isFormSubmitting: false
};

// ==========================================================================
// UTILITY FUNCTIONS
// ==========================================================================

/**
 * Debounce function to limit function execution frequency
 */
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

/**
 * Throttle function to limit function execution rate
 */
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

/**
 * Check if element is in viewport
 */
function isInViewport(element, threshold = 0.1) {
    if (!element) return false;
    
    const rect = element.getBoundingClientRect();
    const windowHeight = window.innerHeight || document.documentElement.clientHeight;
    const windowWidth = window.innerWidth || document.documentElement.clientWidth;
    
    return (
        rect.top < windowHeight * (1 + threshold) &&
        rect.bottom > -windowHeight * threshold &&
        rect.left < windowWidth * (1 + threshold) &&
        rect.right > -windowWidth * threshold
    );
}

/**
 * Animate number counter
 */
function animateCounter(element, target, duration = 2000) {
    if (!element || isNaN(target)) return;
    
    const start = 0;
    const increment = target / (duration / 16);
    let current = start;
    
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

/**
 * Smooth scroll to element
 */
function smoothScrollTo(target, offset = 80) {
    if (!target) return;
    
    const targetElement = typeof target === 'string' ? document.querySelector(target) : target;
    if (!targetElement) return;
    
    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - offset;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

/**
 * Add CSS class with animation
 */
function addClassWithAnimation(element, className, delay = 0) {
    if (!element) return;
    
    setTimeout(() => {
        element.classList.add(className);
    }, delay);
}

/**
 * Generate WhatsApp URL
 */
function generateWhatsAppURL(message = '') {
    const baseURL = 'https://wa.me/';
    const encodedMessage = encodeURIComponent(message);
    return `${baseURL}${CONFIG.whatsappNumber}${message ? '?text=' + encodedMessage : ''}`;
}

// ==========================================================================
// PRELOADER MANAGEMENT
// ==========================================================================

class PreloaderManager {
    constructor() {
        this.preloader = document.getElementById('preloader');
        this.minDisplayTime = 1000; // Minimum time to show preloader
        this.startTime = Date.now();
    }
    
    hide() {
        if (!this.preloader) return;
        
        const elapsedTime = Date.now() - this.startTime;
        const remainingTime = Math.max(0, this.minDisplayTime - elapsedTime);
        
        setTimeout(() => {
            this.preloader.classList.add('fade-out');
            
            setTimeout(() => {
                this.preloader.style.display = 'none';
                document.body.classList.remove('no-scroll');
                this.triggerPageAnimations();
            }, 500);
        }, remainingTime);
    }
    
    triggerPageAnimations() {
        // Trigger hero animations
        const heroElements = document.querySelectorAll('.hero-text > *, .hero-visual');
        heroElements.forEach((element, index) => {
            addClassWithAnimation(element, 'animate-in', index * 100);
        });
        
        // Initialize scroll-based animations
        this.initScrollAnimations();
    }
    
    initScrollAnimations() {
        const animateElements = document.querySelectorAll('.animate-on-scroll');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animated');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '50px'
        });
        
        animateElements.forEach(element => {
            observer.observe(element);
        });
    }
}

// ==========================================================================
// NAVIGATION MANAGEMENT
// ==========================================================================

class NavigationManager {
    constructor() {
        this.navbar = document.getElementById('navbar');
        this.navToggle = document.getElementById('nav-toggle');
        this.navMenu = document.getElementById('nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }
    
    init() {
        this.handleScroll();
        this.handleMobileMenu();
        this.handleNavLinkClicks();
        this.updateActiveLink();
        
        // Event listeners
        window.addEventListener('scroll', throttle(() => this.handleScroll(), CONFIG.throttleDelay));
        window.addEventListener('resize', debounce(() => this.handleResize(), CONFIG.debounceDelay));
    }
    
    handleScroll() {
        if (!this.navbar) return;
        
        const scrollY = window.pageYOffset;
        
        // Add scrolled class for navbar styling
        if (scrollY > CONFIG.scrollThreshold) {
            this.navbar.classList.add('scrolled');
        } else {
            this.navbar.classList.remove('scrolled');
        }
        
        // Update active navigation link
        this.updateActiveLink();
    }
    
    handleMobileMenu() {
        if (!this.navToggle || !this.navMenu) return;
        
        this.navToggle.addEventListener('click', () => {
            this.toggleMobileMenu();
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!this.navbar.contains(e.target) && STATE.isMobileMenuOpen) {
                this.closeMobileMenu();
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && STATE.isMobileMenuOpen) {
                this.closeMobileMenu();
            }
        });
    }
    
    toggleMobileMenu() {
        STATE.isMobileMenuOpen = !STATE.isMobileMenuOpen;
        
        this.navToggle.classList.toggle('active');
        this.navMenu.classList.toggle('active');
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = STATE.isMobileMenuOpen ? 'hidden' : '';
        
        // Animate menu items
        if (STATE.isMobileMenuOpen) {
            this.animateMenuItems();
        }
    }
    
    closeMobileMenu() {
        STATE.isMobileMenuOpen = false;
        this.navToggle.classList.remove('active');
        this.navMenu.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    animateMenuItems() {
        const menuItems = this.navMenu.querySelectorAll('.nav-link');
        menuItems.forEach((item, index) => {
            item.style.animationDelay = `${index * 0.1}s`;
            item.classList.add('animate-slide-in');
        });
    }
    
    handleNavLinkClicks() {
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                
                // Handle internal anchor links
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        smoothScrollTo(target);
                        this.closeMobileMenu();
                        
                        // Update active state
                        this.setActiveLink(link);
                    }
                }
                
                // Close mobile menu for all clicks
                if (STATE.isMobileMenuOpen) {
                    this.closeMobileMenu();
                }
            });
        });
    }
    
    updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.pageYOffset + 100;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos <= sectionTop + sectionHeight) {
                const activeLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);
                if (activeLink) {
                    this.setActiveLink(activeLink);
                }
            }
        });
    }
    
    setActiveLink(activeLink) {
        this.navLinks.forEach(link => link.classList.remove('active'));
        activeLink.classList.add('active');
    }
    
    handleResize() {
        // Close mobile menu on desktop
        if (window.innerWidth >= 768 && STATE.isMobileMenuOpen) {
            this.closeMobileMenu();
        }
    }
}

// ==========================================================================
// TESTIMONIALS CAROUSEL
// ==========================================================================

class TestimonialsCarousel {
    constructor() {
        this.container = document.querySelector('.testimonials-slider');
        this.cards = document.querySelectorAll('.testimonial-card');
        this.dots = document.querySelectorAll('.dot');
        this.prevBtn = document.querySelector('.prev-btn');
        this.nextBtn = document.querySelector('.next-btn');
        
        this.currentIndex = 0;
        this.isAutoplay = CONFIG.testimonialAutoplay;
        this.autoplayTimer = null;
        
        this.init();
    }
    
    init() {
        if (!this.container || this.cards.length === 0) return;
        
        this.setupEventListeners();
        this.startAutoplay();
        this.showTestimonial(0);
    }
    
    setupEventListeners() {
        // Previous/Next buttons
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.previousTestimonial());
        }
        
        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextTestimonial());
        }
        
        // Dots navigation
        this.dots.forEach((dot, index) => {
            dot.addEventListener('click', () => this.goToTestimonial(index));
        });
        
        // Pause autoplay on hover
        this.container.addEventListener('mouseenter', () => this.pauseAutoplay());
        this.container.addEventListener('mouseleave', () => this.startAutoplay());
        
        // Touch/swipe support
        this.setupTouchEvents();
    }
    
    setupTouchEvents() {
        let startX = 0;
        let endX = 0;
        
        this.container.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
        });
        
        this.container.addEventListener('touchend', (e) => {
            endX = e.changedTouches[0].clientX;
            this.handleSwipe(startX, endX);
        });
    }
    
    handleSwipe(startX, endX) {
        const threshold = 50;
        const diff = startX - endX;
        
        if (Math.abs(diff) > threshold) {
            if (diff > 0) {
                this.nextTestimonial();
            } else {
                this.previousTestimonial();
            }
        }
    }
    
    showTestimonial(index) {
        if (index < 0 || index >= this.cards.length) return;
        
        // Hide all cards
        this.cards.forEach(card => {
            card.classList.remove('active');
        });
        
        // Update dots
        this.dots.forEach(dot => {
            dot.classList.remove('active');
        });
        
        // Show current card and update dot
        if (this.cards[index]) {
            this.cards[index].classList.add('active');
        }
        
        if (this.dots[index]) {
            this.dots[index].classList.add('active');
        }
        
        this.currentIndex = index;
    }
    
    nextTestimonial() {
        const nextIndex = (this.currentIndex + 1) % this.cards.length;
        this.showTestimonial(nextIndex);
        this.resetAutoplay();
    }
    
    previousTestimonial() {
        const prevIndex = (this.currentIndex - 1 + this.cards.length) % this.cards.length;
        this.showTestimonial(prevIndex);
        this.resetAutoplay();
    }
    
    goToTestimonial(index) {
        this.showTestimonial(index);
        this.resetAutoplay();
    }
    
    startAutoplay() {
        if (!this.isAutoplay) return;
        
        this.autoplayTimer = setInterval(() => {
            this.nextTestimonial();
        }, CONFIG.testimonialInterval);
    }
    
    pauseAutoplay() {
        if (this.autoplayTimer) {
            clearInterval(this.autoplayTimer);
            this.autoplayTimer = null;
        }
    }
    
    resetAutoplay() {
        this.pauseAutoplay();
        this.startAutoplay();
    }
}

// Global functions for testimonials (for inline onclick handlers)
function changeTestimonial(direction) {
    if (window.testimonialsCarousel) {
        if (direction > 0) {
            window.testimonialsCarousel.nextTestimonial();
        } else {
            window.testimonialsCarousel.previousTestimonial();
        }
    }
}

function currentTestimonial(index) {
    if (window.testimonialsCarousel) {
        window.testimonialsCarousel.goToTestimonial(index - 1);
    }
}

// ==========================================================================
// STATISTICS COUNTER
// ==========================================================================

class StatisticsCounter {
    constructor() {
        this.counters = document.querySelectorAll('.stat-number[data-target]');
        this.hasAnimated = false;
        
        this.init();
    }
    
    init() {
        if (this.counters.length === 0) return;
        
        // Use Intersection Observer for better performance
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !this.hasAnimated) {
                    this.animateCounters();
                    this.hasAnimated = true;
                    observer.disconnect();
                }
            });
        }, {
            threshold: 0.5
        });
        
        // Observe the first counter element
        if (this.counters[0]) {
            observer.observe(this.counters[0]);
        }
    }
    
    animateCounters() {
        this.counters.forEach((counter, index) => {
            const target = parseInt(counter.dataset.target);
            
            setTimeout(() => {
                animateCounter(counter, target, CONFIG.counterSpeed);
            }, index * 200); // Stagger animation
        });
    }
}

// ==========================================================================
// PRODUCT CARD RENDERER
// ==========================================================================
function createProductCard(product) {
    const card = document.createElement('div');
    card.className = 'product-card';
    card.dataset.category = product.category;

    const whatsappMessage = encodeURIComponent(`أهلاً، أريد طلب منتج: ${product.name}`);
    const whatsappLink = `https://wa.me/201143343338?text=${whatsappMessage}`;

    // Use placeholder if product image is not available
    const imagePath = (product.image && product.image.fallback) ? product.image.fallback : `images/placeholder.txt`;

    card.innerHTML = `
        <div class="product-image">
            <img src="${imagePath}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='images/placeholder.txt';">
            <div class="product-overlay">
                <div class="product-actions">
                    <button class="product-action preview-btn">
                        <i class="fas fa-eye"></i> معاينة
                    </button>
                </div>
            </div>
        </div>
        <div class="product-info">
            <h3 class="product-title">${product.name}</h3>
            <p class="product-description">${product.description || 'منتج طازج وعالي الجودة'}</p>
            <div class="product-card-footer">
                <div class="cart-button-container">
                    <button class="add-to-cart-btn" data-product-id="${product.id}">
                        <i class="fas fa-shopping-cart"></i>
                    </button>
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease-btn" data-product-id="${product.id}">–</button>
                        <span class="quantity">1</span>
                        <button class="quantity-btn increase-btn" data-product-id="${product.id}">+</button>
                    </div>
                </div>
            </div>
        </div>
    `;

    // Attach event listener directly here to ensure it works everywhere
    const previewBtn = card.querySelector('.preview-btn');
    if (previewBtn) {
        previewBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            quickView(product);
        });
    }

    return card;
}

// ==========================================================================
// PRODUCTS FILTER (For Products Page)
// ==========================================================================

class ProductsFilter {
    constructor(products) {
        this.allProducts = products || [];
        this.filterBtns = document.querySelectorAll('.filter-btn');
        this.productsGrid = document.getElementById('products-grid');
        this.searchInput = document.getElementById('search-input');

        this.currentCategory = 'all';
        this.currentSearchTerm = '';

        this.init();
    }

    init() {
        if (!this.productsGrid) return;
        this.setupEventListeners();
        this.renderProducts(this.allProducts);
    }

    updateCardUI(card) {
        if (!card) return;
        const productId = card.querySelector('[data-product-id]').dataset.productId;
        const cart = window.cartManager.getCart();
        const quantity = cart[productId];

        const cartButtonContainer = card.querySelector('.cart-button-container');
        const quantitySpan = card.querySelector('.quantity');

        if (quantity) {
            cartButtonContainer.classList.add('controls-visible');
            if(quantitySpan) quantitySpan.textContent = quantity;
        } else {
            cartButtonContainer.classList.remove('controls-visible');
            if (quantitySpan) quantitySpan.textContent = '1';
        }
    }

    setupEventListeners() {
        // Category filter buttons
        this.filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                this.currentCategory = btn.dataset.category;
                this.updateActiveFilter(btn);
                this.filterAndRender();
            });
        });

        // Search input
        if (this.searchInput) {
            this.searchInput.addEventListener('input', debounce((e) => {
                this.currentSearchTerm = e.target.value.toLowerCase().trim();
                this.filterAndRender();
            }, 300));
        }

        // Cart buttons
        this.productsGrid.addEventListener('click', (e) => {
            const target = e.target;
            const card = target.closest('.product-card');

            if (target.closest('.add-to-cart-btn')) {
                const productId = target.closest('.add-to-cart-btn').dataset.productId;
                window.cartManager.addToCart(productId);
                this.updateCardUI(card);
            } else if (target.closest('.increase-btn')) {
                const productId = target.closest('.increase-btn').dataset.productId;
                window.cartManager.addToCart(productId);
                this.updateCardUI(card);
            } else if (target.closest('.decrease-btn')) {
                const productId = target.closest('.decrease-btn').dataset.productId;
                window.cartManager.decreaseQuantity(productId);
                this.updateCardUI(card);
            }
        });
    }

    filterAndRender() {
        let filteredProducts = this.allProducts;

        // Filter by category
        if (this.currentCategory !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.category === this.currentCategory);
        }

        // Filter by search term
        if (this.currentSearchTerm) {
            filteredProducts = filteredProducts.filter(product =>
                product.name.toLowerCase().includes(this.currentSearchTerm)
            );
        }

        this.renderProducts(filteredProducts);
    }

    renderProducts(products) {
        this.productsGrid.innerHTML = ''; // Clear existing products

        if (products.length === 0) {
            this.productsGrid.innerHTML = '<p class="no-products-found">لا توجد منتجات تطابق بحثك.</p>';
            return;
        }

        const fragment = document.createDocumentFragment();
        products.forEach(product => {
            const card = createProductCard(product);
            fragment.appendChild(card);
        });
        this.productsGrid.appendChild(fragment);

        this.productsGrid.querySelectorAll('.product-card').forEach(card => {
            this.updateCardUI(card);
        });
    }

    updateActiveFilter(activeBtn) {
        this.filterBtns.forEach(btn => btn.classList.remove('active'));
        activeBtn.classList.add('active');
    }
}

// ==========================================================================
// CART PAGE MANAGEMENT
// ==========================================================================

class CartPageManager {
    constructor(products) {
        this.allProducts = products;
        this.cartItemsContainer = document.getElementById('cart-items-container');
        this.confirmOrderBtn = document.getElementById('confirm-order-btn');
        this.init();
    }

    init() {
        if (!this.cartItemsContainer) return;
        this.renderCartItems();
        this.setupEventListeners();
    }

    renderCartItems() {
        const cart = window.cartManager.getCart();
        this.cartItemsContainer.innerHTML = '';

        if (Object.keys(cart).length === 0) {
            this.cartItemsContainer.innerHTML = '<p class="empty-cart-message">سلة المشتريات فارغة.</p>';
            if(this.confirmOrderBtn) this.confirmOrderBtn.style.display = 'none';
            return;
        }

        const fragment = document.createDocumentFragment();
        for (const productId in cart) {
            const product = this.allProducts.find(p => p.id == productId);
            if (product) {
                const quantity = cart[productId];
                const item = this.createCartItem(product, quantity);
                fragment.appendChild(item);
            }
        }
        this.cartItemsContainer.appendChild(fragment);
    }

    createCartItem(product, quantity) {
        const item = document.createElement('div');
        item.className = 'cart-item';
        item.dataset.productId = product.id;

        const imagePath = (product.image && product.image.fallback) ? product.image.fallback : 'images/placeholder.txt';

        item.innerHTML = `
            <div class="cart-item-image">
                <img src="${imagePath}" alt="${product.name}" loading="lazy" onerror="this.onerror=null;this.src='images/placeholder.txt';">
            </div>
            <div class="cart-item-details">
                <h3 class="cart-item-title">${product.name}</h3>
                <div class="cart-item-quantity">
                    <div class="quantity-controls">
                        <button class="quantity-btn decrease-btn" data-product-id="${product.id}">–</button>
                        <span class="quantity">${quantity}</span>
                        <button class="quantity-btn increase-btn" data-product-id="${product.id}">+</button>
                    </div>
                </div>
            </div>
            <div class="cart-item-remove">
                <button class="remove-item-btn" data-product-id="${product.id}">&times;</button>
            </div>
        `;
        return item;
    }

    setupEventListeners() {
        this.cartItemsContainer.addEventListener('click', (e) => {
            const target = e.target;
            const productId = target.closest('[data-product-id]')?.dataset.productId;

            if (!productId) return;

            if (target.closest('.increase-btn')) {
                window.cartManager.addToCart(productId);
                this.renderCartItems();
            } else if (target.closest('.decrease-btn')) {
                window.cartManager.decreaseQuantity(productId);
                this.renderCartItems();
            } else if (target.closest('.remove-item-btn')) {
                window.cartManager.removeProduct(productId);
                this.renderCartItems();
            }
        });

        if(this.confirmOrderBtn) {
            this.confirmOrderBtn.addEventListener('click', () => {
                if (window.modalManager) {
                    window.modalManager.openModal('orderModal');
                }
            });
        }

        const orderForm = document.getElementById('orderForm');
        if (orderForm) {
            orderForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleOrderSubmission(orderForm);
            });
        }
    }

    handleOrderSubmission(form) {
        const formData = new FormData(form);
        const cart = window.cartManager.getCart();
        let message = '';

        // Format ordered products
        for (const productId in cart) {
            const product = this.allProducts.find(p => p.id == productId);
            if (product) {
                const quantity = cart[productId];
                message += `${quantity} كيلو ${product.name}\n`;
            }
        }

        // Add client details
        message += `\nالاسم: ${formData.get('fullName')}\n`;
        message += `الفندق/المطعم: ${formData.get('companyName')}\n`;
        message += `العنوان: ${formData.get('address')}\n`;
        message += `الهاتف: ${formData.get('phone')}\n`;
        message += `الايميل: ${formData.get('email')}\n`;

        // Construct WhatsApp URL
        const whatsappNumber = '+201127331488';
        const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        // Redirect to WhatsApp
        window.open(whatsappURL, '_blank');

        // Clear cart and close modal
        window.cartManager.clearCart();
        this.renderCartItems();
        closeOrderModal();
        form.reset();
    }
}

// ==========================================================================
// PRODUCTS PREVIEW (For Home Page)
// ==========================================================================
class ProductsPreview {
    constructor(products) {
        this.grid = document.getElementById('products-preview-grid');
        if (!this.grid || !products || products.length === 0) return;

        this.products = products;
        this.productsToShow = 4;
        this.renderPreview();
    }

    renderPreview() {
        const previewProducts = this.products.slice(0, this.productsToShow);
        const fragment = document.createDocumentFragment();

        previewProducts.forEach(product => {
            const card = createProductCard(product);
            fragment.appendChild(card);
        });

        this.grid.appendChild(fragment);
    }
}

// ==========================================================================
// MODAL MANAGEMENT
// ==========================================================================

class ModalManager {
    constructor() {
        this.modals = document.querySelectorAll('.modal');
        this.activeModal = null;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
    }
    
    setupEventListeners() {
        // Close modal on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.activeModal) {
                this.closeModal(this.activeModal);
            }
        });
        
        // Close modal on backdrop click
        this.modals.forEach(modal => {
            modal.addEventListener('click', (e) => {
                if (e.target === modal) {
                    this.closeModal(modal);
                }
            });
            
            // Close button
            const closeBtn = modal.querySelector('.modal-close');
            if (closeBtn) {
                closeBtn.addEventListener('click', () => {
                    this.closeModal(modal);
                });
            }
        });
    }
    
    openModal(modalId) {
        const modal = document.getElementById(modalId);
        if (!modal) return;
        
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
        this.activeModal = modal;
        
        // Focus trap
        this.trapFocus(modal);
    }
    
    closeModal(modal) {
        if (!modal) return;
        
        modal.classList.remove('show');
        document.body.style.overflow = '';
        this.activeModal = null;
    }
    
    trapFocus(modal) {
        const focusableElements = modal.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        if (focusableElements.length === 0) return;
        
        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];
        
        firstFocusable.focus();
        
        modal.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                if (e.shiftKey) {
                    if (document.activeElement === firstFocusable) {
                        lastFocusable.focus();
                        e.preventDefault();
                    }
                } else {
                    if (document.activeElement === lastFocusable) {
                        firstFocusable.focus();
                        e.preventDefault();
                    }
                }
            }
        });
    }
}

// Global functions for modal management
function quickView(product) {
    const modal = document.getElementById('quickViewModal');
    if (!modal || !product) return;

    // Get modal elements
    const modalTitle = modal.querySelector('#modalTitle');
    const modalImage = modal.querySelector('#modalImage');
    const modalDescription = modal.querySelector('#modalDescription');
    const modalPrice = modal.querySelector('#modalPrice');
    const modalWhatsappBtn = modal.querySelector('#modalWhatsappBtn');

    // Populate modal content
    if (modalTitle) modalTitle.textContent = product.name;
    if (modalImage) {
        modalImage.src = 'images/about/product1.jpg'; // Using placeholder
        modalImage.alt = product.name;
    }
    if (modalDescription) {
        modalDescription.textContent = "منتج طازج وعالي الجودة، متوفر الآن لدى الفهد للمأكولات البحرية. اطلبه الآن!";
    }
    // Clear price field as we don't have price data
    if (modalPrice) modalPrice.textContent = '';

    // Update WhatsApp button link
    if (modalWhatsappBtn) {
        const message = `أهلاً، أريد الاستفسار عن منتج: ${product.name}`;
        modalWhatsappBtn.href = `https://wa.me/201143343338?text=${encodeURIComponent(message)}`;
    }

    // Open modal
    if (window.modalManager) {
        window.modalManager.openModal('quickViewModal');
    }
}

function closeQuickView() {
    const modal = document.getElementById('quickViewModal');
    if (modal && window.modalManager) {
        window.modalManager.closeModal(modal);
    }
}

function closeOrderModal() {
    const modal = document.getElementById('orderModal');
    if (modal && window.modalManager) {
        window.modalManager.closeModal(modal);
    }
}

function closeSuccessModal() {
    const modal = document.getElementById('successModal');
    if (modal && window.modalManager) {
        window.modalManager.closeModal(modal);
    }
}

// ==========================================================================
// FORM VALIDATION & SUBMISSION
// ==========================================================================

class FormManager {
    constructor() {
        this.forms = document.querySelectorAll('form');
        this.init();
    }
    
    init() {
        this.forms.forEach(form => {
            this.setupFormValidation(form);
        });
        
        // Contact form specific setup
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            this.setupContactForm(contactForm);
        }
    }
    
    setupFormValidation(form) {
        const inputs = form.querySelectorAll('input, textarea, select');
        
        inputs.forEach(input => {
            // Real-time validation
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
        
        // Form submission
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleFormSubmission(form);
        });
    }
    
    setupContactForm(form) {
        // WhatsApp form button
        const whatsappBtn = document.getElementById('whatsappFormBtn');
        if (whatsappBtn) {
            whatsappBtn.addEventListener('click', () => {
                this.sendViaWhatsApp(form);
            });
        }
    }
    
    validateField(field) {
        const fieldGroup = field.closest('.form-group');
        const errorElement = fieldGroup?.querySelector('.error-message');
        
        let isValid = true;
        let errorMessage = '';
        
        // Required field validation
        if (field.hasAttribute('required') && !field.value.trim()) {
            isValid = false;
            errorMessage = 'هذا الحقل مطلوب';
        }
        
        // Email validation
        if (field.type === 'email' && field.value.trim() && !CONFIG.emailRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'يرجى إدخال بريد إلكتروني صحيح';
        }
        
        // Phone validation
        if (field.type === 'tel' && field.value.trim() && !CONFIG.phoneRegex.test(field.value)) {
            isValid = false;
            errorMessage = 'يرجى إدخال رقم تليفون صحيح';
        }
        
        // Update field state
        this.updateFieldState(fieldGroup, errorElement, isValid, errorMessage);
        
        return isValid;
    }
    
    updateFieldState(fieldGroup, errorElement, isValid, errorMessage) {
        if (!fieldGroup) return;
        
        if (isValid) {
            fieldGroup.classList.remove('error');
            fieldGroup.classList.add('success');
            if (errorElement) {
                errorElement.textContent = '';
            }
        } else {
            fieldGroup.classList.remove('success');
            fieldGroup.classList.add('error');
            if (errorElement) {
                errorElement.textContent = errorMessage;
            }
            
            // Shake animation for error
            fieldGroup.classList.add('shake');
            setTimeout(() => {
                fieldGroup.classList.remove('shake');
            }, 500);
        }
    }
    
    clearFieldError(field) {
        const fieldGroup = field.closest('.form-group');
        if (fieldGroup) {
            fieldGroup.classList.remove('error');
        }
    }
    
    validateForm(form) {
        const fields = form.querySelectorAll('input[required], textarea[required], select[required]');
        let isFormValid = true;
        
        fields.forEach(field => {
            if (!this.validateField(field)) {
                isFormValid = false;
            }
        });
        
        return isFormValid;
    }
    
    handleFormSubmission(form) {
        if (STATE.isFormSubmitting) return;
        
        if (!this.validateForm(form)) {
            return;
        }
        
        STATE.isFormSubmitting = true;
        
        // Show loading state
        const submitBtn = form.querySelector('[type="submit"]');
        if (submitBtn) {
            submitBtn.classList.add('loading');
            submitBtn.disabled = true;
        }
        
        // Simulate form submission (replace with actual API call)
        setTimeout(() => {
            this.handleFormSuccess(form);
            STATE.isFormSubmitting = false;
            
            // Reset button state
            if (submitBtn) {
                submitBtn.classList.remove('loading');
                submitBtn.disabled = false;
            }
        }, 2000);
    }
    
    handleFormSuccess(form) {
        // Reset form
        form.reset();
        
        // Clear validation states
        const fieldGroups = form.querySelectorAll('.form-group');
        fieldGroups.forEach(group => {
            group.classList.remove('success', 'error');
        });
        
        // Show success modal
        if (window.modalManager) {
            window.modalManager.openModal('successModal');
        }
    }
    
    sendViaWhatsApp(form) {
        if (!this.validateForm(form)) {
            return;
        }
        
        const formData = new FormData(form);
        let message = 'أهلاً، أريد التواصل معكم:\n\n';
        
        // Build message from form data
        for (let [key, value] of formData.entries()) {
            if (value.trim()) {
                const fieldLabel = this.getFieldLabel(form, key);
                message += `${fieldLabel}: ${value}\n`;
            }
        }
        
        // Open WhatsApp
        const whatsappURL = generateWhatsAppURL(message);
        window.open(whatsappURL, '_blank');
    }
    
    getFieldLabel(form, fieldName) {
        const field = form.querySelector(`[name="${fieldName}"]`);
        if (!field) return fieldName;
        
        const label = form.querySelector(`label[for="${field.id}"]`) || 
                     field.closest('.form-group')?.querySelector('label');
        
        return label ? label.textContent.replace('*', '').trim() : fieldName;
    }
}

// ==========================================================================
// FAQ ACCORDION
// ==========================================================================

class FAQAccordion {
    constructor() {
        this.faqItems = document.querySelectorAll('.faq-item');
        this.init();
    }
    
    init() {
        if (this.faqItems.length === 0) return;
        
        this.faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (question) {
                question.addEventListener('click', () => {
                    this.toggleFAQ(item);
                });
            }
        });
    }
    
    toggleFAQ(item) {
        const isActive = item.classList.contains('active');
        
        // Close all other FAQs
        this.faqItems.forEach(faq => {
            faq.classList.remove('active');
        });
        
        // Toggle current FAQ
        if (!isActive) {
            item.classList.add('active');
        }
        
        // Smooth scroll to FAQ if needed
        if (!isActive && !isInViewport(item)) {
            setTimeout(() => {
                smoothScrollTo(item, 100);
            }, 300);
        }
    }
}

// Global function for FAQ toggle (for inline onclick handlers)
function toggleFaq(element) {
    const faqItem = element.closest('.faq-item');
    if (faqItem && window.faqAccordion) {
        window.faqAccordion.toggleFAQ(faqItem);
    }
}

// ==========================================================================
// SCROLL TO TOP BUTTON
// ==========================================================================

class ScrollToTop {
    constructor() {
        this.button = document.getElementById('back-to-top');
        this.init();
    }
    
    init() {
        if (!this.button) return;
        
        this.button.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        window.addEventListener('scroll', throttle(() => {
            this.handleScroll();
        }, CONFIG.throttleDelay));
    }
    
    handleScroll() {
        const scrollY = window.pageYOffset;
        
        if (scrollY > window.innerHeight) {
            this.button.classList.add('show');
        } else {
            this.button.classList.remove('show');
        }
    }
}

// ==========================================================================
// WHATSAPP INTEGRATION
// ==========================================================================

class WhatsAppManager {
    constructor() {
        this.floatButton = document.querySelector('.whatsapp-float');
        this.whatsappLinks = document.querySelectorAll('a[href*="wa.me"], a[href*="whatsapp"]');
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.trackWhatsAppClicks();
    }
    
    setupEventListeners() {
        // Float button animation
        if (this.floatButton) {
            this.floatButton.addEventListener('mouseenter', () => {
                this.floatButton.style.transform = 'scale(1.1) translateY(-5px)';
            });
            
            this.floatButton.addEventListener('mouseleave', () => {
                this.floatButton.style.transform = 'scale(1) translateY(0)';
            });
        }
    }
    
    trackWhatsAppClicks() {
        this.whatsappLinks.forEach(link => {
            link.addEventListener('click', () => {
                // Track WhatsApp clicks for analytics
                this.trackEvent('WhatsApp', 'Click', link.textContent || 'Float Button');
            });
        });
    }
    
    trackEvent(category, action, label) {
        // Analytics tracking (replace with your preferred analytics service)
        if (typeof gtag !== 'undefined') {
            gtag('event', action, {
                event_category: category,
                event_label: label
            });
        }
        
        console.log(`Analytics: ${category} - ${action} - ${label}`);
    }
}

// ==========================================================================
// PERFORMANCE OPTIMIZATION
// ==========================================================================

class PerformanceOptimizer {
    constructor() {
        this.init();
    }
    
    init() {
        this.optimizeImages();
        this.preloadCriticalResources();
        this.setupPrefetch();
    }
    
    optimizeImages() {
        // Lazy loading for images
        if ('IntersectionObserver' in window) {
            const images = document.querySelectorAll('img[loading="lazy"]');
            
            const imageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const img = entry.target;
                        if (img.dataset.src) {
                            img.src = img.dataset.src;
                            img.removeAttribute('data-src');
                        }
                        imageObserver.unobserve(img);
                    }
                });
            });
            
            images.forEach(img => imageObserver.observe(img));
        }
    }
    
    preloadCriticalResources() {
        // Preload critical fonts
        const criticalFonts = [
            'https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;600;700&display=swap'
        ];
        
        criticalFonts.forEach(font => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'style';
            link.href = font;
            document.head.appendChild(link);
        });
    }
    
    setupPrefetch() {
        // Prefetch likely next pages
        const internalLinks = document.querySelectorAll('a[href^="/"], a[href^="./"]');
        
        const linkObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const link = entry.target;
                    this.prefetchPage(link.href);
                    linkObserver.unobserve(link);
                }
            });
        });
        
        internalLinks.forEach(link => {
            linkObserver.observe(link);
        });
    }
    
    prefetchPage(url) {
        const link = document.createElement('link');
        link.rel = 'prefetch';
        link.href = url;
        document.head.appendChild(link);
    }
}

// ==========================================================================
// ACCESSIBILITY ENHANCEMENTS
// ==========================================================================

class AccessibilityManager {
    constructor() {
        this.init();
    }
    
    init() {
        this.setupKeyboardNavigation();
        this.setupFocusManagement();
        this.setupARIALabels();
        this.respectReducedMotion();
    }
    
    setupKeyboardNavigation() {
        // Enhanced keyboard navigation for interactive elements
        const interactiveElements = document.querySelectorAll(
            'button, a, input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        
        interactiveElements.forEach(element => {
            element.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    if (element.tagName === 'BUTTON' || element.getAttribute('role') === 'button') {
                        e.preventDefault();
                        element.click();
                    }
                }
            });
        });
    }
    
    setupFocusManagement() {
        // Skip to main content link
        const skipLink = document.createElement('a');
        skipLink.href = '#main';
        skipLink.textContent = 'تخطي إلى المحتوى الرئيسي';
        skipLink.className = 'skip-link sr-only';
        skipLink.style.cssText = `
            position: absolute;
            top: -40px;
            left: 6px;
            background: var(--primary-color);
            color: white;
            padding: 8px;
            text-decoration: none;
            border-radius: 4px;
            z-index: 1000;
            transition: top 0.3s;
        `;
        
        skipLink.addEventListener('focus', () => {
            skipLink.style.top = '6px';
            skipLink.classList.remove('sr-only');
        });
        
        skipLink.addEventListener('blur', () => {
            skipLink.style.top = '-40px';
            skipLink.classList.add('sr-only');
        });
        
        document.body.insertBefore(skipLink, document.body.firstChild);
    }
    
    setupARIALabels() {
        // Add ARIA labels to interactive elements without proper labels
        const buttons = document.querySelectorAll('button:not([aria-label]):not([aria-labelledby])');
        
        buttons.forEach(button => {
            const text = button.textContent.trim();
            if (!text) {
                // Try to infer purpose from context
                if (button.classList.contains('nav-toggle')) {
                    button.setAttribute('aria-label', 'فتح/إغلاق القائمة');
                } else if (button.classList.contains('modal-close')) {
                    button.setAttribute('aria-label', 'إغلاق النافذة');
                }
            }
        });
    }
    
    respectReducedMotion() {
        // Respect user's reduced motion preference
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            document.documentElement.style.setProperty('--transition-fast', '0.01ms');
            document.documentElement.style.setProperty('--transition-base', '0.01ms');
            document.documentElement.style.setProperty('--transition-slow', '0.01ms');
            
            // Disable autoplay for testimonials
            CONFIG.testimonialAutoplay = false;
        }
    }
}

// ==========================================================================
// TEXT ANIMATIONS
// ==========================================================================

class TextAnimator {
    constructor() {
        this.typingElements = document.querySelectorAll('.hero-title, .section-title');
        this.fadeElements = document.querySelectorAll('p, .feature-card, .product-card, .testimonial-card, .vm-card, .value-card, .team-card, .contact-card, .form-content, .info-item, .faq-item');
        this.init();
    }

    init() {
        this.initTypingAnimations();
        this.initFadeAnimations();
    }

    initTypingAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.type(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        this.typingElements.forEach(el => observer.observe(el));
    }

    type(element) {
        const text = element.textContent.trim();
        element.textContent = '';
        element.style.visibility = 'visible';

        let i = 0;
        const typing = setInterval(() => {
            if (i < text.length) {
                element.textContent += text.charAt(i);
                i++;
            } else {
                clearInterval(typing);
            }
        }, 50);
    }

    initFadeAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('fade-in-up-visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        this.fadeElements.forEach(el => observer.observe(el));
    }
}


// ==========================================================================
// MAIN APPLICATION INITIALIZATION
// ==========================================================================

class AlFahdApp {
    constructor() {
        this.components = {};
        this.init();
    }
    
    init() {
        // Wait for DOM to be fully loaded
        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', () => this.initializeComponents());
        } else {
            this.initializeComponents();
        }
    }
    
    initializeComponents() {
        try {
            // Initialize core components
            this.components.mobileMenu = new MobileMenuManager(); // New component
            this.components.cart = new CartManager();
            this.components.preloader = new PreloaderManager();
            this.components.navigation = new NavigationManager();
            this.components.textAnimator = new TextAnimator();
            this.components.modal = new ModalManager();
            this.components.form = new FormManager();
            this.components.scrollToTop = new ScrollToTop();
            this.components.whatsapp = new WhatsAppManager();
            this.components.accessibility = new AccessibilityManager();
            this.components.performance = new PerformanceOptimizer();
            
            // Make components globally available BEFORE page-specific components
            this.exposeGlobalComponents();

            // Initialize page-specific components
            this.initializePageSpecificComponents();
            
            // Hide preloader after initialization
            setTimeout(() => {
                this.components.preloader.hide();
            }, 500);
            
            console.log('Al Fahd Seafood website initialized successfully');
            
        } catch (error) {
            console.error('Error initializing Al Fahd website:', error);
        }
    }
    
    initializePageSpecificComponents() {
        // Testimonials (Home page)
        if (document.querySelector('.testimonials-slider')) {
            this.components.testimonials = new TestimonialsCarousel();
        }

        // Products Preview (Home page)
        if (document.getElementById('products-preview-grid')) {
            this.components.productsPreview = new ProductsPreview(products);
        }
        
        // Statistics counter (About page)
        if (document.querySelector('.stat-number[data-target]')) {
            const productTypeCounter = document.getElementById('product-type-counter');
            if (productTypeCounter) {
                productTypeCounter.dataset.target = products.length;
            }
            this.components.statistics = new StatisticsCounter();
        }
        
        // Products filter (Products page)
        if (document.querySelector('.products-filter')) {
            this.components.productsFilter = new ProductsFilter(products);
        }
        
        // FAQ accordion (Contact page)
        if (document.querySelector('.faq-item')) {
            this.components.faq = new FAQAccordion();
        }

        // Cart Page Manager (Cart page)
        if (document.getElementById('cart-items-container')) {
            this.components.cartPageManager = new CartPageManager(products);
        }
    }
    
    exposeGlobalComponents() {
        // Make components available globally for inline event handlers
        window.testimonialsCarousel = this.components.testimonials;
        window.modalManager = this.components.modal;
        window.faqAccordion = this.components.faq;
        window.cartManager = this.components.cart;
        window.alFahdApp = this;
    }
}

// ==========================================================================
// ERROR HANDLING & FALLBACKS
// ==========================================================================

// Global error handler
window.addEventListener('error', (event) => {
    console.error('JavaScript Error:', event.error);
    
    // Fallback for critical functionality
    if (event.error.message.includes('IntersectionObserver')) {
        // Fallback for browsers without IntersectionObserver
        console.warn('IntersectionObserver not supported, using fallback');
        // Implement fallback logic here
    }
});

// Unhandled promise rejection handler
window.addEventListener('unhandledrejection', (event) => {
    console.error('Unhandled Promise Rejection:', event.reason);
    event.preventDefault();
});

// ==========================================================================
// INITIALIZE APPLICATION
// ==========================================================================

// Initialize the application
const app = new AlFahdApp();

// ==========================================================================
// LEGACY BROWSER SUPPORT
// ==========================================================================

// Polyfill for older browsers
if (!Element.prototype.closest) {
    Element.prototype.closest = function(s) {
        var el = this;
        do {
            if (el.matches(s)) return el;
            el = el.parentElement || el.parentNode;
        } while (el !== null && el.nodeType === 1);
        return null;
    };
}

if (!Element.prototype.matches) {
    Element.prototype.matches = Element.prototype.msMatchesSelector || 
                                Element.prototype.webkitMatchesSelector;
}

// ==========================================================================
// SERVICE WORKER REGISTRATION (Future Enhancement)
// ==========================================================================

// Register service worker for offline functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}


// ==========================================================================
// END OF MAIN.JS
// ==========================================================================