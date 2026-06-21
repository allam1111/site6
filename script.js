/* ============================================
   GATSBY - Art Deco Glamour - JavaScript
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // === Cart Counter ===
    let cartCount = 0;
    const cartCountEl = document.getElementById('cartCount');

    function updateCart() {
        cartCount++;
        cartCountEl.textContent = cartCount;
        cartCountEl.style.transform = 'scale(1.4)';
        setTimeout(() => cartCountEl.style.transition = 'transform 0.3s', 0);
        setTimeout(() => cartCountEl.style.transform = 'scale(1)', 200);
    }

    // === Add to Cart Buttons ===
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        btn.addEventListener('click', () => {
            updateCart();
            btn.textContent = '✓ Added';
            btn.style.pointerEvents = 'none';
            setTimeout(() => {
                btn.textContent = 'Add to Cart';
                btn.style.pointerEvents = 'auto';
            }, 1500);
        });
    });

    // === Color Selector ===
    document.querySelectorAll('.product-card').forEach(card => {
        const dots = card.querySelectorAll('.color-dot');
        dots.forEach(dot => {
            dot.addEventListener('click', () => {
                dots.forEach(d => d.classList.remove('active'));
                dot.classList.add('active');
                // Update product image gradient with selected color
                const color = dot.dataset.color;
                const imageEl = card.querySelector('.product-image');
                if (imageEl) {
                    imageEl.style.background = `linear-gradient(135deg, ${color} 0%, #F7E7CE 50%, ${color} 100%)`;
                }
            });
        });
    });

    // === Size Selector ===
    document.querySelectorAll('.product-card').forEach(card => {
        const sizeBtns = card.querySelectorAll('.size-btn');
        sizeBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                sizeBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
            });
        });
    });

    // === Scroll Animations (IntersectionObserver) ===
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 150);
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });

    // === Navbar Scroll Effect ===
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // === Mobile Menu Toggle ===
    const mobileToggle = document.getElementById('mobileToggle');
    const navLinks = document.getElementById('navLinks');

    mobileToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        const spans = mobileToggle.querySelectorAll('span');
        if (navLinks.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
            spans[1].style.opacity = '0';
            spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            spans[0].style.transform = 'none';
            spans[1].style.opacity = '1';
            spans[2].style.transform = 'none';
        }
    });

    // === Smooth Scroll for Anchor Links ===
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                // Close mobile menu if open
                navLinks.classList.remove('active');
                const spans = mobileToggle.querySelectorAll('span');
                spans[0].style.transform = 'none';
                spans[1].style.opacity = '1';
                spans[2].style.transform = 'none';
            }
        });
    });
});
