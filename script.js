/* ===========================
   EKTA Beauty Parlor & Academy
   JavaScript – App Logic
   =========================== */

// ============ State ============
let isSignedIn = false;
let currentUser = null;

// ============ DOM Elements ============
const authOverlay = document.getElementById('authOverlay');
const signInForm = document.getElementById('signInForm');
const signUpForm = document.getElementById('signUpForm');
const authClose = document.getElementById('authClose');
const navAuthBtn = document.getElementById('navAuthBtn');
const bookingOverlay = document.getElementById('bookingOverlay');
const enrollOverlay = document.getElementById('enrollOverlay');
const navbar = document.getElementById('navbar');
const navLinks = document.getElementById('navLinks');
const hamburger = document.getElementById('hamburger');
const toastContainer = document.getElementById('toastContainer');
const heroParticles = document.getElementById('heroParticles');

// ============ Initialization ============
document.addEventListener('DOMContentLoaded', () => {
    checkExistingSession();
    initScrollEffects();
    initParticles();
    animateCounters();
    initRevealAnimations();
    setMinDate();
});

// ============ Toast Notifications ============
function showToast(message, type = 'success') {
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    toast.innerHTML = `<span class="toast-icon">${icon}</span><span>${message}</span>`;
    toastContainer.appendChild(toast);
    setTimeout(() => {
        toast.remove();
    }, 4000);
}

// ============ Authentication ============
function openAuthModal() {
    if (isSignedIn) {
        handleSignOut();
        return;
    }
    authOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeAuthModal() {
    authOverlay.classList.remove('show');
    document.body.style.overflow = '';
}

authClose.addEventListener('click', closeAuthModal);
authOverlay.addEventListener('click', (e) => {
    if (e.target === authOverlay) closeAuthModal();
});

function showSignUp() {
    signInForm.classList.add('hidden');
    signUpForm.classList.remove('hidden');
}

function showSignIn() {
    signUpForm.classList.add('hidden');
    signInForm.classList.remove('hidden');
}

function handleSignIn(e) {
    e.preventDefault();
    const email = document.getElementById('signInEmail').value;
    const password = document.getElementById('signInPassword').value;

    // Check if user exists in localStorage
    const users = JSON.parse(localStorage.getItem('ekta_users') || '[]');
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        isSignedIn = true;
        currentUser = user;
        localStorage.setItem('ekta_currentUser', JSON.stringify(user));
        updateAuthUI();
        closeAuthModal();
        showToast(`Welcome back, ${user.name}! 🌸`);
        e.target.reset();
    } else {
        showToast('Invalid email or password. Please try again.', 'error');
    }
}

function handleSignUp(e) {
    e.preventDefault();
    const name = document.getElementById('signUpName').value;
    const email = document.getElementById('signUpEmail').value;
    const phone = document.getElementById('signUpPhone').value;
    const password = document.getElementById('signUpPassword').value;

    // Save to localStorage
    const users = JSON.parse(localStorage.getItem('ekta_users') || '[]');
    if (users.find(u => u.email === email)) {
        showToast('An account with this email already exists.', 'error');
        return;
    }

    const newUser = { name, email, phone, password };
    users.push(newUser);
    localStorage.setItem('ekta_users', JSON.stringify(users));

    isSignedIn = true;
    currentUser = newUser;
    localStorage.setItem('ekta_currentUser', JSON.stringify(newUser));
    updateAuthUI();
    closeAuthModal();
    showToast(`Welcome to EKTA, ${name}! Your account has been created. 🎉`);
    e.target.reset();
}

function handleSignOut() {
    isSignedIn = false;
    currentUser = null;
    localStorage.removeItem('ekta_currentUser');
    updateAuthUI();
    showToast('You have been signed out. See you soon! 👋');
}

function checkExistingSession() {
    const saved = localStorage.getItem('ekta_currentUser');
    if (saved) {
        currentUser = JSON.parse(saved);
        isSignedIn = true;
        updateAuthUI();
    }
}

function updateAuthUI() {
    if (isSignedIn) {
        navAuthBtn.textContent = 'Sign Out';
        navAuthBtn.classList.remove('btn-outline');
        navAuthBtn.classList.add('btn-primary');
    } else {
        navAuthBtn.textContent = 'Sign In';
        navAuthBtn.classList.add('btn-outline');
        navAuthBtn.classList.remove('btn-primary');
    }
}

function requireAuth(e, targetSection) {
    if (!isSignedIn) {
        e.preventDefault();
        openAuthModal();
        showToast('Please sign in to access this feature.', 'error');
    }
}

