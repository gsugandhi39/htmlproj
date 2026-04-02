// SquareUp — Mobile Nav Toggle

document.addEventListener('DOMContentLoaded', function () {

  console.log("NAV JS LOADED ✅");

  const navbar = document.querySelector('.navbar');
  const navLinks = document.querySelector('.nav-links');

  if (!navbar || !navLinks) {
    console.log("Navbar elements not found ❌");
    return;
  }

  // Create hamburger button
  const hamburger = document.createElement('button');
  hamburger.classList.add('hamburger');
  hamburger.setAttribute('aria-label', 'Toggle navigation');

  hamburger.innerHTML = `
    <span></span>
    <span></span>
    <span></span>
  `;

  // Insert hamburger before nav-links
  navbar.insertBefore(hamburger, navLinks);

  // Toggle menu
  hamburger.addEventListener('click', function (e) {
    e.stopPropagation();
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });

  // Close when clicking link
  navLinks.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });

  // Close when clicking outside
  document.addEventListener('click', function (e) {
    if (!navbar.contains(e.target)) {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    }
  });

});