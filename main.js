/* Kısa Bi Mola? sitesinin menüsünü ve sayfa etkileşimlerini çalıştırır. */

/* ──────────────────────────────────────────────────────────
   0. CORE INIT & ANIMATION BOOTSTRAP
   ────────────────────────────────────────────────────────── */
function initCore() {
  galeriBuyutmeyiBaslat();
  initNav();            // Navigation scroll + mobile menu
  initMenuFilter();     // Menu category tabs
}

function initAnimationsWhenReady() {
  // All scripts are loaded with `defer`, so they are guaranteed to be
  // available by DOMContentLoaded. No polling needed.
  // A 300ms safety delay handles any rare race conditions.
  setTimeout(() => {
    try {
      if (typeof gsap !== 'undefined') {
        if (typeof ScrollTrigger !== 'undefined') {
          gsap.registerPlugin(ScrollTrigger);
        }
        initLoader();
        initSignatureImageAnimations();
      } else {
        // GSAP failed to load (CDN down) — show page without animations
        const loader = document.getElementById('loader');
        if (loader) loader.classList.add('is-hidden');
        document.body.style.overflow = '';
      }
    } catch (err) {
      console.warn('Animation initialization notice:', err);
    }
  }, 300);
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => {
    initCore();
  urunTanitiminiBaslat();
    initAnimationsWhenReady();
  });
} else {
  initCore();
  urunTanitiminiBaslat();
  initAnimationsWhenReady();
}

/* ──────────────────────────────────────────────────────────
   1. PAGE LOADER
   ────────────────────────────────────────────────────────── */
function initLoader() {
  const loader = document.getElementById('loader');
  const fill   = document.getElementById('loader-fill');

  if (!loader || !fill) {
    initLenis();
    initAnimations();
    return;
  }

  // Animate progress bar
  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      fill.style.width = '100%';

      // Hide loader and start page
      setTimeout(() => {
        gsap.to(loader, {
          opacity: 0,
          duration: 0.7,
          ease: 'power2.inOut',
          onComplete: () => {
            loader.classList.add('is-hidden');
            document.body.style.overflow = '';
            initLenis();
            initAnimations();
          }
        });
      }, 400);
    } else {
      fill.style.width = progress + '%';
    }
  }, 120);

  // Lock scroll during load
  document.body.style.overflow = 'hidden';
}

/* ──────────────────────────────────────────────────────────
   2. LENIS SMOOTH SCROLL
   ────────────────────────────────────────────────────────── */
let lenisInstance;

function initLenis() {
  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: 'vertical',
    gestureDirection: 'vertical',
    smooth: true,
    smoothTouch: false,
    touchMultiplier: 2,
  });

  // Connect Lenis with GSAP ticker (handles ScrollTrigger sync automatically)
  gsap.ticker.add((time) => {
    lenisInstance.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);
  // NOTE: Do NOT also call ScrollTrigger.update on Lenis scroll —
  // the GSAP ticker above already handles it, double-firing causes stutter.

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        lenisInstance.scrollTo(target, {
          offset: -80,
          duration: 1.4,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t))
        });
        // Close mobile menu if open
        closeMobileMenu();
      }
    });
  });
}

/* ──────────────────────────────────────────────────────────
   3. ALL SCROLL ANIMATIONS (GSAP + ScrollTrigger + SplitType)
   ────────────────────────────────────────────────────────── */
function initAnimations() {
  // ---- A. HERO ENTRANCE ----
  animateHeroEntrance();

  // ---- B. SCROLL REVEAL — TEXT SPLIT ----
  initTextReveal();

  // ---- C. SCROLL REVEAL — FADE IN ----
  initFadeReveal();

  // ---- D. SCROLL REVEAL — SLIDE UP ----
  initSlideUpReveal();

  // ---- E. CLIP REVEAL (images) ----
  initClipReveal();

  // ---- F. HERO PARALLAX ----
  initHeroParallax();

  // ---- G. ATMOSPHERE PARALLAX ----
  initAtmosphereParallax();

  // ---- H. MAGNETIC BUTTONS ----
  initMagneticButtons();

  // ---- I. GALLERY STAGGER ----
  initGalleryReveal();

  // ---- J. MENU CARDS STAGGER ----
  initMenuCardsReveal();
}

