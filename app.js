(function () {
  "use strict";

  const WEDDING_CONFIG = {
    couple: "Aditya Tewari & Denitsa Dimova Tewari",
    targetIso: "2027-05-16T12:00:00+02:00",
    venue: "Schloss Philippsruhe",
    location: "Hanau, Germany",
    mapUrl: "https://share.google/pizE4mg2mcat98FrP",
  };

  const doorPoster = document.getElementById("doorPoster");
  const doorHeroWrap = document.getElementById("doorHeroWrap");
  const doorVideo = document.getElementById("doorVideo");
  const staticFrameCanvas = document.getElementById("staticFrameCanvas");
  const tapOverlay = document.getElementById("tapOverlay");
  const floatingLanterns = document.getElementById("floatingLanterns");
  const invitationOverlay = document.getElementById("invitationOverlay");
  const contentScrollable = document.getElementById("contentScrollable");

  const audioToggleBtn = document.getElementById("audioToggleBtn");
  const audioIconOff = document.getElementById("audioIconOff");
  const audioIconOn = document.getElementById("audioIconOn");
  const bgmAudio = document.getElementById("bgmAudio");

  const scratchCanvas = document.getElementById("scratchCanvas");
  const quickRevealBtn = document.getElementById("quickRevealBtn");
  const confettiCanvas = document.getElementById("confettiCanvas");

  const addToCalendarBtn = document.getElementById("addToCalendarBtn");
  const openMapBtn = document.getElementById("openMapBtn");
  const openRsvpBtn = document.getElementById("openRsvpBtn");
  const replayBtn = document.getElementById("replayBtn");
  const toastNotice = document.getElementById("toastNotice");

  let userMuted = false;
  let isPlayingBgm = false;
  let isOpeningOrOpened = false;
  let dateRevealed = false;
  let isScratching = false;
  let revealFallbackTimer = null;
  let toastTimer = null;

  /* =====================================================
     1. Toast & BGM Audio Control
     ===================================================== */
  function showToast(msg) {
    if (!toastNotice) return;
    toastNotice.textContent = msg;
    toastNotice.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastNotice.hidden = true;
    }, 2600);
  }

  function syncAudioUI() {
    const active = isPlayingBgm && !userMuted;
    if (doorVideo) {
      doorVideo.muted = true;
    }
    if (audioToggleBtn) {
      audioToggleBtn.classList.toggle("is-playing", active);
      audioToggleBtn.setAttribute("aria-pressed", String(active));
    }
    if (audioIconOn) audioIconOn.classList.toggle("is-hidden", !active);
    if (audioIconOff) audioIconOff.classList.toggle("is-hidden", active);
  }

  function startBgm() {
    if (!bgmAudio || userMuted) return;
    bgmAudio.muted = false;
    bgmAudio.volume = 0.7;
    const p = bgmAudio.play();
    if (p && typeof p.then === "function") {
      p.then(() => {
        isPlayingBgm = true;
        syncAudioUI();
      }).catch(() => {
        isPlayingBgm = false;
        syncAudioUI();
      });
    } else {
      isPlayingBgm = !bgmAudio.paused;
      syncAudioUI();
    }
  }

  function toggleBgm() {
    if (!bgmAudio) return;
    if (isPlayingBgm && !userMuted) {
      userMuted = true;
      bgmAudio.pause();
      isPlayingBgm = false;
      syncAudioUI();
    } else {
      userMuted = false;
      startBgm();
    }
  }

  /* =====================================================
     2. Floating Sky Lanterns (.lantern-item)
     ===================================================== */
  function spawnSkyLanterns() {
    if (!floatingLanterns) return;
    floatingLanterns.innerHTML = "";
    const depths = ["depth-far", "depth-mid", "depth-near"];

    for (let i = 0; i < 22; i++) {
      const item = document.createElement("div");
      const depth = depths[i % 3];
      item.className = `lantern-item ${depth}`;
      item.style.left = `${(4 + Math.random() * 88).toFixed(1)}%`;
      item.style.animationDuration = `${(11 + Math.random() * 9).toFixed(1)}s`;
      item.style.animationDelay = `${(-Math.random() * 14).toFixed(1)}s`;
      item.style.setProperty("--sway-x", `${(10 + Math.random() * 16).toFixed(1)}px`);
      item.style.setProperty("--rot-deg", `${(2 + Math.random() * 4).toFixed(1)}deg`);

      const paper = document.createElement("div");
      paper.className = "lantern-paper";

      const flame = document.createElement("div");
      flame.className = "lantern-core-flame";
      paper.appendChild(flame);

      const tassel = document.createElement("div");
      tassel.className = "lantern-tassel";

      item.appendChild(paper);
      item.appendChild(tassel);
      floatingLanterns.appendChild(item);
    }
  }

  /* =====================================================
     3. Door Reveal Video -> Static Final Frame -> Royal Card
     ===================================================== */
  function freezeLastVideoFrame() {
    if (!staticFrameCanvas || !doorVideo) return;
    const vw = doorVideo.videoWidth || 720;
    const vh = doorVideo.videoHeight || 1280;
    staticFrameCanvas.width = vw;
    staticFrameCanvas.height = vh;

    const ctx = staticFrameCanvas.getContext("2d");
    if (ctx) {
      try {
        ctx.drawImage(doorVideo, 0, 0, vw, vh);
      } catch (_) {
        // Ignore if video frame isn't ready yet
      }
    }
    staticFrameCanvas.classList.add("active");
    doorVideo.classList.remove("playing", "active");
  }

  function showInsideCard() {
    if (floatingLanterns) floatingLanterns.classList.add("revealed");
    if (invitationOverlay) {
      invitationOverlay.classList.add("revealed");
      invitationOverlay.setAttribute("aria-hidden", "false");
    }
    if (contentScrollable) {
      contentScrollable.scrollTop = 0;
    }
    if (!dateRevealed) {
      initScratchSurface();
    }
  }

  function openInvitation() {
    if (isOpeningOrOpened) return;
    isOpeningOrOpened = true;

    startBgm();
    if (tapOverlay) tapOverlay.classList.add("fade-out");
    if (doorPoster) doorPoster.classList.add("fade-out");
    if (doorHeroWrap) doorHeroWrap.classList.add("fade-out");

    if (doorVideo) {
      doorVideo.currentTime = 0;
      doorVideo.muted = true;
      doorVideo.classList.add("playing", "active");

      const playPromise = doorVideo.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          showInsideCard();
        });
      }

      clearTimeout(revealFallbackTimer);
      revealFallbackTimer = setTimeout(() => {
        if (!invitationOverlay.classList.contains("revealed")) {
          freezeLastVideoFrame();
          showInsideCard();
        }
      }, 9500);
    } else {
      showInsideCard();
    }
  }

  function replayDoorOpening() {
    clearTimeout(revealFallbackTimer);
    isOpeningOrOpened = false;

    if (invitationOverlay) {
      invitationOverlay.classList.remove("revealed");
      invitationOverlay.setAttribute("aria-hidden", "true");
    }
    if (floatingLanterns) floatingLanterns.classList.remove("revealed");
    if (staticFrameCanvas) staticFrameCanvas.classList.remove("active");
    if (doorVideo) {
      doorVideo.pause();
      doorVideo.currentTime = 0;
      doorVideo.classList.remove("playing", "active");
    }
    if (doorPoster) doorPoster.classList.remove("fade-out");
    if (doorHeroWrap) doorHeroWrap.classList.remove("fade-out");
    if (tapOverlay) tapOverlay.classList.remove("fade-out");

    resetScratchHeart();
  }

  /* =====================================================
     4. Heart Scratch-to-Reveal & 70-Piece Confetti Burst
     ===================================================== */
  function initScratchSurface() {
    if (!scratchCanvas || dateRevealed) return;
    const container = scratchCanvas.parentElement;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const w = Math.max(200, Math.round(rect.width || 240));
    const h = Math.max(180, Math.round(rect.height || 216));
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    scratchCanvas.width = w * dpr;
    scratchCanvas.height = h * dpr;

    const ctx = scratchCanvas.getContext("2d");
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.globalCompositeOperation = "source-over";

    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#e5c158");
    grad.addColorStop(0.35, "#fff4d0");
    grad.addColorStop(0.7, "#d4a338");
    grad.addColorStop(1, "#a67c1e");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    for (let i = 0; i < 160; i++) {
      ctx.fillStyle = "rgba(255, 255, 255, 0.35)";
      ctx.beginPath();
      ctx.arc(Math.random() * w, Math.random() * h, 0.7 + Math.random() * 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "rgba(10, 10, 15, 0.75)";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = '600 13px "Cormorant Garamond", serif';
    ctx.fillText("♡ SCRATCH TO REVEAL ♡", w / 2, h * 0.42);
    ctx.font = 'italic 500 12px "Cormorant Garamond", serif';
    ctx.fillText("our special day", w / 2, h * 0.53);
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

    const { width, height } = scratchCanvas;
    if (!width || !height) return;
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let total = 0;
    let cleared = 0;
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
    if (scratchCanvas) scratchCanvas.classList.add("fade-out");
    if (quickRevealBtn) quickRevealBtn.classList.add("is-hidden-revealed");
    launchConfettiBurst();
  }

  function resetScratchHeart() {
    dateRevealed = false;
    if (scratchCanvas) scratchCanvas.classList.remove("fade-out");
    if (quickRevealBtn) quickRevealBtn.classList.remove("is-hidden-revealed");
    initScratchSurface();
  }

  function launchConfettiBurst() {
    const card = document.getElementById("invitationContainer");
    if (!confettiCanvas || !card) return;
    const rect = card.getBoundingClientRect();
    const w = rect.width || 360;
    const h = rect.height || 640;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    confettiCanvas.width = w * dpr;
    confettiCanvas.height = h * dpr;
    const ctx = confettiCanvas.getContext("2d");
    if (!ctx) return;

    const colors = ["#fff6d5", "#f5d77f", "#d4a338", "#ffffff", "#e5c158"];
    const pieces = Array.from({ length: 70 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 5.6;
      return {
        x: w / 2,
        y: h * 0.44,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2.4,
        size: 3.5 + Math.random() * 4.5,
        rot: Math.random() * Math.PI * 2,
        vRot: -0.14 + Math.random() * 0.28,
        color: colors[Math.floor(Math.random() * colors.length)],
        life: 1,
      };
    });

    function tick() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);
      let alive = false;
      for (const p of pieces) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.14;
        p.vx *= 0.985;
        p.rot += p.vRot;
        p.life -= 0.014;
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
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, w, h);
      }
    }

    requestAnimationFrame(tick);
  }

  /* =====================================================
     5. Live Countdown & Calendar Export
     ===================================================== */
  function updateCountdown() {
    const target = new Date(WEDDING_CONFIG.targetIso).getTime();
    const diff = Math.max(0, target - Date.now());
    const pad = (n) => String(n).padStart(2, "0");

    document.getElementById("cdDays").textContent = pad(Math.floor(diff / 86400000));
    document.getElementById("cdHours").textContent = pad(Math.floor((diff / 3600000) % 24));
    document.getElementById("cdMins").textContent = pad(Math.floor((diff / 60000) % 60));
    document.getElementById("cdSecs").textContent = pad(Math.floor((diff / 1000) % 60));
  }

  function downloadCalendarInvite() {
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//InviteStory//Ivory Elegance//EN",
      "BEGIN:VEVENT",
      "UID:aditya-denitsa-ivory-elegance-2027@invitestory",
      "DTSTAMP:20261202T100000Z",
      "DTSTART;VALUE=DATE:20270516",
      "DTEND;VALUE=DATE:20270517",
      `SUMMARY:${WEDDING_CONFIG.couple} Wedding — Save the Date`,
      `LOCATION:${WEDDING_CONFIG.venue} (${WEDDING_CONFIG.mapUrl})`,
      "DESCRIPTION:Save the date for the wedding celebration of Aditya Tewari & Denitsa Dimova Tewari. Timing to follow with the formal invitation.",
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\r\n");

    const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "aditya-and-denitsa-wedding.ics";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Calendar invite downloaded");
  }

  /* =====================================================
     6. Bindings & Boot
     ===================================================== */
  function bindEvents() {
    if (tapOverlay) {
      tapOverlay.addEventListener("click", openInvitation);
      tapOverlay.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openInvitation();
        }
      });
    }

    if (doorVideo) {
      doorVideo.addEventListener("ended", () => {
        clearTimeout(revealFallbackTimer);
        freezeLastVideoFrame();
        showInsideCard();
      });
    }

    if (replayBtn) {
      replayBtn.addEventListener("click", replayDoorOpening);
    }

    if (audioToggleBtn) {
      audioToggleBtn.addEventListener("click", toggleBgm);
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
      const stop = () => {
        isScratching = false;
      };
      scratchCanvas.addEventListener("pointerup", stop);
      scratchCanvas.addEventListener("pointercancel", stop);
    }

    if (quickRevealBtn) {
      quickRevealBtn.addEventListener("click", revealDate);
    }

    if (addToCalendarBtn) {
      addToCalendarBtn.addEventListener("click", downloadCalendarInvite);
    }

    if (openMapBtn) {
      openMapBtn.addEventListener("click", () => {
        const modal = document.getElementById("mapModal");
        if (modal) modal.hidden = false;
      });
    }

    if (openRsvpBtn) {
      openRsvpBtn.addEventListener("click", () => {
        const modal = document.getElementById("rsvpModal");
        if (modal) modal.hidden = false;
      });
    }

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const modal = document.getElementById(btn.getAttribute("data-close-modal"));
        if (modal) modal.hidden = true;
      });
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) backdrop.hidden = true;
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop").forEach((m) => {
          m.hidden = true;
        });
      }
    });

    window.addEventListener("resize", () => {
      if (!dateRevealed) initScratchSurface();
    });
  }

  function init() {
    spawnSkyLanterns();
    initScratchSurface();
    syncAudioUI();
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
