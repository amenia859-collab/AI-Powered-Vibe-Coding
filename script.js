// Plain JavaScript for the simple static landing page.
// Meant for beginners: no frameworks, just DOM APIs.

// Handle "View My Projects" button click to smoothly scroll to the projects section.
document.addEventListener('DOMContentLoaded', function () {
  var btn = document.getElementById('view-projects');
  var projects = document.getElementById('projects');

  if (btn && projects) {
    btn.addEventListener('click', function () {
      // Log action (like the original React console.log)
      console.log('View Projects clicked');

      // Smooth scroll to the projects section and set focus for accessibility
      projects.scrollIntoView({ behavior: 'smooth', block: 'start' });

      // After scroll, move keyboard focus (use a small delay to allow scroll)
      setTimeout(function () {
        projects.focus({ preventScroll: true });
      }, 600);
    });
  }

  // Simple script to set the current year in the footer
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});