// ===== HAMBURGER MENU FUNCTIONALITY =====
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".navigation-links");

hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  navLinks.classList.toggle("active");
});

// Close menu when clicking a nav link
document.querySelectorAll(".navigation-link").forEach((link) => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    navLinks.classList.remove("active");
  });
});

// ===== FAKE CONTACT FORM SUBMISSION =====
const contactForm = document.querySelector('.contact-form');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you! Your message has been sent successfully.');
  contactForm.reset();
});
