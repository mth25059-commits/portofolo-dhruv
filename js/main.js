/* ============================================
   Main JS - Navigation, cursor, theme, utilities
   ============================================ */

(function () {
  'use strict';

  // ---- Device detection ----
  var isTouch = window.matchMedia('(pointer: coarse)').matches;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---- Hide loader on page load ----
  var loader = document.getElementById('loader');
  if (loader) {
    window.addEventListener('load', function () {
      setTimeout(function () {
        loader.classList.add('hidden');
      }, 500);
    });
    // Fallback: hide after 3s even if load doesn't fire
    setTimeout(function () {
      loader.classList.add('hidden');
    }, 3000);
  }

  // ---- Generate floating gold particles ----
  var particleContainer = document.getElementById('liquidParticles');
  if (particleContainer && !reduceMotion) {
    var particleCount = 30;
    for (var i = 0; i < particleCount; i++) {
      var p = document.createElement('div');
      p.className = 'liquid-particle';
      p.style.left = Math.random() * 100 + '%';
      p.style.animationDuration = (15 + Math.random() * 20) + 's';
      p.style.animationDelay = (Math.random() * 20) + 's';
      var size = 2 + Math.random() * 4;
      p.style.width = size + 'px';
      p.style.height = size + 'px';
      p.style.opacity = 0.3 + Math.random() * 0.4;
      particleContainer.appendChild(p);
    }
  }

  // ---- Theme toggle ----
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    // Restore saved theme
    var savedTheme = 'dark';
    try { savedTheme = localStorage.getItem('theme') || 'dark'; } catch(e) {}
    if (savedTheme === 'light') {
      document.documentElement.setAttribute('data-theme', 'light');
    }

    themeToggle.addEventListener('click', function () {
      var currentTheme = document.documentElement.getAttribute('data-theme');
      if (currentTheme === 'light') {
        document.documentElement.removeAttribute('data-theme');
        try { localStorage.setItem('theme', 'dark'); } catch(e) {}
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
        try { localStorage.setItem('theme', 'light'); } catch(e) {}
      }
    });
  }

  // ---- Navigation: smart scroll behavior ----
  var nav = document.getElementById('nav');
  var scrollProgress = document.getElementById('scrollProgress');
  var lastScrollY = 0;
  var ticking = false;

  function updateNav() {
    var scrollY = window.scrollY;

    // Scroll progress bar
    if (scrollProgress) {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        scrollProgress.style.width = ((scrollY / docHeight) * 100) + '%';
      }
    }

    // Scrolled state
    if (nav) {
      if (scrollY > 40) {
        nav.classList.add('scrolled');
      } else {
        nav.classList.remove('scrolled');
      }

      // Auto-hide on scroll down, show on scroll up
      if (scrollY > 200 && scrollY > lastScrollY) {
        nav.classList.add('hidden');
      } else {
        nav.classList.remove('hidden');
      }
    }
    lastScrollY = scrollY;

    // Active section tracking
    var sections = ['work', 'about', 'skills', 'experience', 'contact'];
    var activeSection = null;
    sections.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        var rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          activeSection = id;
        }
      }
    });

    document.querySelectorAll('.nav-links a[data-nav]').forEach(function (link) {
      if (link.getAttribute('data-nav') === activeSection) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    ticking = false;
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      requestAnimationFrame(updateNav);
      ticking = true;
    }
  }, { passive: true });

  // ---- Mobile menu ----
  var burger = document.querySelector('.nav-burger');
  var mobileMenu = document.getElementById('mobileMenu');

  if (burger && mobileMenu) {
    burger.addEventListener('click', function () {
      var isOpen = burger.classList.toggle('open');
      mobileMenu.classList.toggle('open', isOpen);
      burger.setAttribute('aria-expanded', isOpen);
      document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        burger.classList.remove('open');
        mobileMenu.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  // ---- Custom cursor ----
  if (!isTouch && !reduceMotion) {
    var cursor = document.querySelector('.cursor-dot');
    if (cursor) {
      var mouseX = 0, mouseY = 0;
      var cursorX = 0, cursorY = 0;

      // Initialize at center of viewport
      mouseX = window.innerWidth / 2;
      mouseY = window.innerHeight / 2;
      cursorX = mouseX;
      cursorY = mouseY;

      document.addEventListener('mousemove', function (e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
      });

      function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.5;
        cursorY += (mouseY - cursorY) * 0.5;
        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';
        requestAnimationFrame(animateCursor);
      }
      animateCursor();

      // Scale on hover
      document.querySelectorAll('a, button, [data-magnetic], .project-card').forEach(function (el) {
        el.addEventListener('mouseenter', function () {
          cursor.classList.add('cursor-hover');
        });
        el.addEventListener('mouseleave', function () {
          cursor.classList.remove('cursor-hover');
        });
      });
    }
  }

  // ---- Magnetic buttons ----
  if (!isTouch && !reduceMotion) {
    document.querySelectorAll('[data-magnetic]').forEach(function (btn) {
      var strength = 0.3;

      btn.addEventListener('mousemove', function (e) {
        var rect = btn.getBoundingClientRect();
        var x = e.clientX - rect.left - rect.width / 2;
        var y = e.clientY - rect.top - rect.height / 2;

        btn.style.transform = 'translate(' + (x * strength) + 'px, ' + (y * strength) + 'px)';
      });

      btn.addEventListener('mouseleave', function () {
        btn.style.transform = 'translate(0, 0)';
      });
    });
  }

  // ---- 3D card tilt + spotlight glow ----
  if (!isTouch && !reduceMotion) {
    document.querySelectorAll('[data-tilt]').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var rect = card.getBoundingClientRect();
        var x = e.clientX - rect.left;
        var y = e.clientY - rect.top;
        var centerX = rect.width / 2;
        var centerY = rect.height / 2;
        var rotateX = ((y - centerY) / centerY) * -6;
        var rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = 'perspective(1000px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg) scale(1.02)';

        // Update spotlight position
        var px = ((x / rect.width) * 100).toFixed(1);
        var py = ((y / rect.height) * 100).toFixed(1);
        card.style.setProperty('--mx', px + '%');
        card.style.setProperty('--my', py + '%');
      });

      card.addEventListener('mouseenter', function () {
        card.style.transition = 'transform 0.1s ease-out';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transition = 'transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale(1)';
      });
    });
  }

  // ---- Stat counter ----
  function animateCounter(el, target) {
    var current = 0;
    var increment = target / 60;
    var timer = setInterval(function () {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current);
    }, 25);
  }

  var counters = document.querySelectorAll('.stat-num');
  var counterTriggered = false;

  if (counters.length > 0) {
    var counterObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting && !counterTriggered) {
          counterTriggered = true;
          counters.forEach(function (el) {
            var target = parseInt(el.getAttribute('data-count'), 10);
            if (target) animateCounter(el, target);
          });
        }
      });
    }, { threshold: 0.3 });

    var statsContainer = counters[0].closest('.about-stats');
    if (statsContainer) {
      counterObserver.observe(statsContainer);
    }
  }

  // ---- Contact form -> Telegram bot ----
  var contactForm = document.getElementById('contactForm');
  var cfSubmit = document.getElementById('cfSubmit');
  var cfStatus = document.getElementById('cfStatus');
  var cfSubmitText = cfSubmit ? cfSubmit.querySelector('.cf-submit-text') : null;

  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var name = document.getElementById('cf-name').value.trim();
      var email = document.getElementById('cf-email').value.trim();
      var type = document.getElementById('cf-type').value;
      var message = document.getElementById('cf-message').value.trim();

      if (!name || !email || !type || !message) {
        if (cfStatus) {
          cfStatus.textContent = 'Please fill all fields.';
          cfStatus.className = 'contact-form-status error';
        }
        return;
      }

      // Sending state
      if (cfStatus) {
        cfStatus.textContent = 'Sending...';
        cfStatus.className = 'contact-form-status sending';
      }
      if (cfSubmitText) cfSubmitText.textContent = 'Sending...';
      if (cfSubmit) cfSubmit.disabled = true;

      // Telegram Bot API
      var botToken = '8985263154:AAHlet3YEE-dUMWJiQegyfZ3V_BsVK38yBY';
      var chatId = '5061330123';

      var text = '*New Portfolio Inquiry*\n\n' +
        '*Name:* ' + name + '\n' +
        '*Email:* ' + email + '\n' +
        '*Project Type:* ' + type + '\n' +
        '*Message:* ' + message;

      fetch('https://api.telegram.org/bot' + botToken + '/sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: 'Markdown'
        })
      })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (data.ok) {
          if (cfStatus) {
            cfStatus.textContent = 'Message sent! I will get back to you on Telegram soon.';
            cfStatus.className = 'contact-form-status success';
          }
          contactForm.reset();
        } else {
          throw new Error('Telegram API error');
        }
      })
      .catch(function (error) {
        if (cfStatus) {
          cfStatus.textContent = 'Something went wrong. Try WhatsApp instead.';
          cfStatus.className = 'contact-form-status error';
        }
      })
      .finally(function () {
        if (cfSubmitText) cfSubmitText.textContent = 'Send message';
        if (cfSubmit) cfSubmit.disabled = false;
      });
    });
  }

  // ---- Quick Contact Panel ----
  var qcToggle = document.getElementById('qcToggle');
  var qcPanel = document.getElementById('qcPanel');
  var qcOverlay = document.getElementById('qcOverlay');
  var qcClose = document.getElementById('qcClose');
  var qcForm = document.getElementById('qcForm');
  var qcSubmit = document.getElementById('qcSubmit');
  var qcSubmitText = qcSubmit ? qcSubmit.querySelector('.qc-submit-text') : null;
  var qcStatus = document.getElementById('qcStatus');
  var qcMessage = document.getElementById('qc-message');
  var qcCharCount = document.getElementById('qcCharCount');

  function openQC() {
    if (qcPanel) qcPanel.classList.add('open');
    if (qcOverlay) qcOverlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeQC() {
    if (qcPanel) qcPanel.classList.remove('open');
    if (qcOverlay) qcOverlay.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (qcToggle) qcToggle.addEventListener('click', openQC);
  if (qcClose) qcClose.addEventListener('click', closeQC);
  if (qcOverlay) qcOverlay.addEventListener('click', closeQC);

  // ESC to close
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && qcPanel && qcPanel.classList.contains('open')) {
      closeQC();
    }
  });

  // Character counter
  if (qcMessage && qcCharCount) {
    qcMessage.addEventListener('input', function () {
      var len = qcMessage.value.length;
      if (len > 500) {
        qcMessage.value = qcMessage.value.substring(0, 500);
        len = 500;
      }
      qcCharCount.textContent = len + ' / 500';
      if (len > 400) {
        qcCharCount.style.color = 'var(--accent)';
      } else {
        qcCharCount.style.color = '';
      }
    });
  }

  // Real-time validation
  function validateField(input, type) {
    var value = input.value.trim();
    input.classList.remove('invalid');

    if (!value) {
      input.classList.add('invalid');
      return false;
    }

    if (type === 'email') {
      var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(value)) {
        input.classList.add('invalid');
        return false;
      }
    }

    if (type === 'message' && value.length < 10) {
      input.classList.add('invalid');
      return false;
    }

    return true;
  }

  // Validate on blur
  if (qcForm) {
    var qcInputs = qcForm.querySelectorAll('input, textarea');
    qcInputs.forEach(function (input) {
      input.addEventListener('blur', function () {
        var type = input.type === 'email' ? 'email' : (input.tagName === 'TEXTAREA' ? 'message' : 'text');
        validateField(input, type);
      });

      // Remove invalid class on focus
      input.addEventListener('focus', function () {
        input.classList.remove('invalid');
      });
    });
  }

  // Submit to Telegram
  if (qcForm) {
    qcForm.addEventListener('submit', function (e) {
      e.preventDefault();

      var nameInput = document.getElementById('qc-name');
      var emailInput = document.getElementById('qc-email');
      var projectInput = document.getElementById('qc-project');
      var messageInput = document.getElementById('qc-message');

      var valid = true;
      if (!validateField(nameInput, 'text')) valid = false;
      if (!validateField(emailInput, 'email')) valid = false;
      if (!validateField(projectInput, 'text')) valid = false;
      if (!validateField(messageInput, 'message')) valid = false;

      if (!valid) {
        if (qcStatus) {
          qcStatus.textContent = 'Please fix the highlighted fields.';
          qcStatus.className = 'qc-status error';
        }
        return;
      }

      var name = nameInput.value.trim();
      var email = emailInput.value.trim();
      var project = projectInput.value.trim();
      var message = messageInput.value.trim();

      // Sending state
      if (qcStatus) {
        qcStatus.textContent = 'Sending to Telegram...';
        qcStatus.className = 'qc-status sending';
      }
      if (qcSubmitText) qcSubmitText.textContent = 'Sending...';
      if (qcSubmit) qcSubmit.disabled = true;

      var botToken = '8985263154:AAHlet3YEE-dUMWJiQegyfZ3V_BsVK38yBY';
      var chatId = '5061330123';

      var text = '*New Portfolio Inquiry*\n\n' +
        '*Name:* ' + name + '\n' +
        '*Email:* ' + email + '\n' +
        '*Project:* ' + project + '\n' +
        '*Message:* ' + message;

      fetch('https://api.telegram.org/bot' + botToken + '/sendMessage', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          chat_id: chatId,
          text: text,
          parse_mode: 'Markdown'
        })
      })
      .then(function (response) { return response.json(); })
      .then(function (data) {
        if (data.ok) {
          if (qcStatus) {
            qcStatus.textContent = 'Sent! I will reply on Telegram soon.';
            qcStatus.className = 'qc-status success';
          }
          qcForm.reset();
          if (qcCharCount) qcCharCount.textContent = '0 / 500';
        } else {
          throw new Error('Telegram API error');
        }
      })
      .catch(function () {
        if (qcStatus) {
          qcStatus.textContent = 'Failed to send. Try WhatsApp instead.';
          qcStatus.className = 'qc-status error';
        }
      })
      .finally(function () {
        if (qcSubmitText) qcSubmitText.textContent = 'Send to Telegram';
        if (qcSubmit) qcSubmit.disabled = false;
      });
    });
  }

  // ---- Smooth anchor scroll ----
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var href = link.getAttribute('href');
      if (href === '#' || href === '') return;
      var target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      }
    });
  });

})();
