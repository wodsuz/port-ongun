import { adsEnabled, readAdChoice } from "./adConversion";
import { ARTICLES, SERVICES } from "./site";

const STORAGE_KEY = "offer-seen";

/** The offer fits people who read about a project: on guides and service pages only. */
export const offerFits = (pathname: string) => ARTICLES.includes(pathname) || SERVICES.includes(pathname);

/** True once per browser. Never while the question about ad cookies is still open. */
export const claimOffer = () => {
  if (adsEnabled && !readAdChoice()) return false;
  try {
    if (window.localStorage.getItem(STORAGE_KEY)) return false;
    window.localStorage.setItem(STORAGE_KEY, "yes");
    return true;
  } catch {
    // Storage is blocked, so the offer could come back on every page. Better not to show it.
    return false;
  }
};
