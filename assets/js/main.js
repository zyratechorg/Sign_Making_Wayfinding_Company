/**
 * Signova Studio - Main JS Coordinator
 */

document.addEventListener('DOMContentLoaded', () => {
  // Initialize Managers
  initThemeManager();
  initRTLManager();
  initStickyHeader();
  initBackToTop();
  initPasswordToggles();
  initFormValidation();
  initBeforeAfterSlider();
  initPortfolioFilter();
  initSkeletonLoaders();
  initScrollProgress();
  initScrollReveal();
  initActiveNav();
});

/**
 * 1. Theme Manager (Light / Dark Mode)
 */
function initThemeManager() {
  const themeToggles = document.querySelectorAll('.theme-toggle');
  const savedTheme = localStorage.getItem('theme') || 'light';

  // Apply initially
  applyTheme(savedTheme);

  themeToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      applyTheme(newTheme);
    });
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);

  // Update theme icons across page
  const themeIcons = document.querySelectorAll('.theme-toggle i');
  themeIcons.forEach(icon => {
    if (theme === 'dark') {
      icon.className = 'bi bi-sun-fill';
    } else {
      icon.className = 'bi bi-moon-fill';
    }
  });
}

/**
 * 2. RTL (Right-to-Left) Manager
 */
function initRTLManager() {
  const rtlToggles = document.querySelectorAll('.rtl-toggle');
  const savedDir = localStorage.getItem('direction') || 'ltr';

  // Apply initially
  applyRTL(savedDir);

  rtlToggles.forEach(toggle => {
    toggle.addEventListener('click', (e) => {
      e.preventDefault();
      const currentDir = document.documentElement.getAttribute('dir') || 'ltr';
      const newDir = currentDir === 'rtl' ? 'ltr' : 'rtl';
      applyRTL(newDir);
    });
  });
}

function applyRTL(dir) {
  document.documentElement.setAttribute('dir', dir);
  localStorage.setItem('direction', dir);

  // Find Bootstrap stylesheet link
  const bootstrapLink = document.getElementById('bootstrap-style');
  if (bootstrapLink) {
    if (dir === 'rtl') {
      bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.rtl.min.css';
    } else {
      bootstrapLink.href = 'https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css';
    }
  }

  // Update button/link content
  const rtlToggles = document.querySelectorAll('.rtl-toggle');
  rtlToggles.forEach(toggle => {
    toggle.textContent = dir === 'rtl' ? 'LTR' : 'RTL';
  });
}

/**
 * 3. Sticky Header
 */
function initStickyHeader() {
  const navbar = document.querySelector('.navbar-custom');
  if (!navbar) return;

  const handleScroll = () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Check initially
}

/**
 * 4. Back-To-Top Button
 */
function initBackToTop() {
  const backToTopBtn = document.querySelector('.back-to-top');
  if (!backToTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

/**
 * 5. Password Visibility Toggles
 */
function initPasswordToggles() {
  const toggleButtons = document.querySelectorAll('.password-toggle-btn');
  
  toggleButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const input = btn.parentElement.querySelector('input');
      const icon = btn.querySelector('i');
      
      if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'bi bi-eye-slash-fill';
      } else {
        input.type = 'password';
        icon.className = 'bi bi-eye-fill';
      }
    });
  });
}

/**
 * 6. Form Validation
 */
function initFormValidation() {
  const forms = document.querySelectorAll('.validated-form');

  forms.forEach(form => {
    form.addEventListener('submit', (e) => {
      let isValid = true;
      const inputs = form.querySelectorAll('.form-control-premium, select');

      inputs.forEach(input => {
        const group = input.closest('.form-group-premium');
        if (!group) return;

        // Reset state
        group.classList.remove('is-invalid');

        // Validation checks
        if (input.hasAttribute('required') && !input.value.trim()) {
          isValid = false;
          group.classList.add('is-invalid');
        } else if (input.type === 'email' && input.value.trim()) {
          const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
          if (!emailPattern.test(input.value.trim())) {
            isValid = false;
            group.classList.add('is-invalid');
          }
        } else if (input.id === 'confirmPassword' || input.id === 'confirm-password') {
          const pwd = form.querySelector('[type="password"]:not([id*="confirm"])');
          if (pwd && pwd.value !== input.value) {
            isValid = false;
            group.classList.add('is-invalid');
          }
        }
      });

      if (!isValid) {
        e.preventDefault();
        e.stopPropagation();
      } else {
        // Form is valid - display success UI indicator (since it's a frontend template)
        e.preventDefault();
        const successModalElement = document.getElementById('successModal');
        if (successModalElement) {
          const bootstrapModal = new bootstrap.Modal(successModalElement);
          bootstrapModal.show();
          form.reset();
        } else {
          alert('Form submitted successfully!');
          form.reset();
        }
      }
    });
  });
}

