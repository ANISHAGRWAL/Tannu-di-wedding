/**
 * Reusable InvitationPage & Section Scroll Choreography (GSAP + ScrollTrigger)
 * Distinct scroll-triggered page-opening animations across all sections:
 *  - Hero curtain part + Ganesh & palace silhouette parallax
 *  - Jharokha slow shutter parting + arch mask reveal + countdown cascade
 *  - Parchment scroll unroll for Meet Groom & Bride
 *  - Festivities velvet-curtain card unfold + subtle image settle
 *  - Gallery 2x2 stagger + palace skyline rise
 *  - Venue courtyard mask reveal + action button slide
 *  - RSVP reveal + Closing arch + royal baraat procession entrance
 */
window.InvitationBook = (() => {
  function init() {
    const pages = Array.from(document.querySelectorAll("[data-invitation-page]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasGSAP = typeof window.gsap !== "undefined" && typeof window.ScrollTrigger !== "undefined";

    if (reducedMotion || !hasGSAP) {
      pages.forEach((p) => p.classList.add("is-revealed"));
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    pages.forEach((section) => {
      const animType = section.dataset.animType || "folio-rise";
      const staggerItems = section.querySelectorAll("[data-stagger]");
      const parallaxBack = section.querySelectorAll("[data-parallax-back]");
      const parallaxFront = section.querySelectorAll("[data-parallax-front]");

      if (parallaxBack.length) {
        gsap.fromTo(
          parallaxBack,
          { yPercent: -5 },
          {
            yPercent: 6,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.75 }
          }
        );
      }

      if (parallaxFront.length) {
        gsap.fromTo(
          parallaxFront,
          { yPercent: 4 },
          {
            yPercent: -4,
            ease: "none",
            scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: 0.75 }
          }
        );
      }

      if (animType === "hero-palace") {
        const curtains = section.querySelectorAll(".hero-curtain");
        const mandap = section.querySelector(".hero-mandap-scene");
        if (curtains.length) {
          gsap.fromTo(
            curtains,
            { y: -12, opacity: 0.75 },
            { y: 0, opacity: 1, duration: 1.4, ease: "power2.out" }
          );
        }
        if (mandap) {
          gsap.fromTo(
            mandap,
            { y: 28, opacity: 0.3 },
            {
              y: 0, opacity: 1, duration: 1.2, ease: "power2.out",
              scrollTrigger: { trigger: mandap, start: "top 92%", once: true }
            }
          );
        }
      } else if (animType === "jharokha-story") {
        const frame = section.querySelector(".jharokha-frame-wrap") || section;
        const mask = section.querySelector(".jharokha-mask-reveal");
        const leftShutter = section.querySelector(".shutter-left");
        const rightShutter = section.querySelector(".shutter-right");
        const cells = section.querySelectorAll(".cd-cell");

        const tl = gsap.timeline({ paused: true });

        if (leftShutter && rightShutter) {
          tl.to(leftShutter, { xPercent: -96, opacity: 0.06, duration: 2.8, ease: "power2.inOut" }, 0.45)
            .to(rightShutter, { xPercent: 96, opacity: 0.06, duration: 2.8, ease: "power2.inOut" }, 0.45);
        }
        if (mask) {
          tl.fromTo(
            mask,
            { clipPath: "inset(14% 16% 14% 16% round 160px 160px 12px 12px)", scale: 1.07 },
            { clipPath: "inset(0% 0% 0% 0% round 160px 160px 12px 12px)", scale: 1, duration: 3.0, ease: "power2.out" },
            0.55
          );
        }

        const startWhenReady = () => {
          if (document.body.classList.contains("is-cover-locked")) {
            window.addEventListener("cover:opened", () => tl.play(), { once: true });
          } else {
            tl.play();
          }
        };

        ScrollTrigger.create({
          trigger: frame,
          start: "center 58%",
          once: true,
          onEnter: startWhenReady
        });

        if (cells.length) {
          gsap.fromTo(
            cells,
            { y: 16, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: "power2.out",
              scrollTrigger: { trigger: ".countdown-box", start: "top 86%", once: true }
            }
          );
        }
      } else if (animType === "parchment-unroll") {
        const card = section.querySelector(".parchment-panel");
        const portraits = section.querySelectorAll(".couple-arch-card");
        if (card) {
          gsap.fromTo(
            card,
            { clipPath: "inset(0 0 65% 0)", opacity: 0.45 },
            {
              clipPath: "inset(0 0 0% 0)", opacity: 1, duration: 1.15, ease: "power2.out",
              scrollTrigger: { trigger: section, start: "top 76%", once: true }
            }
          );
        }
        if (portraits.length) {
          gsap.fromTo(
            portraits,
            { y: 24, opacity: 0 },
            {
              y: 0, opacity: 1, duration: 0.9, stagger: 0.18, ease: "power2.out",
              scrollTrigger: { trigger: section, start: "top 72%", once: true }
            }
          );
        }
      } else if (animType === "festivities-fold") {
        // Sequential mid-screen scroll unrolling (each scroll stays rolled until its top crosses viewport center)
        const scrolls = section.querySelectorAll("[data-cloth-scroll]");
        scrolls.forEach((scrollEl) => {
          const win = scrollEl.querySelector(".cloth-scroll-window");
          const ink = scrollEl.querySelector(".cloth-ink-content");
          const photo = scrollEl.querySelector(".festivity-photo");
          if (!win) return;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: scrollEl,
              start: "top 52%",
              end: "top 12%",
              scrub: 0.55,
              invalidateOnRefresh: true
            }
          });

          tl.fromTo(
            win,
            { clipPath: "inset(0% 0% 96% 0%)", y: -12 },
            { clipPath: "inset(0% 0% 0% 0%)", y: 0, ease: "none" },
            0
          );

          if (ink) {
            tl.fromTo(
              ink,
              { opacity: 0.15, y: 12 },
              { opacity: 1, y: 0, ease: "power1.out" },
              0.15
            );
          }

          if (photo) {
            tl.fromTo(
              photo,
              { opacity: 0.1, scale: 0.96 },
              { opacity: 1, scale: 1, ease: "power1.out" },
              0.42
            );
          }
        });
      } else if (animType === "gallery-mosaic") {
        const tiles = section.querySelectorAll(".gallery-tile");
        const palace = section.querySelector(".gallery-palace-footer");
        if (tiles.length) {
          gsap.fromTo(
            tiles,
            { y: 24, opacity: 0, scale: 0.96 },
            {
              y: 0, opacity: 1, scale: 1, duration: 0.85, stagger: 0.12, ease: "power2.out",
              scrollTrigger: { trigger: ".gallery-grid", start: "top 82%", once: true }
            }
          );
        }
        if (palace) {
          gsap.fromTo(
            palace,
            { y: 30, opacity: 0.35 },
            {
              y: 0, opacity: 1, duration: 1.1, ease: "power2.out",
              scrollTrigger: { trigger: palace, start: "top 90%", once: true }
            }
          );
        }
      } else if (animType === "venue-reveal") {
        const haveliFrame = section.querySelector(".venue-map-box");
        if (haveliFrame) {
          gsap.fromTo(
            haveliFrame,
            { clipPath: "inset(10% 8% 10% 8% round 14px)", opacity: 0.45 },
            {
              clipPath: "inset(0% 0% 0% 0% round 14px)", opacity: 1, duration: 1.1, ease: "power2.out",
              scrollTrigger: { trigger: haveliFrame, start: "top 82%", once: true }
            }
          );
        }
      } else if (animType === "closing-baraat") {
        const arch = section.querySelector(".closing-arch-panel");
        const baraat = section.querySelector(".baraat-procession-svg");
        if (arch) {
          gsap.fromTo(
            arch,
            { y: 36, opacity: 0.25, scale: 0.97 },
            {
              y: 0, opacity: 1, scale: 1, duration: 1.1, ease: "power3.out",
              scrollTrigger: { trigger: arch, start: "top 82%", once: true }
            }
          );
        }
        if (baraat) {
          gsap.fromTo(
            baraat,
            { x: -32, opacity: 0 },
            {
              x: 0, opacity: 1, duration: 1.35, ease: "power2.out",
              scrollTrigger: { trigger: baraat, start: "top 90%", once: true }
            }
          );
        }
      }

      if (staggerItems.length) {
        gsap.fromTo(
          staggerItems,
          { y: 20, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.85, stagger: 0.1, ease: "power2.out",
            scrollTrigger: { trigger: section, start: "top 80%", once: true }
          }
        );
      }
    });
  }

  return { init };
})();