// ============ Booking ============
function openBookingModal(packageName) {
    if (!isSignedIn) {
        openAuthModal();
        showToast('Please sign in to book an appointment.', 'error');
        return;
    }
    document.getElementById('bookingPackageName').textContent = packageName;
    bookingOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    bookingOverlay.classList.remove('show');
    document.body.style.overflow = '';
}

bookingOverlay.addEventListener('click', (e) => {
    if (e.target === bookingOverlay) closeBookingModal();
});

function handleBooking(e) {
    e.preventDefault();
    const packageName = document.getElementById('bookingPackageName').textContent;
    const date = document.getElementById('bookingDate').value;
    const time = document.getElementById('bookingTime').value;

    // Save booking
    const bookings = JSON.parse(localStorage.getItem('ekta_bookings') || '[]');
    bookings.push({
        user: currentUser.email,
        package: packageName,
        date,
        time,
        createdAt: new Date().toISOString()
    });
    localStorage.setItem('ekta_bookings', JSON.stringify(bookings));

    closeBookingModal();
    showToast(`Appointment booked for ${packageName} on ${date} at ${time}! 💖`);
    e.target.reset();
}

// ============ Course Enrollment ============
function openEnrollModal() {
    if (!isSignedIn) {
        openAuthModal();
        showToast('Please sign in to enroll in a course.', 'error');
        return;
    }
    enrollOverlay.classList.add('show');
    document.body.style.overflow = 'hidden';
}

function closeEnrollModal() {
    enrollOverlay.classList.remove('show');
    document.body.style.overflow = '';
}

enrollOverlay.addEventListener('click', (e) => {
    if (e.target === enrollOverlay) closeEnrollModal();
});

function handleEnroll(e) {
    e.preventDefault();
    const qualification = document.getElementById('enrollQualification').value;

    // Save enrollment
    const enrollments = JSON.parse(localStorage.getItem('ekta_enrollments') || '[]');
    enrollments.push({
        user: currentUser.email,
        course: 'Professional Makeup & Beauty Training',
        qualification,
        createdAt: new Date().toISOString()
    });
    localStorage.setItem('ekta_enrollments', JSON.stringify(enrollments));

    closeEnrollModal();
    showToast('Enrollment submitted successfully! We\'ll contact you soon. 🎓');
    e.target.reset();
}

// ============ Contact Form ============
function handleContact(e) {
    e.preventDefault();
    const name = document.getElementById('contactName').value;
    showToast(`Thank you, ${name}! We'll get back to you shortly. 💌`);
    e.target.reset();
}

// ============ Navigation ============
function toggleMobileMenu() {
    navLinks.classList.toggle('open');
    hamburger.classList.toggle('open');
    document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
}

// Close mobile menu on link click
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
        document.body.style.overflow = '';
    });
});

// Active nav link on scroll
function updateActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');
        const link = document.querySelector(`.nav-link[href="#${id}"]`);
        if (link) {
            if (scrollY >= top && scrollY < top + height) {
                document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
                link.classList.add('active');
            }
        }
    });
}

// ============ Scroll Effects ============
function initScrollEffects() {
    window.addEventListener('scroll', () => {
        // Navbar scroll effect
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        updateActiveNav();
    });
}

// ============ Particles ============
function initParticles() {
    const colors = [
        'rgba(244, 114, 163, 0.3)',
        'rgba(255, 255, 255, 0.5)',
        'rgba(251, 200, 223, 0.4)',
        'rgba(220, 36, 98, 0.15)'
    ];

    for (let i = 0; i < 20; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        const size = Math.random() * 12 + 4;
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            left: ${Math.random() * 100}%;
            top: ${Math.random() * 100 + 50}%;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            animation-duration: ${Math.random() * 8 + 6}s;
            animation-delay: ${Math.random() * 5}s;
        `;
        heroParticles.appendChild(particle);
    }
}

// ============ Counter Animation ============
function animateCounters() {
    const counters = document.querySelectorAll('.stat-number');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.getAttribute('data-target'));
                let current = 0;
                const increment = target / 60;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= target) {
                        entry.target.textContent = target;
                        clearInterval(timer);
                    } else {
                        entry.target.textContent = Math.floor(current);
                    }
                }, 30);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

// ============ Reveal on Scroll ============
function initRevealAnimations() {
    const revealElements = document.querySelectorAll(
        '.service-card, .testimonial-card, .about-feature, .contact-info-card, .academy-feature-item'
    );

    revealElements.forEach(el => el.classList.add('reveal'));

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.add('visible');
                }, index * 80);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => observer.observe(el));
}

// ============ Set Min Date ============
function setMinDate() {
    const today = new Date().toISOString().split('T')[0];
    const dateInputs = document.querySelectorAll('input[type="date"]');
    dateInputs.forEach(input => {
        input.setAttribute('min', today);
    });
}
