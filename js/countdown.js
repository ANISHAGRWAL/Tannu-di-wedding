/**
 * Live Wedding Countdown (Indian Standard Time) with Odometer Digit Rolling Animation
 * Displays Days, Hours, Minutes, Seconds and a graceful post-wedding message.
 */
window.initWeddingCountdown = function initWeddingCountdown(containerEl) {
  const targetTime = new Date(window.WEDDING_CONFIG.weddingDate.isoIST).getTime();

  const unitEls = {
    days: containerEl.querySelector('[data-unit="days"]'),
    hours: containerEl.querySelector('[data-unit="hours"]'),
    minutes: containerEl.querySelector('[data-unit="minutes"]'),
    seconds: containerEl.querySelector('[data-unit="seconds"]')
  };
  const gridEl = containerEl.querySelector("[data-countdown-grid]");
  const completedEl = containerEl.querySelector("[data-countdown-completed]");

  function pad(n) {
    return String(n).padStart(2, "0");
  }

  function ensureDigitSlots(el, str) {
    if (!el || typeof el.appendChild !== "function") return null;
    if (el._slots && el._slots.length === str.length) return el._slots;

    el.innerHTML = "";
    const slots = [];
    for (let i = 0; i < str.length; i++) {
      const slot = document.createElement("span");
      slot.className = "roll-digit-slot";
      slot.setAttribute("aria-hidden", "true");

      const reel = document.createElement("span");
      reel.className = "roll-reel";
      for (let d = 0; d <= 9; d++) {
        const num = document.createElement("span");
        num.className = "roll-num";
        num.textContent = String(d);
        reel.appendChild(num);
      }
      slot.appendChild(reel);
      el.appendChild(slot);
      slots.push(reel);
    }
    el._slots = slots;
    return slots;
  }

  function renderUnit(el, valueStr) {
    if (!el) return;
    if (el._lastVal === valueStr) return;
    el._lastVal = valueStr;

    if (typeof el.setAttribute === "function") {
      el.setAttribute("aria-label", valueStr);
    }

    const slots = ensureDigitSlots(el, valueStr);
    if (!slots) {
      el.textContent = valueStr;
      return;
    }
    for (let i = 0; i < valueStr.length; i++) {
      const digit = Number(valueStr[i]) || 0;
      slots[i].style.transform = `translate3d(0, ${-digit * 10}%, 0)`;
    }
  }

  function update() {
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      if (gridEl) gridEl.hidden = true;
      if (completedEl) completedEl.hidden = false;
      return false;
    }

    const days = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins = Math.floor((diff % 3600000) / 60000);
    const secs = Math.floor((diff % 60000) / 1000);

    renderUnit(unitEls.days, pad(days));
    renderUnit(unitEls.hours, pad(hours));
    renderUnit(unitEls.minutes, pad(mins));
    renderUnit(unitEls.seconds, pad(secs));
    return true;
  }

  if (update()) {
    const timer = setInterval(() => {
      if (!update()) clearInterval(timer);
    }, 1000);
  }
};
