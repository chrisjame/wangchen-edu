// ===== SVG Logo (shared between nav and footer) =====
const SVG_LOGO = `<svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="20" cy="20" r="18" stroke="#2563eb" stroke-width="2"/>
    <ellipse cx="20" cy="20" rx="8" ry="18" stroke="#2563eb" stroke-width="1.5"/>
    <line x1="2" y1="20" x2="38" y2="20" stroke="#2563eb" stroke-width="1.5"/>
    <line x1="4" y1="12" x2="36" y2="12" stroke="#2563eb" stroke-width="1"/>
    <line x1="4" y1="28" x2="36" y2="28" stroke="#2563eb" stroke-width="1"/>
</svg>`;

// ===== Mobile Menu Toggle =====
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    if (mobileMenu) {
        mobileMenu.classList.toggle('active');
    }
}

// ===== Smooth Scroll for Navigation =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;
        
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            const headerOffset = 80;
            const elementPosition = target.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// ===== Active Navigation on Scroll =====
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-menu a:not(.nav-cta)');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== University Tabs (only on universities.html) =====
function switchUnivTab(country) {
    // Remove active class from all tabs
    document.querySelectorAll('.univ-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    // Add active class to clicked tab
    event.target.classList.add('active');
    
    // Hide all content
    document.querySelectorAll('.univ-content').forEach(content => {
        content.classList.remove('active');
    });
    // Show selected content
    document.getElementById(`univ-${country}`).classList.add('active');
}

// ===== Form Submission (only on about.html) =====
function handleSubmit(event) {
    event.preventDefault();
    
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    const formData = new FormData(form);
    
    // Basic validation
    const name = formData.get('name').trim();
    const phone = formData.get('phone').trim();
    
    if (!name || !phone) {
        showInlineError('请填写必填信息');
        return;
    }
    
    // Phone validation (Chinese format)
    const phoneRegex = /^1[3-9]\d{9}$/;
    if (!phoneRegex.test(phone)) {
        showInlineError('请输入正确的手机号码');
        return;
    }
    
    // Simulate form submission
    const submitBtn = form.querySelector('button[type="submit"]');
    submitBtn.textContent = '提交中...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Hide form, show success message
        form.style.display = 'none';
        const successEl = document.getElementById('formSuccess');
        if (successEl) {
            successEl.style.display = 'block';
        }
        
        // Log form data
        console.log('Form submitted:', {
            name: name,
            phone: phone,
            education: formData.get('education'),
            destination: formData.get('destination'),
            message: formData.get('message')
        });
    }, 1500);
}

function showInlineError(msg) {
    // Create or update error message
    let errorEl = document.querySelector('.form-error-msg');
    if (!errorEl) {
        errorEl = document.createElement('div');
        errorEl.className = 'form-error-msg';
        errorEl.style.cssText = 'color: #dc2626; font-size: 0.875rem; margin-bottom: 16px; text-align: center;';
        const form = document.getElementById('contactForm');
        form.insertBefore(errorEl, form.firstChild);
    }
    errorEl.textContent = msg;
    setTimeout(() => { errorEl.style.display = 'none'; }, 3000);
}

// ===== Navbar Background on Scroll =====
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
        }
    }
});

// ===== Animation on Scroll =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.service-card, .case-card, .univ-card').forEach(el => {
    if (el) {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    }
});

// ===== Counter Animation for Stats =====
function animateCounters() {
    const stats = document.querySelectorAll('.stat-number');
    stats.forEach(stat => {
        if (!stat) return;
        const target = parseInt(stat.textContent.replace(/[^0-9]/g, ''));
        const suffix = stat.textContent.replace(/[0-9]/g, '');
        let current = 0;
        const increment = target / 50;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target.toLocaleString() + suffix;
                clearInterval(timer);
            } else {
                stat.textContent = Math.floor(current).toLocaleString() + suffix;
            }
        }, 30);
    });
}

// Trigger counter animation when hero section is in view
const heroSection = document.querySelector('.hero');
if (heroSection) {
    const heroObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters();
                heroObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });
    heroObserver.observe(heroSection);
}

// ===== Back to Top Button =====
const backToTopBtn = document.querySelector('.back-to-top');
if (backToTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add('visible');
        } else {
            backToTopBtn.classList.remove('visible');
        }
    });
    
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// ===== Footer Year =====
const footerYear = document.querySelector('.footer-year');
if (footerYear) {
    footerYear.textContent = new Date().getFullYear();
}

// ===== Image Lazy Loading =====
document.querySelectorAll('img').forEach(img => {
    img.loading = 'lazy';
});

// ===== Apply SVG Logo =====
document.querySelectorAll('.logo-icon, .footer-logo .logo-icon').forEach(el => {
    el.innerHTML = SVG_LOGO;
});

console.log('🌐 望宸教育官网已加载');
