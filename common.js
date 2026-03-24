/**
 * common.js — Shared utilities for all pages
 *
 * Handles:
 *   - Theme toggle (LIGHT is default; dark is optional via .dark class)
 *   - Navbar active link highlighting
 *   - Mobile hamburger menu
 *   - Shared UI helpers: showLoader / showError / showResult
 */

// ── Theme: Light is DEFAULT ───────────────────────────────────
// We add .dark class for dark mode, no class = light mode.
(function initTheme() {
  const saved = localStorage.getItem('theme');
  if (saved === 'dark') {
    document.body.classList.add('dark');
  }
})();

/** Toggle between light (default) and dark mode */
function toggleTheme() {
  const isDark = document.body.classList.toggle('dark');
  localStorage.setItem('theme', isDark ? 'dark' : 'light');
  updateThemeIcon();
}

function updateThemeIcon() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const isDark = document.body.classList.contains('dark');
  // In light mode show 🌙 (click to go dark); in dark show ☀️ (click to go light)
  btn.textContent = isDark ? '☀️' : '🌙';
  btn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
}

document.addEventListener('DOMContentLoaded', () => {
  // Set correct icon immediately on load
  updateThemeIcon();

  // ── Navbar active link ────────────────────────────────────
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      link.classList.add('active');
    }
  });

  // ── Mobile hamburger menu ─────────────────────────────────
  const navToggle = document.getElementById('navToggle');
  const navLinks  = document.getElementById('navLinks');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });

    // Close menu on link click
    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }
});

// ── Shared UI Helpers ─────────────────────────────────────────

/**
 * Show loading spinner; hides placeholder, result, and error.
 * @param {string} prefix - Element ID prefix (e.g. 'dog', 'joke')
 */
function showLoader(prefix) {
  hideAll(prefix);
  show(prefix + '-loader');
}

function hideLoader(prefix) {
  hide(prefix + '-loader');
}

/**
 * Show an on-screen error message.
 * @param {string} prefix - Element ID prefix
 * @param {string} message - Human-readable error text
 */
function showError(prefix, message) {
  hideLoader(prefix);
  hide(prefix + '-placeholder');
  const el = document.getElementById(prefix + '-error');
  if (el) {
    el.innerHTML = '⚠️ ' + message;
    el.classList.remove('hidden');
    // Re-trigger shake animation
    el.style.animation = 'none';
    requestAnimationFrame(() => { el.style.animation = ''; });
  }
}

/** Show the result element after a successful fetch. */
function showResult(prefix) {
  hideAll(prefix);
  show(prefix + '-result');
}

/** Hide all states for a given prefix */
function hideAll(prefix) {
  ['placeholder', 'loader', 'error', 'result'].forEach(s => hide(prefix + '-' + s));
}

function show(id) {
  const el = document.getElementById(id);
  if (el) el.classList.remove('hidden');
}

function hide(id) {
  const el = document.getElementById(id);
  if (el) el.classList.add('hidden');
}
