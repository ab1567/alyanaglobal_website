// JavaScript for Alyana Global landing page
// Handles smooth scrolling when clicking the arrow in the hero section.

document.addEventListener('DOMContentLoaded', () => {
  const scrollDown = document.querySelector('.scroll-down');
  if (scrollDown) {
    scrollDown.addEventListener('click', () => {
      const servicesSection = document.getElementById('services');
      if (servicesSection) {
        servicesSection.scrollIntoView({ behavior: 'smooth' });
      }
    });
  }
});