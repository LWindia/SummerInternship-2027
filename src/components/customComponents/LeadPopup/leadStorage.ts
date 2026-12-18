// Remembers (in this browser) that the visitor already sent their details through a
// form, so the counselling pop-up does not ask them again.
export const LEAD_SUBMITTED_KEY = "lw_lead_submitted";

export function markLeadSubmitted() {
  try {
    window.localStorage.setItem(LEAD_SUBMITTED_KEY, String(Date.now()));
  } catch {
    // storage blocked: the pop-up may show once more, which is harmless
  }
}
