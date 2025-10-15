// script.js for Study Computer Science in Tanzania website

// Smooth scrolling for navigation links
document.querySelectorAll('nav a[href^="#"]').forEach(link => {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').substring(1);
    const targetSection = document.getElementById(targetId);
    if (targetSection) {
      e.preventDefault();
      window.scrollTo({
        top: targetSection.offsetTop - 60,
        behavior: 'smooth'
      });
      // Close nav menu if open on mobile
      if (window.innerWidth <= 600) {
        document.querySelector('.nav-links').classList.remove('open');
      }
    }
  });
});

// Mobile nav toggle functionality
const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggle && navLinks) {
  navToggle.addEventListener('click', function() {
    navLinks.classList.toggle('open');
  });

  // Close menu when clicking outside nav on mobile
  document.addEventListener('click', function(e) {
    if (!navLinks.contains(e.target) && !navToggle.contains(e.target)) {
      navLinks.classList.remove('open');
    }
  });
}

// Animate CTA button on hover (bounce effect)
const ctaBtn = document.querySelector('.cta-btn');
if (ctaBtn) {
  ctaBtn.addEventListener('mouseenter', function() {
    this.style.animation = 'ctaBounce 0.5s';
  });
  ctaBtn.addEventListener('touchstart', function() {
    this.style.animation = 'ctaBounce 0.5s';
  });
  ctaBtn.addEventListener('mouseleave', function() {
    this.style.animation = '';
  });
  ctaBtn.addEventListener('touchend', function() {
    this.style.animation = '';
  });
}

// Add bounce keyframes to the page
const bounceStyle = document.createElement('style');
bounceStyle.innerHTML = `
@keyframes ctaBounce {
  0%   { transform: scale(1); }
  30%  { transform: scale(1.15); }
  50%  { transform: scale(0.95); }
  70%  { transform: scale(1.08); }
  100% { transform: scale(1); }
}
`;
document.head.appendChild(bounceStyle);

// Pop-up message on contact form submit
function showPopup(message) {
  // Create overlay
  const overlay = document.createElement('div');
  overlay.style.position = 'fixed';
  overlay.style.top = 0;
  overlay.style.left = 0;
  overlay.style.width = '100vw';
  overlay.style.height = '100vh';
  overlay.style.backgroundColor = 'rgba(30,136,229,0.2)';
  overlay.style.display = 'flex';
  overlay.style.alignItems = 'center';
  overlay.style.justifyContent = 'center';
  overlay.style.zIndex = 1000;

  // Create pop-up box
  const popup = document.createElement('div');
  popup.style.background = '#fff';
  popup.style.padding = '2rem 2.5rem';
  popup.style.borderRadius = '1rem';
  popup.style.boxShadow = '0 8px 32px rgba(30,136,229,0.18)';
  popup.style.textAlign = 'center';
  popup.style.fontSize = '1.2rem';
  popup.innerHTML = `<p>${message}</p>
    <button style="margin-top:1rem;padding:0.8rem 2rem;background:#1e88e5;color:#fff;border:none;border-radius:0.5rem;font-size:1rem;cursor:pointer;">OK</button>`;

  overlay.appendChild(popup);
  document.body.appendChild(overlay);

  popup.querySelector('button').onclick = () => {
    document.body.removeChild(overlay);
  };
}

// Example: Attach to a contact form
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    showPopup("Thank you for reaching out! We'll get back to you soon.");
    contactForm.reset();
  });
}