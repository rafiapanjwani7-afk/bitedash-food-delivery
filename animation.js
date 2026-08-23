// ==========================================
// Safe GSAP Plugin Registration
// ==========================================
if (typeof gsap !== "undefined") {
    if (typeof ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }
    if (typeof ScrollToPlugin !== "undefined") {
        gsap.registerPlugin(ScrollToPlugin);
    }
}

// Helper Function: Safe Target Helper (Prevents GSAP Target Not Found Warnings)
function safeAnimate(selector, animationCallback) {
    const targets = document.querySelectorAll(selector);
    if (targets.length > 0) {
        animationCallback(targets);
    }
}

// ==========================================
// 1. Custom Dual Cursor Setup
// ==========================================
function initCustomCursor() {
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    if (!cursorDot || !cursorOutline) return;

    window.addEventListener("mousemove", (e) => {
        const posX = e.clientX;
        const posY = e.clientY;

        cursorDot.style.left = `${posX}px`;
        cursorDot.style.top = `${posY}px`;

        if (typeof gsap !== "undefined") {
            gsap.to(cursorOutline, {
                x: posX,
                y: posY,
                duration: 0.15,
                ease: "power2.out"
            });
        }
    });

    bindCursorListeners();
}

function bindCursorListeners() {
    const cursorDot = document.querySelector(".cursor-dot");
    const cursorOutline = document.querySelector(".cursor-outline");

    if (!cursorDot || !cursorOutline) return;

    const hoverTargets = document.querySelectorAll("a, button, .btn, .nav-link, .navbar-toggler, input, select");
    hoverTargets.forEach(target => {
        target.addEventListener("mouseenter", () => {
            cursorOutline.classList.add("cursor-hover");
            cursorDot.classList.add("dot-hover");
        });

        target.addEventListener("mouseleave", () => {
            cursorOutline.classList.remove("cursor-hover");
            cursorDot.classList.remove("dot-hover");
        });
    });

    const images = document.querySelectorAll("img, .card-img, .card-img-top");
    images.forEach(img => {
        img.addEventListener("mouseenter", () => {
            cursorDot.classList.add("dot-hidden");
        });

        img.addEventListener("mouseleave", () => {
            cursorDot.classList.remove("dot-hidden");
        });
    });
}

// ==========================================
// 2. Dynamic Card & Cart Interactive Animations
// ==========================================
function animateFoodCards() {
    if (typeof gsap === "undefined") return;
    safeAnimate("#foodContainer .food-card-item, #foodContainer .col-md-4, #foodContainer .card", (cards) => {
        gsap.fromTo(cards, 
            { y: 30, opacity: 0 },
            { 
                y: 0, 
                opacity: 1, 
                duration: 0.5, 
                stagger: 0.08, 
                ease: "power2.out",
                clearProps: "all" 
            }
        );
    });
}

function animateCartIcon() {
    if (typeof gsap === "undefined") return;
    const cartBtn = document.querySelector('.cart-icon-btn');
    const cartBadge = document.getElementById('cartCount');
    if (!cartBtn) return;

    gsap.timeline()
        .to(cartBtn, { scale: 1.25, rotate: 12, duration: 0.15, ease: "power2.out" })
        .to(cartBtn, { rotate: -12, duration: 0.15, ease: "power2.out" })
        .to(cartBtn, { scale: 1, rotate: 0, duration: 0.25, ease: "back.out(2)", clearProps: "transform" });

    if (cartBadge) {
        gsap.fromTo(cartBadge, 
            { scale: 1.8, backgroundColor: "#FF5722" },
            { scale: 1, backgroundColor: "#FF5722", duration: 0.4, ease: "back.out(2)", clearProps: "transform" }
        );
    }
}

