// ================= DOM ELEMENTS =================
const cursorDot = document.querySelector('.cursor-dot');
const cursorOutline = document.querySelector('.cursor-outline');
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');
const themeToggle = document.getElementById('themeToggle');
const backToTop = document.getElementById('backToTop');
const scrollProgress = document.getElementById('scrollProgress');
const filterBtns = document.querySelectorAll('.filter-btn');
const workItems = document.querySelectorAll('.work-item');
const contactForm = document.getElementById('contactForm');
const newsletterForm = document.getElementById('newsletterForm');
const yearSpan = document.getElementById('currentYear');
const counters = document.querySelectorAll('.counter');
const dots = document.querySelectorAll('.dot');
const testimonialTrack = document.querySelector('.testimonial-track');

// ================= CUSTOM CURSOR =================
if (window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursorDot.style.opacity = '1';
        cursorOutline.style.opacity = '1';
        
        cursorDot.style.transform = `translate(${e.clientX - 4}px, ${e.clientY - 4}px)`;
        cursorOutline.style.transform = `translate(${e.clientX - 20}px, ${e.clientY - 20}px)`;
    });

    document.addEventListener('mouseleave', () => {
        cursorDot.style.opacity = '0';
        cursorOutline.style.opacity = '0';
    });

    // Hover effect for interactive elements
    const hoverElements = document.querySelectorAll('a, button, .service-card, .work-item, .filter-btn');
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursorOutline.style.transform = `scale(1.5)`;
            cursorOutline.style.borderColor = 'var(--primary)';
        });
        
        el.addEventListener('mouseleave', () => {
            cursorOutline.style.transform = 'scale(1)';
            cursorOutline.style.borderColor = 'var(--primary)';
        });
    });
} else {
    cursorDot.style.display = 'none';
    cursorOutline.style.display = 'none';
}

// ================= MOBILE MENU =================
menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    menuToggle.textContent = navLinks.classList.contains('active') ? '✕' : '☰';
});

// Close menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        menuToggle.textContent = '☰';
    });
});

// ================= THEME TOGGLE =================
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    
    if (document.body.classList.contains('light-theme')) {
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// ================= ACTIVE NAV LINK ON SCROLL =================
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(item => {
        item.classList.remove('active-link');
        if (item.getAttribute('href') === `#${current}`) {
            item.classList.add('active-link');
        }
    });
    
    // Back to top button
    if (window.scrollY > 500) {
        backToTop.classList.add('show');
    } else {
        backToTop.classList.remove('show');
    }
    
    // Scroll progress
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// ================= BACK TO TOP =================
backToTop.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ================= COUNTER ANIMATION =================
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-target'));
            let count = 0;
            
            const updateCounter = () => {
                if (count < target) {
                    count += Math.ceil(target / 50);
                    counter.textContent = count;
                    setTimeout(updateCounter, 20);
                } else {
                    counter.textContent = target;
                }
            };
            
            updateCounter();
            counterObserver.unobserve(counter);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));

// ================= SKILL BARS ANIMATION =================
const skillBars = document.querySelectorAll('.progress-bar-fill');
const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bar = entry.target;
            if (bar.classList.contains('corel')) bar.style.width = '95%';
            if (bar.classList.contains('photoshop')) bar.style.width = '45%';
            if (bar.classList.contains('canva')) bar.style.width = '60%';
            if (bar.classList.contains('html-css')) bar.style.width = '70%';
            skillObserver.unobserve(bar);
        }
    });
}, { threshold: 0.5 });

skillBars.forEach(bar => skillObserver.observe(bar));

// ================= PORTFOLIO FILTER =================
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Update active button
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const filter = btn.getAttribute('data-filter');
        
        workItems.forEach(item => {
            if (filter === 'all' || item.getAttribute('data-category') === filter) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    });
});

