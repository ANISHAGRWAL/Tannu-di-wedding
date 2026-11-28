/**
 * Honest Frontend RSVP Module
 * - Validates guest details on the client
 * - Saves a local preview in localStorage so guests can review/edit their response
 * - Clearly prepared for a future backend endpoint via WEDDING_CONFIG.rsvp.endpoint
 */
window.initWeddingRSVP = function initWeddingRSVP(formEl, statusBoxEl, onNotify) {
  if (!formEl || !statusBoxEl) return;
  const cfg = window.WEDDING_CONFIG.rsvp;
  const attendanceRadios = formEl.querySelectorAll('input[name="attendance"]');
  const guestsGroup = formEl.querySelector("[data-guests-group]");
  const eventsGroup = formEl.querySelector("[data-events-group]");

  function syncConditionalFields() {
    const selected = formEl.querySelector('input[name="attendance"]:checked')?.value;
    const isAttending = selected !== "decline";
    guestsGroup.hidden = !isAttending;
    eventsGroup.hidden = !isAttending;
  }

  attendanceRadios.forEach((r) => r.addEventListener("change", syncConditionalFields));
  syncConditionalFields();

  // Restore local preview if previously saved in this browser
  try {
    const saved = localStorage.getItem(cfg.storageKey);
    if (saved) {
      const parsed = JSON.parse(saved);
      renderSavedSummary(parsed, true);
    }
  } catch {
    // Ignore storage restriction
  }

  function renderSavedSummary(data, isRestored = false) {
    const attendingText = data.attendance === "accept"
      ? `Joyfully attending (${data.guests} ${Number(data.guests) === 1 ? "guest" : "guests"})`
      : "Sent warm wishes (unable to attend)";
    const eventsText = data.attendance === "accept" && data.events.length
      ? `Events: ${data.events.join(", ")}`
      : "";

    statusBoxEl.hidden = false;
    statusBoxEl.innerHTML = `
      <p class="rsvp-status-title">${isRestored ? "Your saved RSVP preview" : "Thank you, " + escapeHtml(data.name)}</p>
      <p class="rsvp-status-detail">${attendingText}${eventsText ? " · " + escapeHtml(eventsText) : ""}</p>
      ${data.message ? `<p class="rsvp-status-note">“${escapeHtml(data.message)}”</p>` : ""}
      <p class="rsvp-status-footnote">
        ${cfg.endpoint
          ? "Your response has been recorded."
          : "Saved locally in this browser (no live RSVP server is connected yet; ready for backend integration)."}
      </p>
    `;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  formEl.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nameInput = formEl.querySelector("#rsvp-name");
    const name = nameInput.value.trim();
    if (!name) {
      nameInput.focus();
      onNotify("Please enter your name.");
      return;
    }

    const attendance = formEl.querySelector('input[name="attendance"]:checked')?.value || "accept";
    const guests = attendance === "accept" ? formEl.querySelector("#rsvp-guests").value : "0";
    const events = attendance === "accept"
      ? Array.from(formEl.querySelectorAll('input[name="events"]:checked')).map((el) => el.value)
      : [];
    const message = formEl.querySelector("#rsvp-message").value.trim();

    const payload = {
      name,
      attendance,
      guests,
      events,
      message,
      submittedAt: new Date().toISOString()
    };

    if (cfg.endpoint) {
      try {
        const res = await fetch(cfg.endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload)
        });
        if (!res.ok) throw new Error("Network error");
        renderSavedSummary(payload, false);
        onNotify("RSVP submitted with love!");
      } catch {
        onNotify("Could not reach RSVP service right now. Saved locally.");
      }
    }

    try {
      localStorage.setItem(cfg.storageKey, JSON.stringify(payload));
    } catch {
      // Ignore storage restriction
    }

    if (!cfg.endpoint) {
      renderSavedSummary(payload, false);
      onNotify("RSVP preview saved.");
    }
    window.WeddingAudio?.playSubtleChime?.();
  });
};