function animateFlyToCart(clickedButton) {
    if (typeof gsap === "undefined") return;
    const cartIcon = document.querySelector('.cart-icon-btn');
    if (!clickedButton || !cartIcon) return;

    const btnRect = clickedButton.getBoundingClientRect();
    const cartRect = cartIcon.getBoundingClientRect();

    const flyer = document.createElement('div');
    flyer.className = 'cart-flyer-dot';
    document.body.appendChild(flyer);

    gsap.set(flyer, {
        x: btnRect.left + btnRect.width / 2 - 10,
        y: btnRect.top + btnRect.height / 2 - 10,
        scale: 1,
        opacity: 1
    });

    gsap.to(flyer, {
        x: cartRect.left + cartRect.width / 2 - 10,
        y: cartRect.top + cartRect.height / 2 - 10,
        scale: 0.3,
        opacity: 0.8,
        duration: 0.75,
        ease: "power2.inOut",
        onComplete: () => {
            flyer.remove();
            animateCartIcon();
        }
    });
}

// ==========================================
// 3. Entrance & Scroll Animations (Safe Execution)
// ==========================================
function initScrollAnimations() {
    if (typeof gsap === "undefined") return;

    // Navbar Entry
    safeAnimate(".navbar", (navbar) => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
        tl.from(navbar, { y: -50, opacity: 0, duration: 0.6, clearProps: "all" });

        safeAnimate(".navbar-brand", (brand) => tl.from(brand, { x: -20, opacity: 0, duration: 0.4, clearProps: "all" }, "-=0.3"));
        safeAnimate(".navbar-nav .nav-item", (items) => tl.from(items, { y: -15, opacity: 0, duration: 0.4, stagger: 0.08, clearProps: "all" }, "-=0.2"));
        safeAnimate(".cart-icon-btn, .navbar-toggler", (btns) => tl.from(btns, { y: -15, opacity: 0, duration: 0.4, stagger: 0.08, clearProps: "all" }, "-=0.2"));
    });

    // Hero Section
    safeAnimate("#heroCarousel, .hero-section", (hero) => {
        gsap.from(hero, { scale: 0.95, opacity: 0, duration: 0.8, delay: 0.2, ease: "power2.out", clearProps: "all" });
    });

    // ScrollTrigger Animations
    if (typeof ScrollTrigger !== "undefined") {

        // Menu Section
        const menuSec = document.querySelector("#menu");
        if (menuSec) {
            const menuTitles = menuSec.querySelectorAll("h1, h2, h3, h4, h5, p, .section-title, .section-subtitle");
            const filterBtns = menuSec.querySelectorAll(".nav-pills button, .btn, .filter-btn, .category-btn");

            const menuTl = gsap.timeline({ 
                scrollTrigger: { 
                    trigger: "#menu", 
                    start: "top 80%",
                    toggleActions: "play none none none" 
                } 
            });

            if (menuTitles.length > 0) {
                menuTl.from(menuTitles, { y: 30, opacity: 0, duration: 0.6, stagger: 0.1, ease: "power2.out", clearProps: "all" });
            }

            if (filterBtns.length > 0) {
                menuTl.from(filterBtns, { scale: 0.85, opacity: 0, duration: 0.4, stagger: 0.05, ease: "back.out(1.5)", clearProps: "all" }, "-=0.3");
            }

            menuTl.add(() => {
                if (typeof animateFoodCards === "function") {
                    animateFoodCards();
                }
            }, "-=0.1");
        }
        
        // About Section
        if (document.querySelector("#about")) {
            const aboutTl = gsap.timeline({ 
                scrollTrigger: { 
                    trigger: "#about", 
                    start: "top 85%",
                    toggleActions: "play none none none" 
                } 
            });

            safeAnimate("#about h2, #about h5, #about p, #about .text-orange", (els) => {
                aboutTl.from(els, { x: -30, opacity: 0, duration: 0.5, stagger: 0.1, clearProps: "all" });
            });
            safeAnimate("#about .feature-card, #about .card, #about .col-md-4", (cards) => {
                aboutTl.from(cards, { y: 30, opacity: 0, duration: 0.5, stagger: 0.15, ease: "power3.out", clearProps: "all" }, "-=0.2");
            });
        }

        // Reviews / Testimonials Section
        safeAnimate("#reviews .review-card, #reviews .card, #reviews .col-md-4", (cards) => {
            gsap.from(cards, {
                scrollTrigger: { 
                    trigger: "#reviews", 
                    start: "top 85%",
                    toggleActions: "play none none none" 
                },
                y: 30, 
                opacity: 0, 
                duration: 0.6, 
                stagger: 0.15, 
                ease: "power3.out",
                clearProps: "all"
            });
        });

        // Contact Section
        if (document.querySelector("#contact")) {
            const contactTl = gsap.timeline({ 
                scrollTrigger: { 
                    trigger: "#contact", 
                    start: "top 85%",
                    toggleActions: "play none none none" 
                } 
            });

            safeAnimate("#contact .contact-info-card, #contact form, #contact .col-md-6", (els) => {
                contactTl.from(els, { y: 30, opacity: 0, duration: 0.6, stagger: 0.2, ease: "power3.out", clearProps: "all" });
            });
        }

        // Footer Reveal
        safeAnimate("footer .row > div", (cols) => {
            gsap.from(cols, {
                scrollTrigger: { 
                    trigger: "footer", 
                    start: "top 92%",
                    toggleActions: "play none none none" 
                },
                y: 30, 
                opacity: 0, 
                duration: 0.5, 
                stagger: 0.1, 
                ease: "power3.out",
                clearProps: "all"
            });
        });
    }
}

