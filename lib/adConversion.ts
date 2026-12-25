// Google Ads conversion tracking. Everything here stays off until both settings exist at build time.
export const adsId = process.env.NEXT_PUBLIC_GOOGLE_ADS_ID;
const conversionLabel = process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL;
export const adsEnabled = Boolean(adsId && conversionLabel);

export type AdChoice = "granted" | "denied";

const STORAGE_KEY = "ad-consent";
let currentChoice: AdChoice | null = null;
let configured = false;

const gtag: (...args: unknown[]) => void = function () {
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer || [];
  // Google's tag only understands the arguments object, not an array.
  w.dataLayer.push(arguments);
};

export const readAdChoice = (): AdChoice | null => {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === "granted" || saved === "denied" ? saved : null;
  } catch {
    return null;
  }
};

export const saveAdChoice = (choice: AdChoice) => {
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    // Storage is blocked: the choice lasts until the page is closed.
  }
};

export const applyAdChoice = (choice: AdChoice) => {
  if (!adsEnabled || choice === currentChoice) return;
  const wasGranted = currentChoice === "granted";
  currentChoice = choice;
  // Nothing to switch off when the visitor never allowed it.
  if (choice === "denied" && !wasGranted) return;

  gtag("consent", "update", {
    ad_storage: choice,
    ad_user_data: choice,
    ad_personalization: choice,
  });
  if (choice === "granted" && !configured) {
    configured = true;
    gtag("js", new Date());
    gtag("config", adsId);
  }
};

// Counts a visitor who starts an email as one contact.
export const trackContactConversion = () => {
  if (!adsEnabled || currentChoice !== "granted") return;
  gtag("event", "conversion", { send_to: `${adsId}/${conversionLabel}` });
};
