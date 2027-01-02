export const AD_CONSENT_KEY = "lunder-tools:ad-consent";
export const AD_CONSENT_EVENT = "lunder-tools:ad-consent-change";

export type AdConsentChoice = "accepted" | "rejected" | null;

export function readAdConsent(): AdConsentChoice {
  if (typeof window === "undefined") return null;
  try {
    const value = localStorage.getItem(AD_CONSENT_KEY);
    return value === "accepted" || value === "rejected" ? value : null;
  } catch {
    return null;
  }
}

export function hasAdConsent(): boolean {
  return readAdConsent() === "accepted";
}

function notify() {
  if (typeof window !== "undefined") window.dispatchEvent(new Event(AD_CONSENT_EVENT));
}

export function saveAdConsent(choice: "accepted" | "rejected") {
  try {
    localStorage.setItem(AD_CONSENT_KEY, choice);
  } catch {
    // If consent cannot be stored, ads remain disabled.
  }
  notify();
}

export function clearAdConsent() {
  try {
    localStorage.removeItem(AD_CONSENT_KEY);
  } catch {}
  notify();
}