/* ── A. Hero entrance ─────────────────────────────────────── */
function animateHeroEntrance() {
  const tl = gsap.timeline({ delay: 0.1 });

  // Image scale in
  tl.fromTo('#hero-img',
    { scale: 1.12 },
    { scale: 1, duration: 1.8, ease: 'power3.out' }
  );

  // Overlay fade
  tl.fromTo('.hero-overlay',
    { opacity: 0 },
    { opacity: 1, duration: 1.2, ease: 'power2.out' },
    '-=1.8'
  );

  // Eyebrow
  tl.fromTo('.hero-eyebrow',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
    '-=0.6'
  );

  // Hero title lines — each word
  const titleLines = document.querySelectorAll('.hero-title-line');
  if (titleLines.length > 0) {
    const splits = [];
    titleLines.forEach(line => {
      const split = new SplitType(line, { types: 'words' });
      splits.push(split);
    });

    const words = document.querySelectorAll('.hero-title-line .word');
    tl.fromTo(words,
      { y: '110%', opacity: 0 },
      {
        y: '0%',
        opacity: 1,
        duration: 1.1,
        ease: 'power4.out',
        stagger: 0.06
      },
      '-=0.4'
    );
  }

  // Tagline
  tl.fromTo('.hero-tagline',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
    '-=0.5'
  );

  // CTA buttons
  tl.fromTo('.hero-cta .btn',
    { opacity: 0, y: 20 },
    { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out', stagger: 0.12 },
    '-=0.5'
  );

}

/* ── B. Text split reveal ────────────────────────────────── */
function initTextReveal() {
  // Get all .reveal-text NOT inside .hero (hero handles its own)
  const textEls = document.querySelectorAll('.reveal-text:not(.hero *)');

  textEls.forEach(el => {
    const splitType = el.dataset.split || 'words';
    const split = new SplitType(el, { types: splitType });
    const targets = splitType === 'chars' ? split.chars : split.words;

    if (!targets || targets.length === 0) return;

    // Wrap each char/word in overflow-hidden container
    targets.forEach(t => {
      const wrapper = document.createElement('span');
      wrapper.style.display = 'inline-block';
      wrapper.style.overflow = 'hidden';
      wrapper.style.verticalAlign = 'bottom';
      t.parentNode.insertBefore(wrapper, t);
      wrapper.appendChild(t);
    });

    gsap.fromTo(targets,
      { y: '110%', opacity: 0 },
      {
        y: '0%',
        opacity: 1,
        duration: 0.9,
        ease: 'power4.out',
        stagger: splitType === 'chars' ? 0.025 : 0.06,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      }
    );
  });
}

/* ── C. Fade reveal ──────────────────────────────────────── */
function initFadeReveal() {
  const fadeEls = document.querySelectorAll('.reveal-fade:not(.hero *)');

  fadeEls.forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 16 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      }
    );
  });
}

/* ── D. Slide-up reveal ─────────────────────────────────── */
function initSlideUpReveal() {
  const upEls = document.querySelectorAll('.reveal-up');

  upEls.forEach((el, i) => {
    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.9,
        ease: 'power3.out',
        delay: (i % 3) * 0.08,
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      }
    );
  });
}

/* ── E. Clip reveal (images) ────────────────────────────── */
function initClipReveal() {
  const clipEls = document.querySelectorAll('.clip-reveal');

  clipEls.forEach(el => {
    gsap.fromTo(el,
      { clipPath: 'inset(100% 0 0 0)' },
      {
        clipPath: 'inset(0% 0 0 0)',
        duration: 1.1,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          once: true
        }
      }
    );

    // Also scale up the inner image
    const img = el.querySelector('img');
    if (img) {
      gsap.fromTo(img,
        { scale: 1.1 },
        {
          scale: 1,
          duration: 1.4,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true
          }
        }
      );
    }
  });
}

/* ── F. Hero parallax ───────────────────────────────────── */
function initHeroParallax() {
  gsap.to('#hero-img-wrap', {
    yPercent: 18,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1.2
    }
  });
}

