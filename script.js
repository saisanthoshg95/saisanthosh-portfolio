document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Mobile Menu Toggle ---
    const mobileMenu = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (mobileMenu) {
        mobileMenu.addEventListener('click', () => {
            navLinks.classList.toggle('nav-active');
            mobileMenu.classList.toggle('toggle');
        });
    }

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('nav-active')) {
                navLinks.classList.remove('nav-active');
                mobileMenu.classList.remove('toggle');
            }
        });
    });

    // --- 2. Navbar Scroll Effect ---
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // --- 3. Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal-fade-up, .reveal-slide-left, .reveal-slide-right');
    const skillBars = document.querySelectorAll('.progress');

    const revealOptions = {
        threshold: 0.15,
        rootMargin: "0px 0px -50px 0px"
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            entry.target.classList.add('active');

            if (entry.target.classList.contains('full-width')) {
                skillBars.forEach(bar => {
                    const width = bar.getAttribute('data-width');
                    bar.style.width = width;
                });
            }

            observer.unobserve(entry.target);
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    // --- 4. Google Anti-Gravity Effect ---
    const floatIcons = document.querySelectorAll('.anti-gravity');
    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let targetX = mouseX;
    let targetY = mouseY;

    window.addEventListener('mousemove', (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
    });

    function lerp(start, end, factor) {
        return start + (end - start) * factor;
    }

    function animateAntiGravity() {
        mouseX = lerp(mouseX, targetX, 0.05);
        mouseY = lerp(mouseY, targetY, 0.05);

        floatIcons.forEach(icon => {
            const speed = parseFloat(icon.getAttribute('data-speed'));
            const rect = icon.parentElement.getBoundingClientRect();

            const x = (rect.width / 2 - mouseX) * speed * 0.02;
            const y = (rect.height / 2 - mouseY) * speed * 0.02;

            const time = Date.now() * 0.001;
            const floatY = Math.sin(time * speed) * 10;
            const floatX = Math.cos(time * speed) * 5;

            const iconRect = icon.getBoundingClientRect();
            const iconCenterX = iconRect.left + iconRect.width / 2;
            const iconCenterY = iconRect.top + iconRect.height / 2;

            const dx = iconCenterX - targetX;
            const dy = iconCenterY - targetY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            let repelX = 0;
            let repelY = 0;

            if (distance < 200) {
                const force = (200 - distance) / 200;
                repelX = (dx / distance) * force * 50;
                repelY = (dy / distance) * force * 50;
            }

            icon.style.transform = `translate(${x + floatX + repelX}px, ${y + floatY + repelY}px)`;
        });

        requestAnimationFrame(animateAntiGravity);
    }
    animateAntiGravity();

    // --- 5. Glassmorphism Card Hover Glow Effect ---
    const glassCards = document.querySelectorAll('.glass-card');

    glassCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // --- 6. 3D Tilt Effect for Apple-style Project Cards ---
    const tiltCards = document.querySelectorAll('.parallax-tilt');

    tiltCards.forEach(card => {
        const inner = card.querySelector('.card-inner');

        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = ((y - centerY) / centerY) * -10;
            const rotateY = ((x - centerX) / centerX) * 10;

            inner.style.transform = `translateZ(20px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        card.addEventListener('mouseleave', () => {
            inner.style.transform = `translateZ(20px) rotateX(0deg) rotateY(0deg)`;
            inner.style.transition = `transform 0.5s ease`;
        });

        card.addEventListener('mouseenter', () => {
            inner.style.transition = `none`;
        });
    });

    // --- 7. Neural Network / Particle Canvas Background ---
    const canvas = document.getElementById('bg-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height, particles;

        function initCanvas() {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            particles = [];

            const count = window.innerWidth < 768 ? 40 : 80;

            for (let i = 0; i < count; i++) {
                particles.push({
                    x: Math.random() * width,
                    y: Math.random() * height,
                    vx: (Math.random() - 0.5) * 0.5,
                    vy: (Math.random() - 0.5) * 0.5,
                    radius: Math.random() * 2 + 1
                });
            }
        }

        window.addEventListener('resize', initCanvas);
        initCanvas();

        function drawParticles() {
            ctx.clearRect(0, 0, width, height);
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';

            particles.forEach((p, index) => {
                p.x += p.vx;
                p.y += p.vy;

                if (p.x < 0 || p.x > width) p.vx *= -1;
                if (p.y < 0 || p.y > height) p.vy *= -1;

                ctx.beginPath();
                ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
                ctx.fill();

                for (let j = index + 1; j < particles.length; j++) {
                    const p2 = particles[j];
                    const dx = p.x - p2.x;
                    const dy = p.y - p2.y;
                    const dist = Math.sqrt(dx * dx + dy * dy);

                    if (dist < 150) {
                        ctx.beginPath();
                        ctx.moveTo(p.x, p.y);
                        ctx.lineTo(p2.x, p2.y);
                        ctx.stroke();
                    }
                }

                const dxM = p.x - targetX;
                const dyM = p.y - targetY;
                const distM = Math.sqrt(dxM * dxM + dyM * dyM);

                if (distM < 200) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(59, 130, 246, ${1 - distM / 200})`;
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(targetX, targetY);
                    ctx.stroke();
                    ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
                }
            });

            requestAnimationFrame(drawParticles);
        }

        drawParticles();
    }

    // --- 8. Form Simulation ---
    const initContactForm = () => {
        const form = document.getElementById('contactForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                e.preventDefault();
                const btn = form.querySelector('.submit-btn');

                btn.style.width = btn.offsetWidth + 'px';
                btn.innerHTML = '<span class="btn-content"><i class="fas fa-circle-notch fa-spin"></i> Sending...</span>';

                setTimeout(() => {
                    btn.classList.add('success');
                    btn.innerHTML = '<div class="success-msg"><i class="fas fa-check"></i> Sent Successfully</div>';
                    form.reset();

                    setTimeout(() => {
                        btn.classList.remove('success');
                        btn.style.width = 'auto';
                        btn.innerHTML = '<span class="btn-content">Send Message <i class="fas fa-paper-plane"></i></span>';
                    }, 3000);
                }, 1500);
            });
        }
    };
    initContactForm();

});
