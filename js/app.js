/* EmPATH Community — Platform JS */

// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function () {
  var menuBtn = document.getElementById('mobileMenuBtn');
  var navLinks = document.getElementById('navLinks');

  if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', function () {
      navLinks.classList.toggle('open');
    });
  }

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var item = btn.closest('.faq-item');
      var isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(function (openItem) {
        openItem.classList.remove('open');
      });
      if (!isOpen) item.classList.add('open');
    });
  });

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Close modal on backdrop click
  document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) {
        overlay.classList.remove('active');
      }
    });
  });

  // Close modal on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal-overlay.active').forEach(function (overlay) {
        overlay.classList.remove('active');
      });
    }
  });

  // Category list active state toggle
  document.querySelectorAll('.category-list li a').forEach(function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      link.closest('.category-list').querySelectorAll('a').forEach(function (a) {
        a.classList.remove('active');
      });
      link.classList.add('active');
    });
  });

  // Header scroll effect
  var header = document.querySelector('.site-header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 20) {
        header.style.boxShadow = '0 2px 12px rgba(0,0,0,0.08)';
      } else {
        header.style.boxShadow = 'none';
      }
    });
  }
});

// Modal management
function openModal(type) {
  closeAllModals();
  var id = type + 'Modal';
  var modal = document.getElementById(id);
  if (modal) modal.classList.add('active');
}

function closeModal(type) {
  var id = type + 'Modal';
  var modal = document.getElementById(id);
  if (modal) modal.classList.remove('active');
}

function closeAllModals() {
  document.querySelectorAll('.modal-overlay').forEach(function (overlay) {
    overlay.classList.remove('active');
  });
}

// Form handlers (placeholder — connect to backend/Stripe)
function handleSignup(e) {
  e.preventDefault();
  var name = document.getElementById('fullName').value;
  alert('Welcome to EmPATH Community, ' + name + '! In production this would redirect to Stripe Checkout for payment.');
}

function handleLogin(e) {
  e.preventDefault();
  alert('Login functionality will connect to your authentication provider.');
}
