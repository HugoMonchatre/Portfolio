// ---- THEME ----

function initTheme() {
  var saved = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', saved);
}

function toggleTheme() {
  var root = document.documentElement;
  var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
}

// ---- SCROLL ----

function scrollToSection(selector) {
  document.querySelector(selector).scrollIntoView({ behavior: 'smooth' });
}

// ---- SCROLL TOP ----

function initScrollTop() {
  var btn = document.getElementById('scroll-top');

  window.addEventListener('scroll', function () {
    btn.classList.toggle('visible', window.scrollY > 300);
  });

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ---- INIT ----

document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('theme-toggle').addEventListener('click', toggleTheme);

  document.getElementById('btn-projets').addEventListener('click', function () {
    scrollToSection('#projets');
  });

  document.getElementById('btn-contact').addEventListener('click', function () {
    scrollToSection('#about');
  });

  initScrollTop();
});
