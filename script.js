// Loading Screen
        window.addEventListener('load', () => {
            setTimeout(() => {
                document.getElementById('loading').classList.add('fade-out');
            }, 1500);
        });

        // Progress Bar
        window.addEventListener('scroll', () => {
            const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
            const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
            const scrolled = (winScroll / height) * 100;
            document.getElementById('progress').style.width = scrolled + '%';
        });

        // Enhanced Scroll Animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0) scale(1)';
                        entry.target.classList.add('animate-in');
                    }, index * 150);
                }
            });
        }, observerOptions);

        // Observe elements with staggered animation
        document.querySelectorAll('.section-card, .skill-category, .timeline-content, .cert-card, .contact-item, .philosophy-card').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(50px) scale(0.95)';
            el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
            observer.observe(el);
        });

        // Premium Navbar Effects
        let lastScrollY = 0;
        let ticking = false;

        function updateNavbar() {
            const navbar = document.querySelector('.navbar');
            const scrollY = window.scrollY;
            
            if (scrollY > lastScrollY && scrollY > 100) {
                navbar.style.transform = 'translateX(-50%) translateY(-120%)';
                navbar.style.opacity = '0.8';
            } else {
                navbar.style.transform = 'translateX(-50%) translateY(0)';
                navbar.style.opacity = '1';
            }
            
            if (scrollY > 50) {
                navbar.style.background = 'rgba(10, 10, 20, 0.95)';
                navbar.style.borderColor = 'rgba(255, 215, 0, 0.2)';
                navbar.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.4)';
            } else {
                navbar.style.background = 'rgba(20, 20, 35, 0.85)';
                navbar.style.borderColor = 'rgba(255, 255, 255, 0.12)';
                navbar.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.25)';
            }
            
            lastScrollY = scrollY;
            ticking = false;
        }

        function requestTick() {
            if (!ticking) {
                requestAnimationFrame(updateNavbar);
                ticking = true;
            }
        }

        window.addEventListener('scroll', requestTick);

        // Smooth Scrolling with Easing
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    const offsetTop = target.offsetTop - 120;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Particle Effects on Hover
        document.querySelectorAll('.skill-category, .cert-card').forEach(card => {
            card.addEventListener('mouseenter', function(e) {
                createParticles(e.target);
            });
        });

        function createParticles(element) {
            const rect = element.getBoundingClientRect();
            const particle = document.createElement('div');
            
            particle.style.cssText = `
                position: fixed;
                width: 4px;
                height: 4px;
                background: linear-gradient(45deg, #ffd700, #ff8c00);
                border-radius: 50%;
                pointer-events: none;
                z-index: 1000;
                animation: particle-float 1s ease-out forwards;
            `;
            
            particle.style.left = (rect.left + Math.random() * rect.width) + 'px';
            particle.style.top = (rect.top + Math.random() * rect.height) + 'px';
            
            document.body.appendChild(particle);
            
            setTimeout(() => {
                particle.remove();
            }, 1000);
        }

        // Add particle animation CSS
        const style = document.createElement('style');
        style.textContent = `
            @keyframes particle-float {
                0% {
                    opacity: 1;
                    transform: translateY(0) scale(1);
                }
                100% {
                    opacity: 0;
                    transform: translateY(-50px) scale(0);
                }
            }
        `;
        document.head.appendChild(style);

        // Typing Effect for Hero Text
        const heroTitle = document.querySelector('.hero-text h1');
        const originalText = heroTitle.textContent;
        heroTitle.textContent = '';
        
        setTimeout(() => {
            let i = 0;
            const typeInterval = setInterval(() => {
                heroTitle.textContent += originalText.charAt(i);
                i++;
                if (i >= originalText.length) {
                    clearInterval(typeInterval);
                }
            }, 100);
        }, 2000);

        // 3D Tilt Effect
        document.querySelectorAll('.profile-card, .cert-card, .contact-item').forEach(card => {
            card.addEventListener('mousemove', function(e) {
                const rect = this.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 10;
                const rotateY = (centerX - x) / 10;
                
                this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
            });
        });