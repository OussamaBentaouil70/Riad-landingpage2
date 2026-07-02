
  // Initialize Lucide icons
  lucide.createIcons();

  // Header scroll
  const header = document.getElementById('header');
  const backTop = document.getElementById('back-top');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
      backTop.classList.remove('opacity-0', 'pointer-events-none');
    } else {
      header.classList.remove('scrolled');
      backTop.classList.add('opacity-0', 'pointer-events-none');
    }
  });

  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Mobile menu
  const mobileMenu = document.getElementById('mobile-menu');
  document.getElementById('menu-toggle').addEventListener('click', () => mobileMenu.classList.add('open'));
  document.getElementById('menu-close').addEventListener('click', () => mobileMenu.classList.remove('open'));
  document.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.remove('open'));
  });

  // Fade up animation
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

  // Service cards
  document.querySelectorAll('.service-card').forEach(card => {
    card.addEventListener('click', () => card.classList.toggle('open'));
  });

  // FAQ
  document.querySelectorAll('.faq-item').forEach(item => {
    item.querySelector('button').addEventListener('click', () => item.classList.toggle('open'));
  });

  // Gallery Lightbox
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.kenburns-img').forEach(item => {
    item.addEventListener('click', () => {
      const largeSrc = item.getAttribute('data-large') || item.querySelector('img').src;
      const altText = item.querySelector('img').alt;
      lightboxImg.src = largeSrc;
      lightboxImg.alt = altText;
      lightbox.classList.add('open');
    });
  });

  const closeLightbox = () => {
    lightbox.classList.remove('open');
    setTimeout(() => {
      lightboxImg.src = '';
    }, 500);
  };

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox || e.target === lightboxClose || e.target.closest('#lightbox-close')) {
      closeLightbox();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('open')) {
      closeLightbox();
    }
  });

  // Testimonial typing on hover
  document.querySelectorAll('.testimonial-card').forEach(card => {
    const textEl = card.querySelector('.testimonial-text');
    const cursor = card.querySelector('.typing-cursor');
    const fullText = textEl.dataset.full;
    const excerpt = fullText.slice(0, 65) + '…';
    textEl.textContent = excerpt;
    let interval = null;
    let isTyping = false;

    const typeOut = () => {
      if (isTyping) return;
      isTyping = true;
      textEl.textContent = '';
      cursor.style.display = 'inline-block';
      let i = 0;
      interval = setInterval(() => {
        if (i < fullText.length) {
          textEl.textContent += fullText[i];
          i++;
        } else {
          clearInterval(interval);
          setTimeout(() => {
            cursor.style.display = 'none';
            isTyping = false;
          }, 1800);
        }
      }, 22);
    };

    card.addEventListener('mouseenter', typeOut);
    card.addEventListener('click', typeOut);
  });

  // Date defaults
  const today = new Date();
  const tomorrow = new Date(today.getTime() + 86400000);
  const nextWeek = new Date(today.getTime() + 7 * 86400000);
  const tenDays = new Date(today.getTime() + 10 * 86400000);
  const fmtDate = (d) => d.toISOString().split('T')[0];

  document.querySelectorAll('input[type="date"]').forEach(input => {
    input.min = fmtDate(tomorrow);
  });

  const heroCheckin = document.getElementById('hero-checkin');
  const heroCheckout = document.getElementById('hero-checkout');
  if (heroCheckin && heroCheckout) {
    heroCheckin.value = fmtDate(nextWeek);
    heroCheckout.value = fmtDate(tenDays);
    heroCheckout.min = fmtDate(nextWeek);
    heroCheckin.addEventListener('change', () => { heroCheckout.min = heroCheckin.value; });
  }

  const cCheckin = document.getElementById('c-checkin');
  const cCheckout = document.getElementById('c-checkout');
  if (cCheckin && cCheckout) {
    cCheckin.value = fmtDate(nextWeek);
    cCheckout.value = fmtDate(tenDays);
    cCheckout.min = fmtDate(nextWeek);
    cCheckin.addEventListener('change', () => { cCheckout.min = cCheckin.value; });
  }

  // Form validation
  function validateForm(form, messageEl, successMsg) {
    const required = form.querySelectorAll('[required]');
    let valid = true;
    let firstError = '';

    required.forEach(field => {
      const wrapper = field.closest('.field');
      if (wrapper) wrapper.classList.remove('error');
      if (!field.value.trim()) {
        if (wrapper) wrapper.classList.add('error');
        valid = false;
        if (!firstError) firstError = 'Please complete all required fields.';
      } else if (field.type === 'email') {
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(field.value)) {
          if (wrapper) wrapper.classList.add('error');
          valid = false;
          if (!firstError) firstError = 'Please enter a valid email address.';
        }
      }
    });

    const checkin = form.querySelector('[name="checkin"]');
    const checkout = form.querySelector('[name="checkout"]');
    if (checkin && checkout && checkin.value && checkout.value) {
      if (new Date(checkout.value) <= new Date(checkin.value)) {
        const wrapper = checkout.closest('.field');
        if (wrapper) wrapper.classList.add('error');
        valid = false;
        if (!firstError) firstError = 'Check-out must be after check-in.';
      }
    }

    if (!valid) {
      messageEl.textContent = firstError;
      messageEl.style.color = 'var(--terracotta-deep)';
      return false;
    }
    messageEl.textContent = successMsg;
    messageEl.style.color = 'var(--sage-dark)';
    form.reset();
    if (form.id === 'hero-form') {
      heroCheckin.value = fmtDate(nextWeek);
      heroCheckout.value = fmtDate(tenDays);
    } else if (form.id === 'contact-form') {
      cCheckin.value = fmtDate(nextWeek);
      cCheckout.value = fmtDate(tenDays);
    }
    return true;
  }

  const heroForm = document.getElementById('hero-form');
  heroForm.addEventListener('submit', (e) => {
    e.preventDefault();
    validateForm(heroForm, document.getElementById('hero-form-message'), 'Thank you. We will write to you within 24 hours.');
  });

  const contactForm = document.getElementById('contact-form');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    validateForm(contactForm, document.getElementById('contact-form-message'), 'Your request has been received. We will be in touch very soon.');
  });

  // Ambient sound — opt-in, plays once
  let audioContext = null;
  let audioStarted = false;
  let audioToastShown = false;

  function createAmbientSound() {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const masterGain = audioContext.createGain();
    masterGain.gain.value = 0;
    masterGain.connect(audioContext.destination);

    const filter = audioContext.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 700;
    filter.Q.value = 0.5;
    filter.connect(masterGain);

    // Soft A minor chord
    const notes = [
      { freq: 110, gain: 0.06 },
      { freq: 164.81, gain: 0.04 },
      { freq: 220, gain: 0.03 },
      { freq: 261.63, gain: 0.025 },
      { freq: 329.63, gain: 0.018 }
    ];

    notes.forEach((note, i) => {
      const osc = audioContext.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = note.freq;
      const gain = audioContext.createGain();
      gain.gain.value = note.gain;

      // Slow LFO for breathing modulation
      const lfo = audioContext.createOscillator();
      lfo.frequency.value = 0.08 + i * 0.02;
      const lfoGain = audioContext.createGain();
      lfoGain.gain.value = note.gain * 0.5;
      lfo.connect(lfoGain);
      lfoGain.connect(gain.gain);

      osc.connect(gain);
      gain.connect(filter);
      osc.start();
      lfo.start();
    });

    masterGain.gain.linearRampToValueAtTime(0.35, audioContext.currentTime + 3);
  }

  window.addEventListener('scroll', () => {
    if (!audioToastShown && window.scrollY > window.innerHeight * 0.5) {
      audioToastShown = true;
      setTimeout(() => document.getElementById('audio-toast').classList.add('show'), 800);
    }
  });

  document.getElementById('audio-accept').addEventListener('click', () => {
    if (!audioStarted) {
      audioStarted = true;
      try { createAmbientSound(); } catch(e) { /* audio not supported */ }
    }
    document.getElementById('audio-toast').classList.remove('show');
  });

  document.getElementById('audio-decline').addEventListener('click', () => {
    document.getElementById('audio-toast').classList.remove('show');
  });

  // Smooth anchor scrolling
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
