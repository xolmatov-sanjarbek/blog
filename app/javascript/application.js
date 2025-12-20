// Configure your import map in config/importmap.rb. Read more: https://github.com/rails/importmap-rails
import "@hotwired/turbo-rails";
import "controllers";
import 'flowbite';
import "dark_mode";

import "trix"
import "@rails/actiontext"
document.addEventListener('turbo:load', clearForms);
document.addEventListener('turbo:render', clearForms);

// For regular page loads
document.addEventListener('DOMContentLoaded', clearForms);

function clearForms() {
  // Clear all forms on the page
  document.querySelectorAll('form').forEach(form => {
    form.reset();
    
    // Specifically clear file inputs
    form.querySelectorAll('input[type="file"]').forEach(input => {
      input.value = '';
    });
    
    // Clear text inputs and textareas
    form.querySelectorAll('input[type="text"], textarea').forEach(input => {
      input.value = '';
    });
  });
}
// Function to initialize theme toggle
function initThemeToggle() {
  var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
  var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');
  var themeToggleBtn = document.getElementById('theme-toggle');

  // Check if elements exist
  if (!themeToggleBtn || !themeToggleDarkIcon || !themeToggleLightIcon) {
    return;
  }

  // Set initial icon visibility based on saved theme
  if (localStorage.getItem('color-theme') === 'dark' || (!('color-theme' in localStorage) && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
    themeToggleLightIcon.classList.remove('hidden');
    themeToggleDarkIcon.classList.add('hidden');
  } else {
    themeToggleDarkIcon.classList.remove('hidden');
    themeToggleLightIcon.classList.add('hidden');
  }
}

// Function to handle theme toggle click
function handleThemeToggle() {
  var themeToggleDarkIcon = document.getElementById('theme-toggle-dark-icon');
  var themeToggleLightIcon = document.getElementById('theme-toggle-light-icon');
  
  // Toggle icons
  themeToggleDarkIcon.classList.toggle('hidden');
  themeToggleLightIcon.classList.toggle('hidden');

  // Toggle theme
  if (localStorage.getItem('color-theme')) {
    if (localStorage.getItem('color-theme') === 'light') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('color-theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('color-theme', 'light');
    }
  } else {
    if (document.documentElement.classList.contains('dark')) {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('color-theme', 'light');
    } else {
      document.documentElement.classList.add('dark');
      localStorage.setItem('color-theme', 'dark');
    }
  }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
  initThemeToggle();
  
  var themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', handleThemeToggle);
  }
});

// Initialize on Turbo navigation
document.addEventListener('turbo:load', function() {
  initThemeToggle();
  
  var themeToggleBtn = document.getElementById('theme-toggle');
  if (themeToggleBtn) {
    // Remove old listener if exists, add new one
    themeToggleBtn.removeEventListener('click', handleThemeToggle);
    themeToggleBtn.addEventListener('click', handleThemeToggle);
  }
});

document.addEventListener('click', function(e) {
  // Stop propagation for author links
  if (e.target.closest('a')) return;
  
  // Navigate card when clicking anywhere else on it
  const card = e.target.closest('[data-post-url]');
  if (card) {
    window.location.href = card.dataset.postUrl;
  }
});

