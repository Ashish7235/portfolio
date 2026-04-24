document.addEventListener('DOMContentLoaded', () => {
    // --- Navbar Scroll Effect ---
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        lastScrollTop = window.scrollY;
    });

    // --- Reveal Animation on Scroll with Stagger ---
    const revealElements = document.querySelectorAll('.reveal');
    
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('active');
                }, index * 100); // Staggered animation
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // --- Smooth Scrolling for Navigation ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // --- Mobile Menu Toggle ---
    const menuBtn = document.querySelector('.menu-btn');
    const navLinks = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            console.log('Mobile menu clicked');
        });
    }

    // --- Enhanced Project Card Hover with Better Parallax ---
    const projectCards = document.querySelectorAll('.project-card');
    
    projectCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const img = card.querySelector('img');
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width;
            const y = (e.clientY - rect.top) / rect.height;
            
            if (img) {
                img.style.transform = `scale(1.08) translate(${(x - 0.5) * 15}px, ${(y - 0.5) * 15}px)`;
                img.style.transition = 'none';
            }
        });

        card.addEventListener('mouseleave', () => {
            const img = card.querySelector('img');
            if (img) {
                img.style.transform = `scale(1) translate(0, 0)`;
                img.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
            }
        });
    });

    // --- Skill Tags Animated Entrance ---
    const skillTags = document.querySelectorAll('.tag');
    
    const tagObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, index * 50);
            }
        });
    }, {
        threshold: 0.1
    });

    skillTags.forEach(tag => {
        tag.style.opacity = '0';
        tag.style.transform = 'translateY(20px)';
        tag.style.transition = 'all 0.3s ease-out';
        tagObserver.observe(tag);
    });

    // --- Parallax Effect for Sections ---
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        
        // Subtle parallax on hero section
        const heroContent = document.querySelector('.hero-content');
        if (heroContent && scrollTop < window.innerHeight) {
            heroContent.style.transform = `translateY(${scrollTop * 0.3}px)`;
        }
    });

    // --- Mouse Follow Effect for Desktop ---
    if (window.innerWidth > 968) {
        const contactCard = document.querySelector('.contact-card');
        
        if (contactCard) {
            document.addEventListener('mousemove', (e) => {
                const x = (e.clientX / window.innerWidth) * 100;
                const y = (e.clientY / window.innerHeight) * 100;
                
                contactCard.style.backgroundPosition = `${x}% ${y}%`;
            });
        }
    }

    // --- Scroll Animations for Stat Cards ---
    const statCards = document.querySelectorAll('.stat-card');
    
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'slideInRight 0.6s ease-out';
            }
        });
    }, {
        threshold: 0.2
    });

    statCards.forEach(card => {
        statsObserver.observe(card);
    });

    // --- Cursor Glow Effect for Desktop ---
    if (window.innerWidth > 968) {
        const createCursorGlow = () => {
            const glow = document.createElement('div');
            glow.style.cssText = `
                position: fixed;
                width: 60px;
                height: 60px;
                border-radius: 50%;
                background: radial-gradient(circle, rgba(99, 102, 241, 0.2) 0%, transparent 70%);
                pointer-events: none;
                z-index: 999;
                display: none;
            `;
            document.body.appendChild(glow);
            
            document.addEventListener('mousemove', (e) => {
                glow.style.display = 'block';
                glow.style.left = (e.clientX - 30) + 'px';
                glow.style.top = (e.clientY - 30) + 'px';
            });

            document.addEventListener('mouseleave', () => {
                glow.style.display = 'none';
            });
        };

        createCursorGlow();
    }
});