// ================= TESTIMONIALS SLIDER =================
if (testimonialTrack) {
    const testimonialCards = document.querySelectorAll('.testimonial-card');
    let currentIndex = 0;
    
    // Create dots
    testimonialCards.forEach((_, index) => {
        const dot = document.createElement('span');
        dot.classList.add('dot');
        if (index === 0) dot.classList.add('active');
        dot.addEventListener('click', () => goToSlide(index));
        document.querySelector('.slider-dots').appendChild(dot);
    });
    
    const dots = document.querySelectorAll('.dot');
    
    function goToSlide(index) {
        if (index < 0) index = testimonialCards.length - 1;
        if (index >= testimonialCards.length) index = 0;
        
        testimonialTrack.style.transform = `translateX(-${index * 100}%)`;
        
        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
        
        currentIndex = index;
    }
    
    // Auto slide
    setInterval(() => {
        currentIndex++;
        if (currentIndex >= testimonialCards.length) currentIndex = 0;
        goToSlide(currentIndex);
    }, 5000);
}

// ================= CONTACT FORM =================
if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Get form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const projectType = document.getElementById('projectType').value;
        const message = document.getElementById('message').value;
        
        // Simple validation
        if (name && email && message) {
            // Show success message (in real app, send to server)
            alert(`✨ Thanks ${name}! I'll respond to your message soon.`);
            contactForm.reset();
        } else {
            alert('Please fill in all required fields.');
        }
    });
}

// ================= NEWSLETTER FORM =================
if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = newsletterForm.querySelector('input[type="email"]').value;
        
        if (email) {
            alert('✨ Thanks for subscribing! Check your email for design tips.');
            newsletterForm.reset();
        }
    });
}

// ================= CURRENT YEAR =================
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}

// ================= SMOOTH SCROLL FOR ALL LINKS =================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ================= PAGE LOAD ANIMATION =================
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
    
    // Add fade-in to sections
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    });
    
    setTimeout(() => {
        sections.forEach(section => {
            section.style.opacity = '1';
            section.style.transform = 'translateY(0)';
        });
    }, 200);
});

// ================= KEYBOARD SHORTCUTS =================
document.addEventListener('keydown', (e) => {
    // Press 'H' for home
    if (e.key === 'h' || e.key === 'H') {
        window.location.href = '#home';
    }
    // Press 'C' for contact
    if (e.key === 'c' || e.key === 'C') {
        window.location.href = '#contact';
    }
    // Press 'P' for projects
    if (e.key === 'p' || e.key === 'P') {
        window.location.href = '#work';
    }
    // Press 'T' for theme toggle
    if (e.key === 't' || e.key === 'T') {
        themeToggle.click();
    }
});

// ================= LAZY LOAD IMAGES =================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.loading = 'lazy';
    });
}

// ================= CONSOLE WELCOME =================
console.log('%c✨ Morning Glory Portfolio ✨', 'color: #00e0ff; font-size: 20px; font-weight: bold;');
console.log('%cCorelDraw Expert | Learning Photoshop & Canva', 'color: #94a3b8; font-size: 14px;');
console.log('%c👋 Thanks for checking out my work!', 'color: #7b68ee; font-size: 12px;');

// ================= RESIZE HANDLER =================
window.addEventListener('resize', () => {
    if (window.innerWidth > 992) {
        navLinks.classList.remove('active');
        menuToggle.textContent = '☰';
    }
    
    // Hide custom cursor on mobile
    if (window.innerWidth <= 768) {
        cursorDot.style.display = 'none';
        cursorOutline.style.display = 'none';
    } else {
        cursorDot.style.display = 'block';
        cursorOutline.style.display = 'block';
    }
});

// ================= TOOLTIP FOR TOOL ICONS =================
const toolIcons = document.querySelectorAll('.tool-icon');
toolIcons.forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.transform = 'scale(1.1) rotate(5deg)';
    });
    
    icon.addEventListener('mouseleave', () => {
        icon.style.transform = 'scale(1) rotate(0)';
    });
});

// ================= INITIALIZE =================
console.log('Portfolio loaded successfully! 🚀');