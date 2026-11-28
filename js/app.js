/**
 * Main Application Orchestrator — Akash & Tannu Royal Crimson Wedding
 */
document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.WEDDING_CONFIG;
  const audio = window.WeddingAudio;

  const toastEl = document.getElementById("toast");
  let toastTimer = null;
  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 3200);
  }

  /* ------------------------------------------------------------------------
     1. Populate Hero, Story, Couple, Festivities, Gallery, Venue & Closing
     ------------------------------------------------------------------------ */
  document.getElementById("hero-msg-hi").textContent = cfg.invitationMessage.hindi;
  document.getElementById("hero-msg-en").textContent = cfg.invitationMessage.english;

  const jharokhaImg = document.getElementById("jharokha-couple-img");
  jharokhaImg.src = cfg.photos.jharokha.src;
  jharokhaImg.alt = cfg.photos.jharokha.alt;
  document.getElementById("story-caption-text").textContent = cfg.photos.jharokha.caption;

  // Solo images for Meet the Groom & Bride (uses explicit config path; zero 404 console noise)
  function setSoloVisual(containerEl, soloImgPath, personName, fallbackSvg) {
    if (!soloImgPath) {
      containerEl.innerHTML = fallbackSvg;
      return;
    }
    const img = new Image();
    img.alt = `${personName} portrait`;
    img.onload = () => {
      containerEl.innerHTML = "";
      containerEl.appendChild(img);
    };
    img.onerror = () => {
      containerEl.innerHTML = fallbackSvg;
    };
    img.src = soloImgPath;
  }

  const groomVectorFallback = `
    <svg viewBox="0 0 110 130" width="94" height="112" fill="none" aria-label="Akash Groom Portrait">
      <path d="M55 18L61 30L49 30Z" fill="#D4AF63"/>
      <path d="M36 42C36 27 74 27 74 42C74 48 68 50 55 50C42 50 36 48 36 42Z" fill="#6B0E1B" stroke="#D4AF63" stroke-width="1.4"/>
      <circle cx="55" cy="58" r="14" fill="#F2D1B8" stroke="#9B7430" stroke-width="1.2"/>
      <path d="M29 120C30 92 40 80 55 80C70 80 80 92 81 120Z" fill="#6B0E1B" stroke="#D4AF63" stroke-width="1.5"/>
      <path d="M46 82Q55 98 64 82" stroke="#EBD08A" stroke-width="2" fill="none"/>
    </svg>`;

  const brideVectorFallback = `
    <svg viewBox="0 0 110 130" width="94" height="112" fill="none" aria-label="Tannu Bride Portrait">
      <path d="M33 48C33 26 77 26 77 48L82 94H28Z" fill="#C98285" stroke="#D4AF63" stroke-width="1.4"/>
      <circle cx="55" cy="54" r="14" fill="#F2D1B8" stroke="#9B7430" stroke-width="1.2"/>
      <path d="M29 120C32 90 42 78 55 78C68 78 78 90 81 120Z" fill="#6B0E1B" stroke="#D4AF63" stroke-width="1.5"/>
    </svg>`;

  function renderCoupleSide(side, targetId, fallbackSvg) {
    const el = document.getElementById(targetId);
    const slotId = `solo-${side.name.toLowerCase()}`;
    el.innerHTML = `
      <div class="couple-arch-frame">
        <div class="couple-arch-inner" id="${slotId}"></div>
      </div>
      <div class="solo-name">${side.name}</div>
      <div class="solo-rel">${side.relationLabel}</div>
      <div class="solo-family">
        ${side.parents.join("<br/>&amp;<br/>")}
        <div class="solo-rel" style="margin-top:8px;">${side.grandparentsLabel}</div>
        ${side.grandparents.join("<br/>&amp;<br/>")}
      </div>
    `;
    setSoloVisual(document.getElementById(slotId), side.soloImg, side.name, fallbackSvg);
  }

  renderCoupleSide(cfg.families.groomSide, "groom-solo-col", groomVectorFallback);
  renderCoupleSide(cfg.families.brideSide, "bride-solo-col", brideVectorFallback);

  // Wedding Festivities — Royal Velvet & Gold Scrolls (scroll-top.png + scroll-bg.png)
  const festStack = document.getElementById("festivity-stack");

  festStack.innerHTML = cfg.events.map((ev) => {
    const iconSvg = ev.id === "sangeet"
      ? `<svg class="festivity-icon" viewBox="0 0 48 40" fill="none" aria-hidden="true">
           <circle cx="15" cy="30" r="6" fill="#D4AF63" fill-opacity="0.28" stroke="#EBD08A" stroke-width="1.5"/>
           <line x1="19" y1="26" x2="31" y2="9" stroke="#EBD08A" stroke-width="2" stroke-linecap="round"/>
           <path d="M35 28V13l8-2v13" stroke="#D4AF63" stroke-width="1.5" stroke-linecap="round"/>
           <circle cx="33" cy="28" r="2.8" fill="#EBD08A"/><circle cx="41" cy="24" r="2.8" fill="#EBD08A"/>
         </svg>`
      : `<svg class="festivity-icon" viewBox="0 0 48 40" fill="none" aria-hidden="true">
           <circle cx="19" cy="22" r="9" stroke="#EBD08A" stroke-width="2.2"/>
           <circle cx="29" cy="22" r="9" stroke="#D4AF63" stroke-width="2.2"/>
           <path d="M24 7L27 11L24 14L21 11Z" fill="#FFF5E4"/>
         </svg>`;

    return `
      <article class="cloth-scroll" data-cloth-scroll>
        <img src="assets/images/scroll-top.png" alt="" class="scroll-top-img" aria-hidden="true" />

        <div class="cloth-scroll-window">
          <div class="cloth-scroll-sheet">
            <div class="cloth-ink-content">
              ${iconSvg}
              <h3 class="festivity-title">${ev.title}</h3>
              <div class="festivity-hi">${ev.hindiTitle}</div>
              <div class="cloth-divider" aria-hidden="true"><span></span><i>✦</i><span></span></div>
              <div class="festivity-meta">
                <span>📅 ${ev.date}</span>
                <span>🕒 ${ev.time}</span>
              </div>
              <p class="cloth-desc">${ev.description}</p>
            </div>
            <div class="festivity-photo">
              <img src="${ev.photo}" alt="${ev.photoAlt}" style="object-position:${ev.photoPos};" loading="lazy" />
            </div>
          </div>
        </div>
      </article>
    `;
  }).join("");

  festStack.querySelectorAll("img").forEach((img) => {
    if (!img.complete) {
      img.addEventListener("load", () => {
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      }, { once: true });
    }
  });

  // Gallery 2x2 Mosaic + Lightbox
  const galleryGrid = document.getElementById("gallery-grid");
  galleryGrid.innerHTML = cfg.photos.gallery.map((p, idx) => `
    <button type="button" class="gallery-tile" data-gallery-idx="${idx}" aria-label="Open photograph ${idx + 1}: ${p.caption}">
      <img src="${p.src}" alt="${p.alt}" style="object-position:${p.pos};" loading="lazy" />
    </button>
  `).join("");

  const lightbox = document.getElementById("gallery-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbCaption = document.getElementById("lightbox-caption");
  let lbIndex = 0;

  function openLightbox(idx) {
    lbIndex = (idx + cfg.photos.gallery.length) % cfg.photos.gallery.length;
    const item = cfg.photos.gallery[lbIndex];
    lbImg.src = item.src;
    lbImg.alt = item.alt;
    lbCaption.textContent = item.caption;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  galleryGrid.querySelectorAll(".gallery-tile").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.playSubtleChime();
      openLightbox(Number(btn.dataset.galleryIdx));
    });
  });

  document.getElementById("view-all-photos-btn").addEventListener("click", () => {
    audio.playSubtleChime();
    openLightbox(0);
  });
  document.getElementById("lb-prev-btn").addEventListener("click", () => openLightbox(lbIndex - 1));
  document.getElementById("lb-next-btn").addEventListener("click", () => openLightbox(lbIndex + 1));
  document.getElementById("lb-close-btn").addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });

  // Venue + Embedded Map Link + Calendar Modal
  document.getElementById("venue-name").textContent = cfg.venue.name;
  document.getElementById("venue-addr").innerHTML = cfg.venue.addressLines.join("<br/>");
  document.getElementById("venue-map-open-link").href = cfg.venue.googleMapsUrl;

  document.getElementById("copy-address-btn").addEventListener("click", async () => {
    audio.playSubtleChime();
    try {
      await navigator.clipboard.writeText(cfg.venue.fullAddress);
      showToast("Venue address copied!");
    } catch {
      const ta = document.createElement("textarea");
      ta.value = cfg.venue.fullAddress;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      ta.remove();
      showToast("Venue address copied!");
    }
  });

  // Calendar Modal (Google Calendar only)
  const calModal = document.getElementById("calendar-modal");
  const [sangeetEv, weddingEv] = cfg.events;
  document.getElementById("open-cal-modal-btn").addEventListener("click", () => {
    audio.playSubtleChime();
    calModal.classList.add("is-open");
    calModal.setAttribute("aria-hidden", "false");
  });
  document.getElementById("cal-close-btn").addEventListener("click", () => {
    calModal.classList.remove("is-open");
    calModal.setAttribute("aria-hidden", "true");
  });
  calModal.addEventListener("click", (e) => {
    if (e.target === calModal) {
      calModal.classList.remove("is-open");
      calModal.setAttribute("aria-hidden", "true");
    }
  });

  document.getElementById("gcal-sangeet-link").href = window.WeddingCalendar.getGoogleCalendarUrl(sangeetEv);
  document.getElementById("gcal-wedding-link").href = window.WeddingCalendar.getGoogleCalendarUrl(weddingEv);

  // Closing Families
  document.getElementById("closing-families-title").textContent = cfg.couple.familiesClosing;

  /* ------------------------------------------------------------------------
     2. Coded Cover Automatic Door-Opening + Slow Fade Reveal
     ------------------------------------------------------------------------ */
  const coverEl = document.getElementById("royal-cover");
  const coverTpl = document.getElementById("coded-cover-tpl");
  const seamlessFace = document.getElementById("cover-seamless");
  const leftFace = document.getElementById("cover-face-left");
  const rightFace = document.getElementById("cover-face-right");

  if (coverTpl && seamlessFace && leftFace && rightFace) {
    seamlessFace.appendChild(coverTpl.content.cloneNode(true));
    leftFace.appendChild(coverTpl.content.cloneNode(true));
    rightFace.appendChild(coverTpl.content.cloneNode(true));
  }

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bgMusicEl = document.getElementById("bg-music");
  let hasOpened = false;

  const unlockEvents = ["touchstart", "pointerdown", "pointerup", "touchend", "click", "keydown"];

  function stopUnlockListeners() {
    unlockEvents.forEach((evt) => document.removeEventListener(evt, ensureAudioStarted));
  }

  if (bgMusicEl) {
    bgMusicEl.volume = typeof cfg.music.defaultVolume === "number" ? cfg.music.defaultVolume : 0.35;
    bgMusicEl.addEventListener("playing", stopUnlockListeners);
  }

  function ensureAudioStarted() {
    if (audio.isPlaying()) {
      stopUnlockListeners();
      return;
    }
    audio.play().then((ok) => {
      if (ok) stopUnlockListeners();
    });
  }

  // Start immediately on load at 35% volume (and silently retry on first touch if browser policy blocks unmuted autoplay)
  ensureAudioStarted();
  unlockEvents.forEach((evt) => {
    document.addEventListener(evt, ensureAudioStarted, { passive: true });
  });

  function triggerAutoOpen() {
    if (hasOpened) return;
    hasOpened = true;
    ensureAudioStarted();

    if (reducedMotion) {
      coverEl.classList.add("is-hidden");
      document.body.classList.remove("is-cover-locked");
      window.dispatchEvent(new CustomEvent("cover:opened"));
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      return;
    }

    coverEl.classList.add("is-opening");
    setTimeout(() => {
      coverEl.classList.add("is-hidden");
      document.body.classList.remove("is-cover-locked");
      window.dispatchEvent(new CustomEvent("cover:opened"));
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }, 4850);
  }

  // Wait briefly for cover images/fonts to settle, hold gently, then swing doors & slow-fade out
  const coverImgs = Array.from(coverEl.querySelectorAll("img"));
  const waitCoverImgs = Promise.all(
    coverImgs.map((img) => (img.complete ? Promise.resolve() : new Promise((r) => {
      img.addEventListener("load", r, { once: true });
      img.addEventListener("error", r, { once: true });
    })))
  );
  Promise.race([waitCoverImgs, new Promise((r) => setTimeout(r, 1400))]).then(() => {
    setTimeout(triggerAutoOpen, 1750);
  });

  // Also allow opening immediately if a guest taps the card during the brief pause
  coverEl.addEventListener("click", () => {
    audio.playOpeningCeremonyFX();
    ensureAudioStarted();
    triggerAutoOpen();
  });

  /* ------------------------------------------------------------------------
     3. Animations, Countdown, RSVP & Share
     ------------------------------------------------------------------------ */

  window.InvitationBook.init();
  window.initWeddingCountdown(document.getElementById("our-story"));

  window.initWeddingRSVP(
    document.getElementById("rsvp-form"),
    document.getElementById("rsvp-status"),
    showToast
  );

  const shareCfg = cfg.share || {};
  const shareUrl = shareCfg.url || "https://akashwedstannu.netlify.app/";
  const shareMessage = shareCfg.message || `You are warmly invited to the wedding celebrations of ${cfg.couple.displayNames} on ${cfg.weddingDate.displayFull} at ${cfg.venue.name}, Madhupur.\n${shareUrl}`;
  const whatsappHref = `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;

  const whatsappRsvpBtn = document.getElementById("whatsapp-rsvp-btn");
  if (whatsappRsvpBtn) whatsappRsvpBtn.href = whatsappHref;

  const shareWhatsappBtn = document.getElementById("share-whatsapp-btn");
  if (shareWhatsappBtn) shareWhatsappBtn.href = whatsappHref;

  async function copyShareMessage() {
    try {
      await navigator.clipboard.writeText(shareMessage);
      showToast("Invitation message & link copied!");
    } catch {
      try {
        const ta = document.createElement("textarea");
        ta.value = shareMessage;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        document.execCommand("copy");
        ta.remove();
        showToast("Invitation message & link copied!");
      } catch {
        showToast(`Copy link to share: ${shareUrl}`);
      }
    }
  }

  const shareInviteBtn = document.getElementById("share-invite-btn");
  if (shareInviteBtn) {
    shareInviteBtn.addEventListener("click", async () => {
      audio.playSubtleChime();
      if (navigator.share) {
        try {
          await navigator.share({
            title: `${cfg.couple.displayNames} · Wedding Invitation`,
            text: shareMessage
          });
          return;
        } catch (err) {
          if (err && err.name === "AbortError") return;
        }
      }
      await copyShareMessage();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      calModal.classList.remove("is-open");
    }
  });
});
