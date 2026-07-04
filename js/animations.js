/* ============================================
   Animations JS - GSAP ScrollTrigger reveals
   ============================================ */

(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion) {
    // If reduced motion, show everything immediately
    document.querySelectorAll('.reveal-up').forEach(function (el) {
      el.style.opacity = '1';
      el.style.transform = 'none';
    });
    return;
  }

  // Register ScrollTrigger
  if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // ---- Reveal-up animations (slow, calm, editorial) ----
    gsap.utils.toArray('.reveal-up').forEach(function (el) {
      gsap.fromTo(el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 90%',
            toggleActions: 'play none none none',
          }
        }
      );
    });

    // ---- Hero entrance (staggered, slow) ----
    var heroElements = document.querySelectorAll('.hero .reveal-up');
    if (heroElements.length > 0) {
      var heroTl = gsap.timeline({ delay: 0.5 });
      heroElements.forEach(function (el, i) {
        heroTl.to(el, {
          opacity: 1,
          y: 0,
          duration: 1.6,
          ease: 'power2.out',
        }, i * 0.18);
      });
    }

    // ---- Project cards stagger (calm) ----
    var projectCards = document.querySelectorAll('.project-card');
    if (projectCards.length > 0) {
      gsap.fromTo(projectCards,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1.2,
          ease: 'power2.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.work-grid',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    }

    // ---- Skill cards stagger ----
    var skillCards = document.querySelectorAll('.skill-card');
    if (skillCards.length > 0) {
      gsap.fromTo(skillCards,
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power2.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    }

    // ---- Timeline items stagger ----
    var timelineItems = document.querySelectorAll('.timeline-item');
    if (timelineItems.length > 0) {
      gsap.fromTo(timelineItems,
        { opacity: 0, x: -25 },
        {
          opacity: 1,
          x: 0,
          duration: 1.2,
          ease: 'power2.out',
          stagger: 0.18,
          scrollTrigger: {
            trigger: '.timeline',
            start: 'top 82%',
            toggleActions: 'play none none none',
          }
        }
      );
    }

    // ---- Testimonials stagger ----
    var testimonials = document.querySelectorAll('.testimonial');
    if (testimonials.length > 0) {
      gsap.fromTo(testimonials,
        { opacity: 0, y: 35 },
        {
          opacity: 1,
          y: 0,
          duration: 1.1,
          ease: 'power2.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.testimonials-grid',
            start: 'top 85%',
            toggleActions: 'play none none none',
          }
        }
      );
    }

    // ---- Section titles subtle parallax (very gentle) ----
    gsap.utils.toArray('.section-title').forEach(function (title) {
      gsap.fromTo(title,
        { y: 15 },
        {
          y: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: title,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          }
        }
      );
    });

    // ---- Hero sprite very subtle zoom on scroll ----
    var heroSprite = document.querySelector('.hero-sprite');
    if (heroSprite) {
      gsap.fromTo(heroSprite,
        { scale: 1 },
        {
          scale: 1.08,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 2,
          }
        }
      );
    }

    // ---- Glass mirrored backdrop moves with scroll ----
    var heroGlass = document.getElementById('heroGlass');
    if (heroGlass) {
      gsap.to(heroGlass, {
        y: -80,
        scale: 0.9,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '70% top',
          scrub: 1.5,
        }
      });
    }

    // ---- Background lines parallax with scroll ----
    gsap.utils.toArray('.bg-line').forEach(function (line, i) {
      gsap.to(line, {
        yPercent: -15 + (i * 3),
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 2 + i * 0.5,
        }
      });
    });

    gsap.utils.toArray('.bg-line-h').forEach(function (line, i) {
      gsap.to(line, {
        xPercent: 5 - (i * 4),
        ease: 'none',
        scrollTrigger: {
          trigger: 'body',
          start: 'top top',
          end: 'bottom bottom',
          scrub: 1.5 + i * 0.5,
        }
      });
    });

    // ---- Hero content: text moves up/down with scroll + fades ----
    var heroContent = document.querySelector('.hero-content');
    if (heroContent) {
      gsap.to(heroContent, {
        y: -120,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '80% top',
          scrub: 1,
        }
      });
    }

    // ---- Hero eyebrow moves at different speed (parallax depth) ----
    var heroEyebrow = document.querySelector('.hero-eyebrow');
    if (heroEyebrow) {
      gsap.to(heroEyebrow, {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '80% top',
          scrub: 0.8,
        }
      });
    }

    // ---- Hero title moves slightly slower for depth ----
    var heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
      gsap.to(heroTitle, {
        y: -90,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '80% top',
          scrub: 1.2,
        }
      });
    }

    // ---- Hero sub moves at medium speed ----
    var heroSub = document.querySelector('.hero-sub');
    if (heroSub) {
      gsap.to(heroSub, {
        y: -70,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '80% top',
          scrub: 1,
        }
      });
    }

    // ---- Hero CTA row moves faster ----
    var heroCta = document.querySelector('.hero-cta-row');
    if (heroCta) {
      gsap.to(heroCta, {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero',
          start: 'top top',
          end: '80% top',
          scrub: 0.6,
        }
      });
    }

    // ---- Scroll Cinema: UI assembly video in grid, 3 stages ----
    var cinemaBg = document.getElementById('cinemaBg');
    var cinemaPanels = document.querySelectorAll('.cinema-text-panel');
    var cinemaDots = document.querySelectorAll('.cinema-dot');
    var cinemaSection = document.querySelector('.scroll-cinema');

    if (cinemaBg && cinemaSection) {
      // Drive sprite background position with scroll (30 frames)
      ScrollTrigger.create({
        trigger: cinemaSection,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
        onUpdate: function (self) {
          var progress = self.progress;
          var frameIndex = Math.min(29, Math.floor(progress * 30));
          var yPos = (frameIndex / 29) * 100;
          cinemaBg.style.backgroundPosition = '0% ' + yPos + '%';
        }
      });

      // Text panels: 3 stages, each 33%
      var panelRanges = [
        { start: 0.0, end: 0.33 },
        { start: 0.33, end: 0.66 },
        { start: 0.66, end: 1.0 },
      ];

      cinemaPanels.forEach(function (panel, i) {
        var range = panelRanges[i];
        ScrollTrigger.create({
          trigger: cinemaSection,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: function (self) {
            var p = self.progress;
            var opacity = 0;
            var y = 20;

            if (p >= range.start && p <= range.end) {
              var localProgress = (p - range.start) / (range.end - range.start);
              if (localProgress < 0.15) {
                opacity = localProgress / 0.15;
                y = 20 - (localProgress / 0.15) * 20;
              } else if (localProgress > 0.85) {
                opacity = (1 - localProgress) / 0.15;
                y = -((1 - localProgress) / 0.15) * 20;
              } else {
                opacity = 1;
                y = 0;
              }
            }

            panel.style.opacity = opacity;
            panel.style.transform = 'translateY(' + y + 'px)';
          }
        });
      });

      // Progress dots
      ScrollTrigger.create({
        trigger: cinemaSection,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.5,
        onUpdate: function (self) {
          var p = self.progress;
          var activeIndex = Math.min(2, Math.floor(p * 3));
          cinemaDots.forEach(function (dot, i) {
            if (i <= activeIndex) {
              dot.classList.add('active');
            } else {
              dot.classList.remove('active');
            }
          });
        }
      });
    }

    // ---- Project images subtle scale on scroll (Atelier Maren style) ----
    gsap.utils.toArray('.project-image-wrapper img').forEach(function (img) {
      gsap.fromTo(img,
        { scale: 1.05 },
        {
          scale: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('.project-card'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1.5,
          }
        }
      );
    });

    // Refresh on load
    window.addEventListener('load', function () {
      ScrollTrigger.refresh();
    });
  }

})();
