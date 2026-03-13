document.addEventListener('DOMContentLoaded', () => {
    // ==================================================================
    // 0. Lucide Icons
    // ==================================================================
    lucide.createIcons();

    // ==================================================================
    // 1. Header scroll effect
    // ==================================================================
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==================================================================
    // 2. Hamburger menu toggle
    // ==================================================================
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.nav');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            nav.classList.toggle('active');
        });
    }

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                nav.classList.remove('active');
            }
        });
    });

    // ==================================================================
    // 3. Smooth scroll with header offset
    // ==================================================================
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==================================================================
    // 4. Scroll fade-in animation (Intersection Observer)
    // ==================================================================
    const faders = document.querySelectorAll('.fade-in');

    const appearOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    };

    const appearOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                observer.unobserve(entry.target);
            }
        });
    }, appearOptions);

    faders.forEach(fader => {
        appearOnScroll.observe(fader);
    });

    // ==================================================================
    // 5. FAQ Accordion
    // ==================================================================
    const faqItems = document.querySelectorAll('.faq-item');

    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            const isActive = item.classList.contains('active');

            // Close all
            faqItems.forEach(i => i.classList.remove('active'));

            // Toggle clicked item
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });

    // ==================================================================
    // 6. Number counter animation
    // ==================================================================
    const numberValues = document.querySelectorAll('.number-value');
    let countersStarted = false;

    function animateCounters() {
        numberValues.forEach(el => {
            const target = parseInt(el.getAttribute('data-target'));
            const duration = 2000;
            const startTime = performance.now();

            function updateCounter(currentTime) {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Ease out cubic
                const easeOut = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(target * easeOut);

                el.textContent = current;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                }
            }

            requestAnimationFrame(updateCounter);
        });
    }

    const numbersSection = document.querySelector('#numbers');
    if (numbersSection) {
        const numberObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersStarted) {
                    countersStarted = true;
                    animateCounters();
                    numberObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.3 });

        numberObserver.observe(numbersSection);
    }

    // ==================================================================
    // 7. Application form submission (mock)
    // ==================================================================
    const applyForm = document.getElementById('apply-form');
    const applyThanks = document.getElementById('apply-thanks');

    if (applyForm) {
        applyForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Hide form, show thank you message
            applyForm.style.display = 'none';
            applyThanks.style.display = 'block';

            // Re-initialize Lucide icons for the thank you section
            lucide.createIcons();

            // Scroll to thank you message
            applyThanks.scrollIntoView({ behavior: 'smooth', block: 'center' });
        });
    }
});
