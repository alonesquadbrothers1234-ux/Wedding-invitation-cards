/**
 * Bengali Wedding Invitation — Interactive Logic
 * Includes:
 * 1. Intro envelope opening animation + wedding song playback
 * 2. Hero floating golden dust particle canvas
 * 3. Live Bengali numeral countdown timer
 * 4. Interactive Invitation Letter ("নিমন্ত্রণপত্র") open/close
 * 5. Polaroid story lightbox modal
 * 6. RSVP confirmation form with local persistence
 * 7. Smooth IntersectionObserver scroll reveals
 */

(function () {
  "use strict";

  const BENGALI_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

  function toBengaliDigits(value, minLength = 2) {
    const padded = String(Math.max(0, value)).padStart(minLength, "0");
    return padded.replace(/\d/g, (d) => BENGALI_DIGITS[Number(d)]);
  }

  /* ---------------------------------------------------------
     1. INTRO ENVELOPE OVERLAY & WEDDING SONG
     --------------------------------------------------------- */
  const introOverlay = document.getElementById("intro-overlay");
  const openIntroBtn = document.getElementById("open-intro-btn");
  const musicToggleBtn = document.getElementById("music-toggle");
  const weddingSong = document.getElementById("wedding-song");

  function startWeddingSong() {
    if (!weddingSong) return;
    weddingSong.play().catch((error) => {
      if (musicToggleBtn) musicToggleBtn.classList.remove("is-playing");
      console.error("Unable to play the wedding song:", error);
    });
  }

  function stopWeddingSong() {
    if (weddingSong) weddingSong.pause();
  }

  if (musicToggleBtn) {
    musicToggleBtn.addEventListener("click", () => {
      if (weddingSong && !weddingSong.paused) {
        stopWeddingSong();
      } else {
        startWeddingSong();
      }
    });
  }

  if (weddingSong && musicToggleBtn) {
    weddingSong.addEventListener("play", () => musicToggleBtn.classList.add("is-playing"));
    weddingSong.addEventListener("pause", () => musicToggleBtn.classList.remove("is-playing"));
    weddingSong.addEventListener("error", () => {
      musicToggleBtn.classList.remove("is-playing");
      console.error("Unable to load the wedding song:", weddingSong.currentSrc);
    });
  }

  if (openIntroBtn && introOverlay) {
    document.body.classList.add("locked");

    openIntroBtn.addEventListener("click", () => {
      openIntroBtn.classList.add("is-opening");
      startWeddingSong();

      window.setTimeout(() => {
        introOverlay.classList.add("is-hidden");
        document.body.classList.remove("locked");
      }, 650);
    });
  }

  /* ---------------------------------------------------------
     2. HERO GOLDEN DUST PARTICLES
     --------------------------------------------------------- */
  const canvas = document.getElementById("hero-particles");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    const particles = [];
    const PARTICLE_COUNT = 52;

    function resizeCanvas() {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    }

    function createParticle() {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.1 + 0.6,
        vy: -(Math.random() * 0.42 + 0.14),
        vx: (Math.random() - 0.5) * 0.25,
        alpha: Math.random() * 0.55 + 0.2,
      };
    }

    function initParticles() {
      resizeCanvas();
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i += 1) {
        particles.push(createParticle());
      }
    }

    function tickParticles() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;

        if (p.y < -10) {
          p.y = canvas.height + 10;
          p.x = Math.random() * canvas.width;
        }
        if (p.x < -10) p.x = canvas.width + 10;
        if (p.x > canvas.width + 10) p.x = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(246, 217, 146, ${p.alpha})`;
        ctx.fill();
      }
      window.requestAnimationFrame(tickParticles);
    }

    window.addEventListener("resize", resizeCanvas);
    initParticles();
    tickParticles();
  }

  /* ---------------------------------------------------------
     3. LIVE COUNTDOWN IN BENGALI NUMERALS
     --------------------------------------------------------- */
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");
  const secsEl = document.getElementById("cd-secs");

  // Wedding ceremony: ১৪ই মার্চ ২০২৭ at 6:30 PM
  const targetTimestamp = new Date(2027, 2, 14, 18, 30, 0).getTime();

  function updateCountdown() {
    const diff = Math.max(0, targetTimestamp - Date.now());
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    if (daysEl) daysEl.textContent = toBengaliDigits(days);
    if (hoursEl) hoursEl.textContent = toBengaliDigits(hours);
    if (minsEl) minsEl.textContent = toBengaliDigits(mins);
    if (secsEl) secsEl.textContent = toBengaliDigits(secs);
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  /* ---------------------------------------------------------
     4. INTERACTIVE INVITATION ENVELOPE ("নিমন্ত্রণপত্র")
     --------------------------------------------------------- */
  const letterBtn = document.getElementById("letter-envelope-btn");
  const formalCard = document.getElementById("formal-card");
  const closeLetterBtn = document.getElementById("close-letter-btn");

  if (letterBtn && formalCard) {
    letterBtn.addEventListener("click", () => {
      letterBtn.hidden = true;
      letterBtn.setAttribute("aria-expanded", "true");
      formalCard.hidden = false;
    });
  }

  if (closeLetterBtn && letterBtn && formalCard) {
    closeLetterBtn.addEventListener("click", () => {
      formalCard.hidden = true;
      letterBtn.hidden = false;
      letterBtn.setAttribute("aria-expanded", "false");
    });
  }

  /* ---------------------------------------------------------
     5. POLAROID GALLERY LIGHTBOX
     --------------------------------------------------------- */
  const polaroidCards = document.querySelectorAll(".polaroid-card");
  const modal = document.getElementById("polaroid-modal");
  const modalPhoto = document.getElementById("modal-photo");
  const modalTitle = document.getElementById("modal-title");
  const modalNote = document.getElementById("modal-note");
  const modalClose = document.getElementById("modal-close");

  function closePolaroidModal() {
    if (!modal) return;
    modal.hidden = true;
  }

  polaroidCards.forEach((card) => {
    card.addEventListener("click", () => {
      const cardPhoto = card.querySelector(".polaroid-photo img");
      if (!modal || !modalPhoto || !cardPhoto || !modalTitle || !modalNote) return;
      modalPhoto.src = cardPhoto.src;
      modalPhoto.alt = cardPhoto.alt;
      modalTitle.textContent = card.dataset.title || "";
      modalNote.textContent = card.dataset.note || "";
      modal.hidden = false;
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closePolaroidModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closePolaroidModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal && !modal.hidden) {
      closePolaroidModal();
    }
  });

  /* ---------------------------------------------------------
     6. SCROLL REVEAL OBSERVER
     --------------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }
})();
