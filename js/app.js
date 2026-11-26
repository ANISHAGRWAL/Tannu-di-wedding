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

  // Solo images for Meet the Bride & Groom (uses explicit config path; zero 404 console noise)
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

  // Wedding Festivities Cards (Sangeet + Wedding)
  const festStack = document.getElementById("festivity-stack");
  const curtainSvg = `
    <svg viewBox="0 0 70 84" fill="none" aria-hidden="true">
      <path d="M0 0H66Q42 40 20 68Q10 42 0 74Z" fill="#6B0E1B" stroke="#D4AF63" stroke-width="1"/>
      <line x1="22" y1="54" x2="22" y2="70" stroke="#D4AF63" stroke-width="1.2"/>
      <circle cx="22" cy="73" r="4" fill="#EBD08A"/>
    </svg>`;

  festStack.innerHTML = cfg.events.map((ev) => {
    const iconSvg = ev.id === "sangeet"
      ? `<svg class="festivity-icon" viewBox="0 0 48 40" fill="none" aria-hidden="true">
           <circle cx="15" cy="30" r="6" fill="#D4AF63" fill-opacity="0.35" stroke="#6B0E1B" stroke-width="1.5"/>
           <line x1="19" y1="26" x2="31" y2="9" stroke="#6B0E1B" stroke-width="2" stroke-linecap="round"/>
           <path d="M35 28V13l8-2v13" stroke="#9B7430" stroke-width="1.5" stroke-linecap="round"/>
           <circle cx="33" cy="28" r="2.8" fill="#6B0E1B"/><circle cx="41" cy="24" r="2.8" fill="#6B0E1B"/>
         </svg>`
      : `<svg class="festivity-icon" viewBox="0 0 48 40" fill="none" aria-hidden="true">
           <circle cx="19" cy="22" r="9" stroke="#D4AF63" stroke-width="2.2"/>
           <circle cx="29" cy="22" r="9" stroke="#9B7430" stroke-width="2.2"/>
           <path d="M24 7L27 11L24 14L21 11Z" fill="#6B0E1B"/>
         </svg>`;

    return `
      <article class="festivity-card">
        <div class="festivity-header">
          <div class="festivity-curtains">
            ${curtainSvg}
            <span style="transform:scaleX(-1); display:inline-block;">${curtainSvg}</span>
          </div>
          ${iconSvg}
          <h3 class="festivity-title">${ev.title}</h3>
          <div class="festivity-hi">${ev.hindiTitle}</div>
          <div class="festivity-meta">
            <span>📅 ${ev.date}</span>
            <span>🕒 ${ev.time}</span>
          </div>
        </div>
        <div class="festivity-photo">
          <img src="${ev.photo}" alt="${ev.photoAlt}" style="object-position:${ev.photoPos};" loading="lazy" />
        </div>
      </article>
    `;
  }).join("");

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
     2. Opening Split-Door Reveal (opening.png) — Music & SFX Always On
     ------------------------------------------------------------------------ */
  const coverEl = document.getElementById("royal-cover");
  const openGateBtn = document.getElementById("open-gate-btn");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let hasOpened = false;

  openGateBtn.addEventListener("click", () => {
    if (hasOpened) return;
    hasOpened = true;

    audio.playOpeningCeremonyFX();
    setTimeout(() => audio.play(), 420);

    if (reducedMotion) {
      coverEl.classList.add("is-hidden");
      document.body.classList.remove("is-cover-locked");
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      return;
    }

    coverEl.classList.add("is-opening");
    setTimeout(() => {
      coverEl.classList.add("is-hidden");
      document.body.classList.remove("is-cover-locked");
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    }, 980);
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

  const shareUrl = window.location.href;
  const shareText = `You are warmly invited to the wedding celebrations of ${cfg.couple.displayNames} on ${cfg.weddingDate.displayFull} at ${cfg.venue.name}, Madhupur.`;
  document.getElementById("whatsapp-rsvp-btn").href =
    `https://wa.me/?text=${encodeURIComponent(`${shareText}\n${shareUrl}`)}`;

  document.getElementById("share-invite-btn").addEventListener("click", async () => {
    audio.playSubtleChime();
    if (navigator.share) {
      try {
        await navigator.share({ title: `${cfg.couple.displayNames} — Wedding Invitation`, text: shareText, url: shareUrl });
        return;
      } catch {
        // Cancelled
      }
    }
    try {
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      showToast("Invitation link copied to share!");
    } catch {
      showToast("Copy this URL to share with family & friends.");
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      calModal.classList.remove("is-open");
    }
  });
});