/**
 * 7. Before/After Image Comparison Slider
 */
function initBeforeAfterSlider() {
  const slider = document.querySelector('.slider-container');
  if (!slider) return;

  const afterImage = slider.querySelector('.slider-after');
  const handle = slider.querySelector('.slider-handle');

  const moveSlider = (x) => {
    const rect = slider.getBoundingClientRect();
    let position = ((x - rect.left) / rect.width) * 100;

    // Boundary conditions
    if (position < 0) position = 0;
    if (position > 100) position = 100;

    // Apply styles (swap positioning in RTL)
    const isRtl = document.documentElement.getAttribute('dir') === 'rtl';
    if (isRtl) {
      afterImage.style.width = `${100 - position}%`;
      handle.style.right = `${100 - position}%`;
    } else {
      afterImage.style.width = `${position}%`;
      handle.style.left = `${position}%`;
    }
  };

  const onMouseMove = (e) => {
    moveSlider(e.clientX);
  };

  const onTouchMove = (e) => {
    if (e.touches.length > 0) {
      moveSlider(e.touches[0].clientX);
    }
  };

  slider.addEventListener('mousedown', (e) => {
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    moveSlider(e.clientX);
  });

  slider.addEventListener('touchstart', (e) => {
    window.addEventListener('touchmove', onTouchMove);
    window.addEventListener('touchend', onTouchEnd);
    if (e.touches.length > 0) {
      moveSlider(e.touches[0].clientX);
    }
  });

  const onMouseUp = () => {
    window.removeEventListener('mousemove', onMouseMove);
    window.removeEventListener('mouseup', onMouseUp);
  };

  const onTouchEnd = () => {
    window.removeEventListener('touchmove', onTouchMove);
    window.removeEventListener('touchend', onTouchEnd);
  };
}

/**
 * 8. Portfolio Filters
 */
function initPortfolioFilter() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const portfolioItems = document.querySelectorAll('.portfolio-item-col');
  if (filterBtns.length === 0) return;

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active class
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      portfolioItems.forEach(item => {
        const categories = item.getAttribute('data-category').split(' ');
        
        if (filterValue === 'all' || categories.includes(filterValue)) {
          item.style.display = 'block';
          // Trigger a slight animation entry
          item.style.opacity = '0';
          setTimeout(() => {
            item.style.opacity = '1';
            item.style.transition = 'opacity 0.4s ease';
          }, 50);
        } else {
          item.style.display = 'none';
        }
      });
    });
  });
}

/**
 * 9. Skeleton Loading Transitions
 */
function initSkeletonLoaders() {
  const skeletons = document.querySelectorAll('.skeleton-wrapper');
  if (skeletons.length === 0) return;

  // Simulate premium asynchronous load delay
  setTimeout(() => {
    skeletons.forEach(wrapper => {
      const realContent = wrapper.querySelector('.skeleton-content-real');
      const skeletonUI = wrapper.querySelectorAll('.skeleton');

      if (realContent) {
        realContent.classList.remove('d-none');
        realContent.style.opacity = '0';
        realContent.style.transition = 'opacity 0.5s ease';
        
        skeletonUI.forEach(s => s.classList.add('d-none'));
        
        setTimeout(() => {
          realContent.style.opacity = '1';
        }, 50);
      }
    });
  }, 800); // Sleek loading duration
}

/**
 * 10. Reading Scroll Progress Indicator
 */
function initScrollProgress() {
  const progressBar = document.querySelector('.scroll-progress-bar');
  if (!progressBar) return;

  window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    progressBar.style.width = `${scrolled}%`;
  });
}

/**
 * 11. Intersection Observer Scroll Reveal Trigger
 */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.reveal-on-scroll, .reveal-scale, .reveal-fade');
  if (revealElements.length === 0) return;

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        // Unobserve once revealed for performance
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px' // Trigger slightly before entering viewport center
  });

  revealElements.forEach(el => {
    revealObserver.observe(el);
  });
}

/**
 * 12. Active Nav Link Highlighter
 */
function initActiveNav() {
  const currentPath = window.location.pathname;
  const currentFile = currentPath.split('/').pop() || 'home-1.html';

  // Remove existing active classes
  document.querySelectorAll('.nav-link-custom, .dropdown-item').forEach(link => {
    link.classList.remove('active');
  });

  // Add active class to matching links
  const links = document.querySelectorAll('.nav-link-custom, .dropdown-item');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (href && href === currentFile) {
      link.classList.add('active');
      
      // If inside a dropdown, highlight the parent dropdown toggle
      const dropdownMenu = link.closest('.dropdown-menu');
      if (dropdownMenu) {
        const dropdownToggle = dropdownMenu.previousElementSibling;
        if (dropdownToggle && dropdownToggle.classList.contains('dropdown-toggle')) {
          dropdownToggle.classList.add('active');
        }
      }
    }
  });
}
