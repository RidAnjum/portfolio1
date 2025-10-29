// Mobile menu functionality - FIXED
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const body = document.body;

// Toggle mobile menu
hamburger?.addEventListener('click', (e) => {
  e.stopPropagation();
  const isOpen = navLinks.classList.contains('active');
  
  if (isOpen) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
});

// Open mobile menu
function openMobileMenu() {
  navLinks.classList.add('active');
  body.classList.add('nav-open');
  hamburger.setAttribute('aria-expanded', 'true');
  
  // Add click outside listener
  document.addEventListener('click', handleClickOutside);
  document.addEventListener('keydown', handleEscapeKey);
}

// Close mobile menu
function closeMobileMenu() {
  navLinks.classList.remove('active');
  body.classList.remove('nav-open');
  hamburger.setAttribute('aria-expanded', 'false');
  
  // Remove event listeners
  document.removeEventListener('click', handleClickOutside);
  document.removeEventListener('keydown', handleEscapeKey);
}

// Handle click outside menu
function handleClickOutside(e) {
  if (!navLinks.contains(e.target) && !hamburger.contains(e.target)) {
    closeMobileMenu();
  }
}

// Handle escape key
function handleEscapeKey(e) {
  if (e.key === 'Escape') {
    closeMobileMenu();
  }
}

// Close menu when clicking on nav links
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    if (window.innerWidth <= 980) {
      closeMobileMenu();
    }
  });
});

// Smooth scrolling for navigation links
document.querySelectorAll('.nav-link').forEach(a => {
  a.addEventListener('click', e => {
    e.preventDefault();
    const href = a.getAttribute('href');
    const el = document.querySelector(href);
    if (!el) return;
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

// Section observer for active navigation
const sections = document.querySelectorAll('main section[id]');
const navLinksAll = document.querySelectorAll('.nav-link');

const observerOptions = { root: null, rootMargin: '0px 0px -35% 0px', threshold: 0 };

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute('id');
    const link = document.querySelector('.nav-link[href="#' + id + '"]');
    if (entry.isIntersecting) {
      navLinksAll.forEach(n => n.classList.remove('active'));
      if (link) link.classList.add('active');
    }
  });
}, observerOptions);

sections.forEach(s => observer.observe(s));

// Prefer reduced motion settings
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  document.documentElement.style.scrollBehavior = 'auto';
}

// Form submission handling
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    
    // Show loading state
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    try {
      const formData = new FormData(contactForm);
      
      // Replace with your actual Formspree endpoint
      const response = await fetch(contactForm.action, {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        // Success message
        submitButton.textContent = 'Message Sent!';
        contactForm.reset();
        
        // Reset button after 3 seconds
        setTimeout(() => {
          submitButton.textContent = originalText;
          submitButton.disabled = false;
        }, 3000);
      } else {
        throw new Error('Form submission failed');
      }
    } catch (error) {
      // Error message
      submitButton.textContent = 'Error - Try Again';
      
      // Reset button after 3 seconds
      setTimeout(() => {
        submitButton.textContent = originalText;
        submitButton.disabled = false;
      }, 3000);
    }
  });
}

// Close menu on window resize if it becomes desktop size
window.addEventListener('resize', () => {
  if (window.innerWidth > 980 && body.classList.contains('nav-open')) {
    closeMobileMenu();
  }
});