// ==========================================
// 4. Toggler Icon Handlers
// ==========================================
function initNavbarToggler() {
    const togglerBtn = document.querySelector(".navbar-toggler");
    const togglerIcon = document.querySelector(".toggler-icon");
    const navbarContent = document.querySelector("#navbarNav");

    if (!togglerBtn || !togglerIcon || !navbarContent) return;

    navbarContent.addEventListener("show.bs.collapse", () => {
        if (typeof gsap !== "undefined") {
            gsap.to(togglerIcon, {
                rotate: 180,
                scale: 0.3,
                opacity: 0,
                duration: 0.2,
                onComplete: () => {
                    togglerIcon.classList.remove("bi-list", "text-white");
                    togglerIcon.classList.add("bi-x-lg");
                    togglerIcon.style.color = "#FF5722";

                    gsap.to(togglerIcon, { rotate: 0, scale: 1, opacity: 1, duration: 0.2 });
                }
            });
        }

        if (typeof bindCursorListeners === "function") {
            setTimeout(bindCursorListeners, 250);
        }
    });

    navbarContent.addEventListener("hidden.bs.collapse", () => {
        if (typeof gsap !== "undefined") {
            gsap.to(togglerIcon, {
                rotate: -180,
                scale: 0.3,
                opacity: 0,
                duration: 0.2,
                onComplete: () => {
                    togglerIcon.classList.remove("bi-x-lg");
                    togglerIcon.classList.add("bi-list", "text-white");
                    togglerIcon.style.color = "";

                    gsap.to(togglerIcon, { rotate: 0, scale: 1, opacity: 1, duration: 0.2 });
                }
            });
        }
    });
}

// ==========================================
// 5. Smooth Scroll Handler
// ==========================================
function initNavLinksAnimation() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"], .navbar-brand[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener("click", function (e) {
            const targetId = this.getAttribute("href");
            if (!targetId || targetId === "#") return;

            const targetSection = document.querySelector(targetId);
            if (!targetSection) return;

            e.preventDefault();

            // Mobile menu auto-close
            const navbarContent = document.querySelector("#navbarNav");
            if (navbarContent && navbarContent.classList.contains("show") && typeof bootstrap !== "undefined") {
                const bsCollapse = bootstrap.Collapse.getInstance(navbarContent);
                if (bsCollapse) bsCollapse.hide();
            }

            // Smooth Scroll
            if (typeof gsap !== "undefined" && typeof ScrollToPlugin !== "undefined") {
                gsap.to(window, {
                    duration: 0.8,
                    scrollTo: {
                        y: targetSection,
                        offsetY: 70
                    },
                    ease: "power2.inOut"
                });
            } else {
                targetSection.scrollIntoView({ behavior: "smooth" });
            }
        });
    });
}

// ==========================================
// DOM Ready & Load Event Handlers
// ==========================================
document.addEventListener("DOMContentLoaded", () => {
    initCustomCursor();
    initScrollAnimations();
    initNavbarToggler();
    initNavLinksAnimation();
});

window.addEventListener("load", () => {
    if (typeof ScrollTrigger !== "undefined") {
        ScrollTrigger.refresh();
    }
});