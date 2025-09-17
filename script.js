/*
File: script.js
Description: Unified professional JavaScript for Laqma Haneia website.
*/

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Common Logic for All Pages ---
    const navToggle = document.getElementById('nav-toggle');
    const navLinks = document.getElementById('nav-links');
    const cartIndicator = document.getElementById('cart-indicator');

    if (navToggle && navLinks) {
        navToggle.addEventListener('click', () => navLinks.classList.toggle('active'));
    }

    function updateCartIndicator() {
        if (cartIndicator) {
            const cart = JSON.parse(localStorage.getItem('cart')) || [];
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartIndicator.textContent = totalItems;
        }
    }
    updateCartIndicator();

    // --- Professional Scroll Animation Observer ---
    const scrollObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                // Apply a staggered delay for a more professional feel
                const delay = entry.target.classList.contains('menu-card') ? index * 100 : 0;
                setTimeout(() => {
                    entry.target.classList.add('is-visible');
                }, delay);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.animate-on-scroll').forEach(el => scrollObserver.observe(el));

    // --- 2. Home Page Specific Logic ---
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const backgroundImages = document.querySelectorAll('.hero-background-image');
        if (backgroundImages.length > 0) {
            let currentImageIndex = 0;
            setInterval(() => {
                backgroundImages[currentImageIndex].classList.remove('active');
                currentImageIndex = (currentImageIndex + 1) % backgroundImages.length;
                backgroundImages[currentImageIndex].classList.add('active');
            }, 5000);
        }
    }

    // --- 3. Menu Page Specific Logic ---
    const menuPage = document.getElementById('menu-page');
    if (menuPage) {
        const filterBtns = document.querySelectorAll('.filter-btn');
        
        filterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                filterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                const filter = btn.dataset.filter;
                document.querySelectorAll('.menu-card').forEach(card => {
                    card.style.display = (filter === 'all' || card.dataset.category === filter) ? 'flex' : 'none';
                });
            });
        });

        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const card = btn.closest('.menu-card');
                const itemName = card.querySelector('h3').textContent;
                const quantity = parseInt(card.querySelector('input[type="number"]').value);

                let cart = JSON.parse(localStorage.getItem('cart')) || [];
                const existingItem = cart.find(item => item.name === itemName);

                if (existingItem) {
                    existingItem.quantity += quantity;
                } else {
                    cart.push({ name: itemName, quantity: quantity });
                }
                
                localStorage.setItem('cart', JSON.stringify(cart));
                updateCartIndicator();
                alert(`تمت إضافة ${quantity}x '${itemName}' إلى السلة.`);
            });
        });
    }

    // --- 4. Contact Page Specific Logic ---
    const contactPage = document.getElementById('contact-page');
    if (contactPage) {
        const contactForm = document.getElementById('contact-form');
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            const name = contactForm.querySelector('#name').value.trim();
            if (name) {
                alert(`شكرًا لك يا ${name}، تم إرسال رسالتك بنجاح (محاكاة).`);
                contactForm.reset();
            } else {
                alert('يرجى ملء جميع الحقول.');
            }
        });
    }
});
