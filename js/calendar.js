/**
 * Google Calendar Link Builder (Indian Standard Time)
 * Supports Sangeet (18 Jan 2027, 7 PM IST) & Wedding (19 Jan 2027, 7 PM IST).
 */
window.WeddingCalendar = (() => {
  const cfg = window.WEDDING_CONFIG;

  function getGoogleCalendarUrl(event) {
    const params = new URLSearchParams({
      action: "TEMPLATE",
      text: `${cfg.couple.displayNames} — ${event.title}`,
      dates: `${event.gcalStart}/${event.gcalEnd}`,
      ctz: "Asia/Kolkata",
      details: `${event.description} Venue: ${cfg.venue.fullAddress}`,
      location: cfg.venue.fullAddress
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }

  return { getGoogleCalendarUrl };
})();
