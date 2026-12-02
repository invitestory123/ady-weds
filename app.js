(function () {
  "use strict";

  const WEDDING_CONFIG = {
    couple: "Alex & Jordan",
    targetIso: "2026-10-24T17:00:00+05:30",
    venue: "The Crystal Pavilion",
    location: "Marine Drive Waterfront, Kochi, Kerala",
    whatsappNumber: "919876543210",
  };

  // DOM References
  const container = document.getElementById("invitationContainer");
  const invitationOverlay = document.getElementById("invitationOverlay");
  const contentScrollable = document.getElementById("contentScrollable");
  const tapOverlay = document.getElementById("tapOverlay");
  const replayBtn = document.getElementById("replayBtn");

  const themeToggleBtn = document.getElementById("themeToggleBtn");
  const themeToggleLabel = document.getElementById("themeToggleLabel");
  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const audioIconOff = document.getElementById("audioIconOff");
  const audioIconOn = document.getElementById("audioIconOn");

  const scratchCanvas = document.getElementById("scratchCanvas");
  const quickRevealBtn = document.getElementById("quickRevealBtn");
  const confettiCanvas = document.getElementById("confettiCanvas");

  const addToCalendarBtn = document.getElementById("addToCalendarBtn");
  const openMapBtn = document.getElementById("openMapBtn");
  const rsvpBtn = document.getElementById("rsvpBtn");
  const rsvpForm = document.getElementById("rsvpForm");
  const rsvpConfirmation = document.getElementById("rsvpConfirmation");
  const whatsappDirectLink = document.getElementById("whatsappDirectLink");
  const toastNotice = document.getElementById("toastNotice");

  let openTimerId = null;
  let dateRevealed = false;
  let isScratching = false;
  let toastTimeoutId = null;

  /* =====================================================
     1. Toast Helper
     ===================================================== */
  function showToast(message) {
    if (!toastNotice) return;
    toastNotice.textContent = message;
    toastNotice.hidden = false;
    clearTimeout(toastTimeoutId);
    toastTimeoutId = setTimeout(() => {
      toastNotice.hidden = true;
    }, 2800);
  }

  /* =====================================================
     2. Sky Lanterns & Ambient Light Dust Particles
     ===================================================== */
  function spawnSkyLanterns() {
    const host = document.getElementById("floatingLanterns");
    if (!host) return;
    host.innerHTML = "";
    const depths = ["depth-far", "depth-mid", "depth-near"];

    for (let i = 0; i < 22; i++) {
      const el = document.createElement("div");
      const depth = depths[i % 3];
      const baseSize = depth === "depth-far" ? 12 : depth === "depth-mid" ? 18 : 24;
      const width = baseSize + Math.random() * 7;
      const height = width * 1.28;

      el.className = `sky-lantern ${depth}`;
      el.style.width = `${width.toFixed(1)}px`;
      el.style.height = `${height.toFixed(1)}px`;
      el.style.left = `${(4 + Math.random() * 90).toFixed(1)}%`;
      el.style.setProperty("--dur", `${(11 + Math.random() * 8).toFixed(1)}s`);
      el.style.setProperty("--sway-dur", `${(3.2 + Math.random() * 2.8).toFixed(1)}s`);
      el.style.setProperty("--delay", `${(-Math.random() * 12).toFixed(1)}s`);
      host.appendChild(el);
    }
  }

  function spawnLightDust() {
    const host = document.getElementById("lightDustParticles");
    if (!host) return;
    host.innerHTML = "";

    for (let i = 0; i < 30; i++) {
      const speck = document.createElement("span");
      const size = 2 + Math.random() * 3.5;
      speck.className = "dust-speck";
      speck.style.width = `${size.toFixed(1)}px`;
      speck.style.height = `${size.toFixed(1)}px`;
      speck.style.left = `${(Math.random() * 100).toFixed(1)}%`;
      speck.style.top = `${(Math.random() * 100).toFixed(1)}%`;
      speck.style.setProperty("--dx", `${(-16 + Math.random() * 32).toFixed(1)}px`);
      speck.style.setProperty("--dy", `${(-36 + Math.random() * 18).toFixed(1)}px`);
      speck.style.setProperty("--dur", `${(4.5 + Math.random() * 4.5).toFixed(1)}s`);
      speck.style.setProperty("--delay", `${(-Math.random() * 6).toFixed(1)}s`);
      host.appendChild(speck);
    }
  }

  /* =====================================================
     3. Gentle Web Audio Romantic Harp Arpeggio
     ===================================================== */
  const RomanticAudio = {
    ctx: null,
    isPlaying: false,
    stepTimer: null,
    stepIdx: 0,
    // D major Canon-inspired arpeggio frequencies (Hz)
    notes: [
      293.66, 369.99, 440.0, 587.33,
      220.0, 277.18, 329.63, 440.0,
      246.94, 293.66, 369.99, 493.88,
      185.0, 220.0, 277.18, 369.99,
      196.0, 246.94, 293.66, 392.0,
      146.83, 220.0, 293.66, 369.99,
      196.0, 246.94, 293.66, 392.0,
      220.0, 277.18, 329.63, 440.0,
    ],

    playNote(freq) {
      if (!this.ctx || !this.isPlaying) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const harmonic = this.ctx.createOscillator();
      const gain = this.ctx.createGain();

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now);

      harmonic.type = "triangle";
      harmonic.frequency.setValueAtTime(freq * 2, now);

      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.linearRampToValueAtTime(0.045, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.85);

      osc.connect(gain);
      harmonic.connect(gain);
      gain.connect(this.ctx.destination);

      osc.start(now);
      harmonic.start(now);
      osc.stop(now + 1.9);
      harmonic.stop(now + 1.9);
    },

    start() {
      if (this.isPlaying) return;
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) {
        showToast("Audio is unavailable in this browser");
        return;
      }
      if (!this.ctx) {
        this.ctx = new AudioCtx();
      }
      if (this.ctx.state === "suspended") {
        this.ctx.resume();
      }
      this.isPlaying = true;
      this.syncUI();

      this.playNote(this.notes[this.stepIdx % this.notes.length]);
      this.stepIdx += 1;

      this.stepTimer = setInterval(() => {
        if (!this.isPlaying) return;
        this.playNote(this.notes[this.stepIdx % this.notes.length]);
        this.stepIdx += 1;
      }, 650);
    },

    stop() {
      this.isPlaying = false;
      clearInterval(this.stepTimer);
      this.stepTimer = null;
      this.syncUI();
    },

    toggle() {
      if (this.isPlaying) {
        this.stop();
      } else {
        this.start();
      }
    },

    syncUI() {
      if (!audioToggleBtn) return;
      audioToggleBtn.classList.toggle("is-playing", this.isPlaying);
      audioToggleBtn.setAttribute("aria-pressed", String(this.isPlaying));
      if (audioIconOn) audioIconOn.classList.toggle("is-hidden", !this.isPlaying);
      if (audioIconOff) audioIconOff.classList.toggle("is-hidden", this.isPlaying);
    },
  };

  /* =====================================================
     4. Gate Opening & Replay Choreography
     ===================================================== */
  function openInvitation() {
    if (container.classList.contains("is-opening") || container.classList.contains("is-opened")) {
      return;
    }

    container.classList.add("is-opening");
    clearTimeout(openTimerId);

    openTimerId = setTimeout(() => {
      container.classList.remove("is-opening");
      container.classList.add("is-opened");
      invitationOverlay.setAttribute("aria-hidden", "false");
      if (contentScrollable) {
        contentScrollable.scrollTop = 0;
      }
      if (!dateRevealed) {
        initScratchSurface();
      }
    }, 2350);
  }

  function replayDoorOpening() {
    clearTimeout(openTimerId);
    container.classList.remove("is-opened", "is-opening");
    invitationOverlay.setAttribute("aria-hidden", "true");
    resetScratchHeart();
  }

  /* =====================================================
     5. Heart Scratch-to-Reveal & 70-Piece Confetti Burst
     ===================================================== */
  function initScratchSurface() {
    if (!scratchCanvas || dateRevealed) return;
    const wrapper = scratchCanvas.parentElement;
    if (!wrapper) return;

    const rect = wrapper.getBoundingClientRect();
    const w = Math.max(200, Math.round(rect.width || 238));
    const h = Math.max(180, Math.round(rect.height || 214));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    scratchCanvas.width = w * dpr;
    scratchCanvas.height = h * dpr;

    const ctx = scratchCanvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    // Metallic gold foil fill
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#e5c158");
    grad.addColorStop(0.32, "#fff4d0");
    grad.addColorStop(0.68, "#d4a338");
    grad.addColorStop(1, "#a67c1e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // 160 translucent sparkle flecks
    for (let i = 0; i < 160; i++) {
      const sx = Math.random() * w;
      const sy = Math.random() * h;
      const sr = 0.6 + Math.random() * 1.9;
      ctx.fillStyle = `rgba(255, 255, 255, ${(0.18 + Math.random() * 0.32).toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // Prompt typography
    ctx.fillStyle = "rgba(10, 10, 15, 0.78)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '600 13px "Cormorant Garamond", serif';
    ctx.fillText("♡ SCRATCH TO REVEAL ♡", w / 2, h * 0.41);

    ctx.font = 'italic 500 12px "Cormorant Garamond", serif';
    ctx.fillText("our special day", w / 2, h * 0.52);
  }

  function scratchAt(clientX, clientY) {
    if (!scratchCanvas || dateRevealed) return;
    const rect = scratchCanvas.getBoundingClientRect();
    const x = clientX - rect.left;
    const y = clientY - rect.top;
    const ctx = scratchCanvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();

    checkScratchProgress(ctx);
  }

  function checkScratchProgress(ctx) {
    if (dateRevealed || !scratchCanvas) return;
    const { width, height } = scratchCanvas;
    if (!width || !height) return;

    const pixels = ctx.getImageData(0, 0, width, height).data;
    let total = 0;
    let cleared = 0;

    // Sample every 16th pixel for fast progress estimation
    for (let i = 3; i < pixels.length; i += 64) {
      total += 1;
      if (pixels[i] < 40) cleared += 1;
    }

    if (total > 0 && cleared / total > 0.35) {
      revealDate();
    }
  }

  function revealDate() {
    if (dateRevealed) return;
    dateRevealed = true;
    if (scratchCanvas) {
      scratchCanvas.classList.add("is-revealed");
    }
    if (quickRevealBtn) {
      quickRevealBtn.classList.add("is-hidden-revealed");
    }
    launchConfettiBurst();
  }

  function resetScratchHeart() {
    dateRevealed = false;
    if (scratchCanvas) {
      scratchCanvas.classList.remove("is-revealed");
    }
    if (quickRevealBtn) {
      quickRevealBtn.classList.remove("is-hidden-revealed");
    }
    initScratchSurface();
  }

  function launchConfettiBurst() {
    if (!confettiCanvas || !container) return;
    const rect = container.getBoundingClientRect();
    const w = rect.width || 360;
    const h = rect.height || 640;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    confettiCanvas.width = w * dpr;
    confettiCanvas.height = h * dpr;
    const ctx = confettiCanvas.getContext("2d");
    if (!ctx) return;

    const palette = ["#fff6d5", "#f5d77f", "#d4a338", "#e8d2ab", "#ffffff"];
    const originX = w / 2;
    const originY = h * 0.44;

    const pieces = Array.from({ length: 70 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 5.8;
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.6,
        size: 3.5 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vRot: -0.14 + Math.random() * 0.28,
        color: palette[Math.floor(Math.random() * palette.length)],
        life: 1,
      };
    });

    function frame() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.life -= 0.013;

        if (p.life > 0) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.life);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.65);
          ctx.restore();
        }
      }

      if (alive) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    }

    requestAnimationFrame(frame);
  }

  /* =====================================================
     6. Live Countdown Timer
     ===================================================== */
  function updateCountdown() {
    const target = new Date(WEDDING_CONFIG.targetIso).getTime();
    const diff = Math.max(0, target - Date.now());

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    const pad = (n) => String(n).padStart(2, "0");
    document.getElementById("cdDays").textContent = pad(days);
    document.getElementById("cdHours").textContent = pad(hours);
    document.getElementById("cdMins").textContent = pad(mins);
    document.getElementById("cdSecs").textContent = pad(secs);
  }

  /* =====================================================
     7. Calendar (.ics) Download & Modals
     ===================================================== */
  function downloadCalendarInvite() {
    const icsLines = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//InviteStory//Ivory Elegance//EN",
      "BEGIN:VEVENT",
      "UID:alex-jordan-ivory-elegance-2026@invitestory",
      "DTSTAMP:20261001T120000Z",
      "DTSTART:20261024T113000Z",
      "DTEND:20261024T173000Z",
      "SUMMARY:Alex & Jordan Wedding Celebration",
      `LOCATION:${WEDDING_CONFIG.venue}, ${WEDDING_CONFIG.location}`,
      "DESCRIPTION:Join us as we celebrate the marriage of Alex & Jordan. Dress code: Cocktail Attire.",
      "END:VEVENT",
      "END:VCALENDAR",
    ];
    const blob = new Blob([icsLines.join("\r\n")], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "alex-and-jordan-wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Calendar invite downloaded");
  }

  function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = false;
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
  }

  /* =====================================================
     8. Event Bindings & Init
     ===================================================== */
  function bindEvents() {
    if (tapOverlay) {
      tapOverlay.addEventListener("click", openInvitation);
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", replayDoorOpening);
    }

    if (audioToggleBtn) {
      audioToggleBtn.addEventListener("click", () => RomanticAudio.toggle());
    }

    if (themeToggleBtn && container) {
      themeToggleBtn.addEventListener("click", () => {
        const current = container.getAttribute("data-layout");
        const next = current === "royal" ? "ivory" : "royal";
        container.setAttribute("data-layout", next);
        document.body.classList.toggle("theme-ivory-active", next === "ivory");
        if (themeToggleLabel) {
          themeToggleLabel.textContent = next === "royal" ? "Royal Velvet" : "Ivory Classic";
        }
      });
    }

    if (scratchCanvas) {
      scratchCanvas.addEventListener("pointerdown", (e) => {
        isScratching = true;
        scratchCanvas.setPointerCapture(e.pointerId);
        scratchAt(e.clientX, e.clientY);
      });

      scratchCanvas.addEventListener("pointermove", (e) => {
        if (!isScratching) return;
        scratchAt(e.clientX, e.clientY);
      });

      const stopScratch = () => {
        isScratching = false;
      };
      scratchCanvas.addEventListener("pointerup", stopScratch);
      scratchCanvas.addEventListener("pointercancel", stopScratch);
    }

    if (quickRevealBtn) {
      quickRevealBtn.addEventListener("click", revealDate);
    }

    if (addToCalendarBtn) {
      addToCalendarBtn.addEventListener("click", downloadCalendarInvite);
    }

    if (openMapBtn) {
      openMapBtn.addEventListener("click", () => openModal("mapModal"));
    }

    if (rsvpBtn) {
      rsvpBtn.addEventListener("click", () => openModal("rsvpModal"));
    }

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeModal(btn.getAttribute("data-close-modal"));
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) {
          backdrop.hidden = true;
        }
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => {
          m.hidden = true;
        });
      }
    });

    if (rsvpForm) {
      rsvpForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = (document.getElementById("rsvpName").value || "").trim();
        const status = document.getElementById("rsvpStatus").value;
        const guests = document.getElementById("rsvpGuests").value || "1";
        const note = (document.getElementById("rsvpNote").value || "").trim();

        const msg = `Hi! ${name} (${status}, ${guests} guest${guests === "1" ? "" : "s"}) for ${WEDDING_CONFIG.couple}'s wedding.${note ? ` Note: ${note}` : ""}`;
        if (whatsappDirectLink) {
          whatsappDirectLink.href = `https://wa.me/${WEDDING_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
        }

        if (rsvpConfirmation) {
          rsvpConfirmation.textContent = `Thank you, ${name}! Your response (${status}) has been recorded.`;
          rsvpConfirmation.hidden = false;
        }
        showToast("RSVP confirmed");
      });
    }

    window.addEventListener("resize", () => {
      if (!dateRevealed && container.classList.contains("is-opened")) {
        initScratchSurface();
      }
    });
  }

  function init() {
    if (window.IvoryArtwork) {
      window.IvoryArtwork.init();
    }
    spawnSkyLanterns();
    spawnLightDust();
    initScratchSurface();
    updateCountdown();
    setInterval(updateCountdown, 1000);
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
