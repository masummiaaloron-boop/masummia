/* ============================================================
   MASUM MIA – Portfolio | script.js
   Premium Vanilla JavaScript with smooth animations, scroll progress,
   typing effects, statistics counters, project filters, and forms.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  // ============================================================
  // 1. Loading Screen Handler
  // ============================================================
  const loader = document.getElementById('loader');
  const body = document.body;

  // Add loading class to disable scroll initially
  body.classList.add('loading');

  window.addEventListener('load', () => {
    // Small buffer for premium smooth fade-out
    setTimeout(() => {
      if (loader) {
        loader.classList.add('hidden');
      }
      body.classList.remove('loading');
      
      // Initialize animations on scroll once loaded
      initScrollAnimations();
    }, 1800);
  });

  // Fallback in case load event takes too long
  setTimeout(() => {
    if (loader && !loader.classList.contains('hidden')) {
      loader.classList.add('hidden');
      body.classList.remove('loading');
      initScrollAnimations();
    }
  }, 4000);


  // ============================================================
  // 2. Sticky & Glassmorphism Header
  // ============================================================
  const header = document.getElementById('header');
  const scrollProgress = document.getElementById('scrollProgress');

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // Header Glassmorphism class toggle
    if (scrollTop > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    // Scroll Progress bar
    if (scrollProgress && docHeight > 0) {
      const scrollPct = (scrollTop / docHeight) * 100;
      scrollProgress.style.width = `${scrollPct}%`;
    }

    // Back to top visibility
    if (backTopBtn) {
      if (scrollTop > 600) {
        backTopBtn.classList.add('visible');
      } else {
        backTopBtn.classList.remove('visible');
      }
    }
  };

  window.addEventListener('scroll', handleScroll, { passive: true });


  // ============================================================
  // 3. Hamburger Menu & Mobile Overlay
  // ============================================================
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav__link');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.contains('open');
      hamburger.classList.toggle('open');
      hamburger.setAttribute('aria-expanded', !isOpen);
      navMenu.classList.toggle('nav__menu--mobile-open');
      
      // Toggle scroll lock on body
      if (!isOpen) {
        body.style.overflow = 'hidden';
      } else {
        body.style.overflow = '';
      }
    });

    // Close mobile menu on clicking links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
        navMenu.classList.remove('nav__menu--mobile-open');
        body.style.overflow = '';
      });
    });
  }


  // ============================================================
  // 4. Typing Effect (Hero Section)
  // ============================================================
  const typingTextEl = document.getElementById('typingText');
  const roles = ["Frontend Developer", "Web Designer", "WordPress Expert"];
  let roleIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  const typeEffect = () => {
    if (!typingTextEl) return;
    
    const currentRole = roles[roleIdx];
    
    if (isDeleting) {
      typingTextEl.textContent = currentRole.substring(0, charIdx - 1);
      charIdx--;
      typingSpeed = 50; // faster delete
    } else {
      typingTextEl.textContent = currentRole.substring(0, charIdx + 1);
      charIdx++;
      typingSpeed = 100; // standard typing
    }

    // If completely typed
    if (!isDeleting && charIdx === currentRole.length) {
      isDeleting = true;
      typingSpeed = 1500; // Pause at end of word
    } 
    // If completely deleted
    else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx = (roleIdx + 1) % roles.length;
      typingSpeed = 500; // Pause before starting next word
    }

    setTimeout(typeEffect, typingSpeed);
  };

  // Start Typing Effect
  setTimeout(typeEffect, 1000);


  // ============================================================
  // 5. Active Link Highlight on Scroll
  // ============================================================
  const sections = document.querySelectorAll('section[id], header[id]');
  
  const activeLinkOnScroll = () => {
    const scrollY = window.scrollY;

    sections.forEach(current => {
      const sectionHeight = current.offsetHeight;
      const sectionTop = current.offsetTop - 120;
      const sectionId = current.getAttribute('id');
      const targetNavLink = document.querySelector(`.nav__menu a[href*=${sectionId}]`);

      if (targetNavLink) {
        if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
          targetNavLink.classList.add('active');
        } else {
          targetNavLink.classList.remove('active');
        }
      }
    });
  };

  window.addEventListener('scroll', activeLinkOnScroll, { passive: true });


  // ============================================================
  // 6. Reveal-on-Scroll (Intersection Observer)
  // ============================================================
  const initScrollAnimations = () => {
    const animElements = document.querySelectorAll('[data-animate]');
    
    const observerOptions = {
      root: null,
      rootMargin: '0px',
      threshold: 0.15
    };

    const animObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          
          // Apply custom animation delay if specified
          const delay = el.getAttribute('data-delay');
          if (delay) {
            el.style.transitionDelay = `${delay}ms`;
          }
          
          el.classList.add('animated');
          observer.unobserve(el); // Animate only once
        }
      });
    }, observerOptions);

    animElements.forEach(el => animObserver.observe(el));
  };


  // ============================================================
  // 7. Statistics Animated Counters
  // ============================================================
  const counters = document.querySelectorAll('.counter');
  
  const animateCounters = () => {
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute('data-target'), 10);
      const duration = 2000; // 2 seconds
      const stepTime = Math.max(Math.floor(duration / target), 15);
      let currentNum = 0;

      const timer = setInterval(() => {
        currentNum += Math.ceil(target / (duration / stepTime));
        if (currentNum >= target) {
          counter.textContent = target;
          clearInterval(timer);
        } else {
          counter.textContent = currentNum;
        }
      }, stepTime);
    });
  };

  // Observe counters to trigger when visible
  const statsSection = document.querySelector('.stats__row');
  const statsSectionAlt = document.querySelector('.statistics__grid');

  const counterObserverOptions = {
    root: null,
    threshold: 0.3
  };

  const counterObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounters();
        observer.disconnect(); // Trigger once only
      }
    });
  }, counterObserverOptions);

  if (statsSection) counterObserver.observe(statsSection);
  else if (statsSectionAlt) counterObserver.observe(statsSectionAlt);


  // ============================================================
  // 8. Dynamic Skill Progress Bar Fill
  // ============================================================
  const skillBars = document.querySelectorAll('.skill__bar');

  const skillObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const fill = bar.querySelector('.skill__bar-fill');
        const percentage = bar.getAttribute('data-pct');
        if (fill) {
          fill.style.width = `${percentage}%`;
        }
        observer.unobserve(bar);
      }
    });
  }, { threshold: 0.2 });

  skillBars.forEach(bar => skillObserver.observe(bar));


  // ============================================================
  // 9. Portfolio Filter Logic
  // ============================================================
  const filterBtns = document.querySelectorAll('.filter__btn');
  const projectCards = document.querySelectorAll('.project__card');
  const projectsGrid = document.getElementById('projectsGrid');

  if (filterBtns.length > 0 && projectCards.length > 0) {
    filterBtns.forEach(btn => {
      btn.addEventListener('click', (e) => {
        // Change active button state
        filterBtns.forEach(b => {
          b.classList.remove('active');
          b.setAttribute('aria-selected', 'false');
        });
        btn.classList.add('active');
        btn.setAttribute('aria-selected', 'true');

        const filterValue = btn.getAttribute('data-filter');

        // Apply grid exit fade if transition is needed
        if (projectsGrid) {
          projectsGrid.style.opacity = '0.5';
          projectsGrid.style.transform = 'translateY(10px)';
          projectsGrid.style.transition = 'opacity var(--tr-fast), transform var(--tr-fast)';
        }

        setTimeout(() => {
          projectCards.forEach(card => {
            const cardCat = card.getAttribute('data-cat');
            if (filterValue === 'all' || cardCat === filterValue) {
              card.classList.remove('hidden');
            } else {
              card.classList.add('hidden');
            }
          });

          // Restore grid layout styling
          if (projectsGrid) {
            projectsGrid.style.opacity = '1';
            projectsGrid.style.transform = 'translateY(0)';
          }
        }, 200);
      });
    });
  }


  // ============================================================
  // 10. Contact Form Validation & Submission
  // ============================================================
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const btnText = document.getElementById('btnText');
  const formSuccess = document.getElementById('formSuccess');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Simple premium client-side validation
      const fname = document.getElementById('fname');
      const femail = document.getElementById('femail');
      const fsubject = document.getElementById('fsubject');
      const fmessage = document.getElementById('fmessage');

      let hasError = false;

      // Validate Name
      if (!fname.value.trim()) {
        showError(fname, 'fnameErr', 'Name is required.');
        hasError = true;
      } else {
        clearError(fname, 'fnameErr');
      }

      // Validate Email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!femail.value.trim()) {
        showError(femail, 'femailErr', 'Email is required.');
        hasError = true;
      } else if (!emailRegex.test(femail.value.trim())) {
        showError(femail, 'femailErr', 'Please enter a valid email.');
        hasError = true;
      } else {
        clearError(femail, 'femailErr');
      }

      // Validate Subject
      if (!fsubject.value.trim()) {
        showError(fsubject, 'fsubjectErr', 'Subject is required.');
        hasError = true;
      } else {
        clearError(fsubject, 'fsubjectErr');
      }

      // Validate Message
      if (!fmessage.value.trim()) {
        showError(fmessage, 'fmessageErr', 'Message cannot be empty.');
        hasError = true;
      } else {
        clearError(fmessage, 'fmessageErr');
      }

      // If validation passes, simulate secure submission
      if (!hasError) {
        // Change submit button state to sending
        submitBtn.disabled = true;
        btnText.textContent = 'Sending...';

        setTimeout(() => {
          // Success State
          formSuccess.classList.add('show');
          contactForm.reset();
          
          submitBtn.disabled = false;
          btnText.textContent = 'Send Message';

          // Hide success message after 5 seconds
          setTimeout(() => {
            formSuccess.classList.remove('show');
          }, 5000);

        }, 1500);
      }
    });
  }

  const showError = (inputEl, errElId, msg) => {
    inputEl.classList.add('error');
    const errEl = document.getElementById(errElId);
    if (errEl) {
      errEl.textContent = msg;
    }
  };

  const clearError = (inputEl, errElId) => {
    inputEl.classList.remove('error');
    const errEl = document.getElementById(errElId);
    if (errEl) {
      errEl.textContent = '';
    }
  };


  // ============================================================
  // 11. Back to Top Button
  // ============================================================
  const backTopBtn = document.getElementById('backTop');

  if (backTopBtn) {
    backTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});