/* ── G1. Signature dishes image animations ──────────────── */
function initSignatureImageAnimations() {
  const signatureItems = document.querySelectorAll('.signature-item');

  signatureItems.forEach(item => {
    const wrap = item.querySelector('.signature-image-wrap');
    const img  = item.querySelector('.signature-img');
    if (!wrap || !img) return;

    // Smooth Parallax Scroll Effect
    gsap.fromTo(img,
      { yPercent: -10, scale: 1.18 },
      {
        yPercent: 10,
        scale: 1.04,
        ease: 'none',
        scrollTrigger: {
          trigger: wrap,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.2
        }
      }
    );
  });
}

/* ── H. Magnetic button effect ──────────────────────────── */
function initMagneticButtons() {
  const magneticEls = document.querySelectorAll('.magnetic');

  magneticEls.forEach(el => {
    // Create ONE reusable quickTo tween per axis — avoids spawning hundreds
    // of new GSAP instances on every mousemove pixel
    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });

    let rafId   = null;
    let targetX = 0;
    let targetY = 0;

    el.addEventListener('mousemove', (e) => {
      const rect    = el.getBoundingClientRect();
      const cx      = rect.left + rect.width  / 2;
      const cy      = rect.top  + rect.height / 2;
      const dx      = e.clientX - cx;
      const dy      = e.clientY - cy;
      const maxDist = Math.max(rect.width, rect.height) * 0.7;
      const pull    = Math.max(0, 1 - Math.sqrt(dx * dx + dy * dy) / maxDist);
      targetX = dx * pull * 0.45;
      targetY = dy * pull * 0.45;

      // Throttle: only apply on the next animation frame
      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          xTo(targetX);
          yTo(targetY);
          rafId = null;
        });
      }
    });

    el.addEventListener('mouseleave', () => {
      if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
      gsap.to(el, { x: 0, y: 0, duration: 0.6, ease: 'elastic.out(1.2, 0.5)' });
    });
  });
}

/* ── I. Gallery stagger reveal ──────────────────────────── */
function initGalleryReveal() {
  const galleryItems = document.querySelectorAll('.gallery-item');

  gsap.fromTo(galleryItems,
    { opacity: 0, y: 40, scale: 0.96 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.10,
      scrollTrigger: {
        trigger: '#gallery-masonry',
        start: 'top 85%',
        once: true
      }
    }
  );
}

/* ── J. Menu cards stagger ──────────────────────────────── */
function initMenuCardsReveal() {
  const cards = document.querySelectorAll('.menu-card');

  gsap.fromTo(cards,
    { opacity: 0, y: 40 },
    {
      opacity: 1,
      y: 0,
      duration: 0.75,
      ease: 'power3.out',
      stagger: 0.08,
      scrollTrigger: {
        trigger: '#menu-grid',
        start: 'top 88%',
        once: true
      }
    }
  );
}

/* ──────────────────────────────────────────────────────────
   5. NAVIGATION
   ────────────────────────────────────────────────────────── */
function initNav() {
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const closeBtn  = document.getElementById('mobile-menu-close');
  const mobileLinks = mobileMenu?.querySelectorAll('a');

  if (!navbar) return;

  // Menü, üst çubuğun bulanıklığından etkilenmeden ekrana sabitlenir.
  if (mobileMenu) document.body.append(mobileMenu);

  // Scroll behaviour — throttled with RAF to avoid layout thrash on every pixel
  const sections  = Array.from(document.querySelectorAll('section[id]'));
  const navLinks  = Array.from(document.querySelectorAll('.nav-link'));
  let scrollRAF   = null;
  let lastScrollY = -1;

  const handleScroll = () => {
    if (scrollRAF) return;             // already scheduled — skip
    scrollRAF = requestAnimationFrame(() => {
      scrollRAF = null;
      const y = window.scrollY;
      if (y === lastScrollY) return;   // nothing changed
      lastScrollY = y;

      // Scrolled state
      navbar.classList.toggle('scrolled', y > 60);

      // Active nav link — read getBoundingClientRect in one batch
      let current = '';
      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].getBoundingClientRect().top < 200) {
          current = sections[i].id;
          break;
        }
      }
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + current);
      });
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Hamburger toggle
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      const isOpen = mobileMenu.classList.contains('open');
      if (isOpen) {
        closeMobileMenu();
      } else {
        openMobileMenu();
      }
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeMobileMenu);
  }

  // Close on link click
  mobileLinks?.forEach(link => {
    link.addEventListener('click', closeMobileMenu);
  });

  // Close on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMobileMenu();
  });
}

function openMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburger  = document.getElementById('nav-hamburger');
  if (!mobileMenu) return;
  mobileMenu.classList.add('open');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';

  // Menü her açıldığında ilk bağlantıdan başlar.
  mobileMenu.scrollTop = 0;
}

function closeMobileMenu() {
  const mobileMenu = document.getElementById('mobile-menu');
  const hamburger  = document.getElementById('nav-hamburger');
  if (!mobileMenu) return;
  mobileMenu.classList.remove('open');
  hamburger && hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* ──────────────────────────────────────────────────────────
   6. MENU FILTER TABS
   ────────────────────────────────────────────────────────── */
function initMenuFilter() {
  const tabs  = document.querySelectorAll('.menu-tab');
  const cards = document.querySelectorAll('.menu-card');

  if (!tabs.length || !cards.length) return;

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      // Update active tab
      tabs.forEach(t => { t.classList.remove('active'); t.setAttribute('aria-selected', 'false'); });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');

      const filter = tab.dataset.filter;

      // Filter and animate
      cards.forEach((card, i) => {
        const category = card.dataset.category;
        const show = filter === 'all' || category === filter;

        if (show) {
          card.style.display = '';
          gsap.fromTo(card,
            { opacity: 0, y: 20, scale: 0.97 },
            { opacity: 1, y: 0, scale: 1, duration: 0.5, ease: 'power3.out', delay: i * 0.04 }
          );
        } else {
          gsap.to(card, {
            opacity: 0, y: 10,
            duration: 0.3,
            ease: 'power2.in',
            onComplete: () => { card.style.display = 'none'; }
          });
        }
      });
    });
  });
}


/* Ana sayfada bir ürünü gösterir ve beş saniyede bir sıradakine geçer. */
function urunTanitiminiBaslat() {
  const bolum = document.getElementById('urun-tanitimlari');
  if (!bolum) return;

  const urunler = bolum.querySelectorAll('.urun-tanitimi');
  if (!urunler.length) { bolum.hidden = true; return; }
  urunler[0].hidden = false;
  const gecisDugmesi = document.getElementById('urun-gecis-dugmesi');
  let sira = 0;
  let zamanlayici;

  // Son üründen sonra başa, ilk üründen önce sona dönülür.
  function urunuGoster(yeniSira) {
    urunler[sira].hidden = true;
    sira = (yeniSira + urunler.length) % urunler.length;
    urunler[sira].hidden = false;
  }

  // Kullanıcı durdurana kadar geçiş her beş saniyede bir tekrarlanır.
  function gecisiBaslat() {
    zamanlayici = setInterval(() => urunuGoster(sira + 1), 5000);
    gecisDugmesi.textContent = 'Durdur';
  }

  function gecisiDurdur() {
    clearInterval(zamanlayici);
    zamanlayici = undefined;
    gecisDugmesi.textContent = 'Başlat';
  }

  document.getElementById('onceki-urun').addEventListener('click', () => {
    gecisiDurdur();
    urunuGoster(sira - 1);
  });
  document.getElementById('sonraki-urun').addEventListener('click', () => {
    gecisiDurdur();
    urunuGoster(sira + 1);
  });
  gecisDugmesi.addEventListener('click', () => {
    if (zamanlayici === undefined) gecisiBaslat();
    else gecisiDurdur();
  });

  // Hareketi azaltmayı seçen kullanıcı için geçiş elle başlatılır.
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) gecisiDurdur();
  else gecisiBaslat();
}

// Seçilen küçük fotoğrafın adresini ve açıklamasını büyük pencereye aktarır.
function galeriBuyutmeyiBaslat() {
  const pencere = document.getElementById('galeri-penceresi');
  if (!pencere) return;
  const buyukGorsel = document.getElementById('galeri-buyuk-gorsel');

  document.querySelectorAll('.galeri-dugmesi').forEach((dugme) => {
    dugme.addEventListener('click', () => {
      const gorsel = dugme.querySelector('img');
      buyukGorsel.src = gorsel.currentSrc || gorsel.src;
      buyukGorsel.alt = gorsel.alt;
      pencere.showModal();
    });
  });
}
